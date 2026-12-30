// Loaded by pg-shim.js. Two fixes to what Twenty's record tools (MCP and AI chat) answer. These are Twenty's own
// behaviour on any database, not engine gaps; they are here because this file is loaded without a server build.
//  1. find_records and group_records gave counts as strings ("1"); they are numbers now.
//  2. A filter on a select field with a value that is not an option gave the database's raw error, internal schema
//     name included. It now names the field and lists the valid values, as the write tools do.
const Module = require('node:module');

const asNumber = (v) => {
  if (typeof v !== 'string' || !/^-?\d+(\.\d+)?$/.test(v)) return v;
  const n = Number(v);
  // an integer too large for a number stays a string, so no digit is lost
  return v.includes('.') || Number.isSafeInteger(n) ? n : v;
};

const ENUM_ERROR = /invalid input value for enum (\S+): "((?:[^"]|"")*)"/;

// The fields of `objectName` that have options, as { name: [values] }
const optionsByField = async (service, authContext, objectName) => {
  const { flatObjectMetadata, flatFieldMetadataMaps } = await service.commonApiContextBuilder.build({ authContext, objectName });
  const out = {};
  for (const id of flatObjectMetadata.fieldIds || []) {
    const field = flatFieldMetadataMaps.byUniversalIdentifier[flatFieldMetadataMaps.universalIdentifierById[id]];
    if (field && Array.isArray(field.options) && field.options.length) out[field.name] = field.options.map((o) => o.value);
  }
  return out;
};

const cleanError = async (service, params, output) => {
  const m = output && output.success === false && typeof output.error === 'string' && ENUM_ERROR.exec(output.error);
  if (!m) return output;
  const [, typeName, value] = m;
  let error = `Invalid value "${value}" for a select field in the filter`;
  try {
    const options = await optionsByField(service, params.authContext, params.objectName);
    // the type is named <schema>._<object>_<field>_enum
    const name = Object.keys(options)
      .filter((n) => typeName.endsWith(`_${n}_enum`))
      .sort((a, b) => b.length - a.length)[0];
    if (name) error = `Invalid value "${value}" for field "${name}". Valid values are: ${options[name].join(', ')}`;
  } catch {}
  return { ...output, error };
};

const fixes = {
  'find-records.service': (m) => {
    const proto = m.FindRecordsService.prototype;
    const execute = proto.execute;
    proto.execute = async function (params) {
      const output = await cleanError(this, params, await execute.call(this, params));
      if (output.success && output.result) output.result.count = asNumber(output.result.count);
      return output;
    };
  },
  'group-by-records.service': (m) => {
    const proto = m.GroupByRecordsService.prototype;
    const execute = proto.execute;
    proto.execute = async function (params) {
      const output = await cleanError(this, params, await execute.call(this, params));
      if (output.success && output.result && Array.isArray(output.result.groups))
        for (const group of output.result.groups) group.value = asNumber(group.value);
      return output;
    };
  },
};

// A module that is still loading (a circular import) has no class yet: try again on the next load.
const pending = new Map();
const load = Module._load;
Module._load = function (request, ...rest) {
  const m = load.call(this, request, ...rest);
  if (typeof request === 'string') {
    const key = Object.keys(fixes).find((k) => request.endsWith(k) || request.endsWith(k + '.js'));
    if (key && fixes[key]) pending.set(key, m);
  }
  for (const [key, mod] of pending) {
    try {
      fixes[key](mod);
      delete fixes[key];
      pending.delete(key);
    } catch (e) {
      if (!(e instanceof ReferenceError) && !(e instanceof TypeError)) pending.delete(key);
    }
  }
  return m;
};
