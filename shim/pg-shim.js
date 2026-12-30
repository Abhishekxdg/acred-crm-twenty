// Loaded before Twenty (NODE_OPTIONS=--require). Rewrites SQL that Chronos 0.9.5 doesn't accept into SQL that means the
// same, and logs what the database refuses. Each rule is one gap to fix in the engine; delete the rule once it is fixed.
const Module = require('node:module');
const fs = require('node:fs');

const LOG = '/logs/gaps.jsonl';
const log = (o) => {
  try { fs.appendFileSync(LOG, JSON.stringify({ at: new Date().toISOString(), ...o }) + '\n'); } catch {}
};
const id = (s) => (s.startsWith('"') ? s.slice(1, -1).replace(/""/g, '"') : s.toLowerCase());
const q = (s) => '"' + s.replace(/"/g, '""') + '"';
let escapeLiteral;
const NAME = '("(?:[^"]|"")+"|\\w+)';

// `sql` with only the parameters it uses, renumbered from $1
const withParams = (sql, values) => {
  const used = [];
  const text = sql.replace(/\$(\d+)/g, (_, n) => {
    if (!used.includes(n)) used.push(n);
    return '$' + (used.indexOf(n) + 1);
  });
  return [text, used.map((n) => values[n - 1])];
};

// `sql` with its values written in as escaped literals
const inline = (sql, values) =>
  sql.replace(/\$(\d+)/g, (_, n) => {
    const v = values[n - 1];
    if (v === null || v === undefined) return 'NULL';
    if (typeof v === 'number' || typeof v === 'boolean') return String(v);
    if (typeof v === 'string') return escapeLiteral(v);
    if (Array.isArray(v) && v.every((x) => typeof x === 'string' || typeof x === 'number'))
      return escapeLiteral('{' + v.map((x) => '"' + String(x).replace(/[\\"]/g, '\\$&') + '"').join(',') + '}');
    throw new Error('pg-shim: a parameter it cannot write as a literal');
  });

// Whole-statement rules: run something else instead.
const steps = [
  {
    // Twenty's recompute of which access groups may see a record. In one transaction, so the rows it locked stay locked:
    // lock them, update them (the same UPDATE, outside the WITH), then list the asked-for rows it couldn't lock.
    gap: 'RETURNING of an UPDATE ... FROM in a WITH query',
    transaction: true,
    re: /^\s*WITH "lockedRecord" AS \(([\s\S]*?SKIP LOCKED)\s*\), "updatedRecord" AS \(([\s\S]*)\)\s*SELECT "id", FALSE AS "isSkipped" FROM "updatedRecord"\s*UNION ALL\s*SELECT "id", TRUE AS "isSkipped" FROM (\S+)\s+WHERE "id" = ANY\((\$\d+)\)\s*AND "id" NOT IN \(SELECT "id" FROM "lockedRecord"\)\s*$/,
    async run(run, [, lock, update, table, ids], values) {
      const locked = new Set((await run(...withParams(lock, values))).rows.map((r) => r.id));
      // A second gap: with parameters, a nested lookup can lose sight of the outer row ("missing FROM-clause entry").
      // The same statement with its values written in works, so write them in, escaped as the driver escapes literals.
      const updated = await run(inline(`WITH "lockedRecord" AS (${lock}) ${update}`, values));
      const asked = await run(...withParams(`SELECT "id" FROM ${table} WHERE "id" = ANY(${ids})`, values));
      const rows = [
        ...updated.rows.map(({ id }) => ({ id, isSkipped: false })),
        ...asked.rows.filter(({ id }) => !locked.has(id)).map(({ id }) => ({ id, isSkipped: true })),
      ];
      return { command: 'SELECT', rowCount: rows.length, rows, fields: asked.fields };
    },
  },
  {
    gap: 'ALTER INDEX "MixedCase" RENAME: relation does not exist',
    re: new RegExp(`^\\s*ALTER\\s+INDEX\\s+(IF\\s+EXISTS\\s+)?(?:${NAME}\\.)?${NAME}\\s+RENAME\\s+TO\\s+${NAME}\\s*;?\\s*$`, 'i'),
    async run(run, m) {
      const [, ifExists, schema, from, to] = m;
      const { rows } = await run(
        `select n.nspname s, t.relname t, pg_get_indexdef(i.indexrelid) def, k.conname con
           from pg_index i join pg_class c on c.oid = i.indexrelid join pg_class t on t.oid = i.indrelid
           join pg_namespace n on n.oid = c.relnamespace left join pg_constraint k on k.conindid = c.oid and k.contype in ('p','u','x')
          where c.relname = $1 and n.nspname = ${schema ? '$2' : 'any(current_schemas(false))'}`,
        schema ? [id(from), id(schema)] : [id(from)]);
      const r = rows[0];
      if (!r) {
        if (ifExists) return;
        throw Object.assign(new Error(`relation ${from} does not exist`), { code: '42P01' });
      }
      const table = `${q(r.s)}.${q(r.t)}`;
      if (r.con) return void (await run(`ALTER TABLE ${table} RENAME CONSTRAINT ${q(r.con)} TO ${to}`));
      const def = r.def.replace(new RegExp(`^(CREATE (?:UNIQUE )?INDEX )${NAME}`, 'i'), (_, a) => a + to);
      await run(`DROP INDEX ${q(r.s)}.${from}`);
      await run(def);
    },
  },
  {
    // Twenty's marketplace list: which applications expose a server route. Same gap as above: with parameters, the
    // nested lookup loses sight of the outer row, and with the values written in it works.
    gap: 'outer column in a nested lookup, with parameters (marketplace)',
    re: /^\s*SELECT [\s\S]*FROM "core"\."applicationRegistration" "registration"[\s\S]*jsonb_array_elements\(\s*COALESCE\(registration\."manifest"/,
    run: (run, m, values) => run(inline(m.input, values)),
  },
];

// Text rules: the same statement, worded another way.
const rewrites = [
  { gap: 'unaccent(regdictionary, text) is missing', re: /public\.unaccent\('public\.unaccent'::regdictionary,\s*/g, to: 'public.unaccent(' },
  // not unique, so only a speed-up: without the column the queries give the same rows
  { gap: 'a jsonb column in a btree index', re: /("IDX_ACCESS_GROUP_RULE_SHAPE_MEMBER_FIELD_VALUES" ON \S+ \("ruleShapeHash"), "memberFieldValues"\)/g, to: '$1)' },
];

// Postgres shortens an identifier to 63 bytes; the engine refuses a longer type name. Strings and $$ bodies are left alone.
const TOKENS = /'(?:[^']|'')*'|\$(\w*)\$[\s\S]*?\$\1\$|"(?:[^"]|"")*"/g;
const shorten = (text) => {
  if (!/"[^"]{64,}"/.test(text)) return text;
  return text.replace(TOKENS, (t) => {
    if (t[0] !== '"') return t;
    const name = Buffer.from(id(t));
    if (name.length <= 63) return t;
    let end = 63;
    while ((name[end] & 0xc0) === 0x80) end--;
    return q(name.subarray(0, end).toString());
  });
};

const patch = (pg) => {
  const proto = pg.Client.prototype;
  escapeLiteral = proto.escapeLiteral;
  if (proto.__shimmed) return;
  proto.__shimmed = true;
  // whether a connection is in a transaction: 'I' (no), 'T' (yes) or 'E' (failed)
  const connect = proto.connect;
  proto.connect = function (...args) {
    this.connection.on('readyForQuery', (m) => { this.__tx = m.status; });
    return connect.apply(this, args);
  };
  const original = proto.query;
  proto.query = function (config, values, callback) {
    if (typeof values === 'function') { callback = values; values = undefined; }
    let text = typeof config === 'string' ? config : config && config.text;
    // a Submittable (a cursor or a stream), or something that isn't ours to read
    if (typeof text !== 'string' || (config && typeof config.submit === 'function')) return original.call(this, config, values, callback);
    for (const r of rewrites) {
      const next = text.replace(r.re, r.to);
      if (next !== text) { log({ rewrote: r.gap }); text = next; }
    }
    const short = shorten(text);
    if (short !== text) { log({ rewrote: 'an identifier over 63 bytes' }); text = short; }
    const run = (t, v) => original.call(this, t, v);
    const rule = steps.map((s) => [s, s.re.exec(text)]).find(([, m]) => m);
    let p;
    if (rule) {
      log({ rewrote: rule[0].gap, sql: text.slice(0, 200) });
      const vals = values || (config && config.values) || [];
      const go = () => rule[0].run(run, rule[1], vals);
      p = (rule[0].transaction && this.__tx === 'I'
        ? run('BEGIN').then(go).then((r) => run('COMMIT').then(() => r), (e) => run('ROLLBACK').then(() => { throw e; }, () => { throw e; }))
        : go()
      ).then((r) => r || { rows: [], rowCount: 0, command: 'ALTER', fields: [] });
    } else {
      const own = typeof config === 'string' ? text : { ...config, text, callback: undefined };
      p = original.call(this, own, values);
    }
    p = p.catch((e) => {
      log({ error: e.message, code: e.code, sql: text });
      throw e;
    });
    const cb = callback || (config && config.callback);
    if (cb) return void p.then((r) => cb(null, r), (e) => cb(e));
    return p;
  };
};

const load = Module._load;
Module._load = function (request, ...rest) {
  const m = load.call(this, request, ...rest);
  if (request === 'pg' && m && m.Client) patch(m);
  return m;
};

// Fixes to Twenty's own answers (counts as numbers, a clear error for a bad select value in a filter).
try { require("./twenty-fixes.js"); } catch (e) { log({ error: "twenty-fixes did not load: " + e.message }); }
