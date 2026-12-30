import React, { useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { bare, Button, day, dayTime, Field, gql, nodes, openPanel, Page, plural, Sheet, update, useAct, useLoad, words, Select } from 'src/kit/kit';
import { IDS } from 'src/ids';
import { AddForm } from 'src/lib/forms';
import { dayDiff } from 'src/lib/rules';

// The pipeline: one card per buyer on a project, moved by dragging or from the card. Skipping a stage or going back asks why.
const STAGES = [['LEAD', 'Lead'], ['INTERESTED', 'Interested'], ['MEETING', 'Meeting'], ['DECISION', 'Decision'], ['BOOKED', 'Booked']] as const;
const HUE: Record<string, string> = { LEAD: '#c8402f', INTERESTED: '#6c45b8', MEETING: '#2b6ea6', DECISION: '#1c7a5c', BOOKED: '#8c6a08' };
const PATH = { project: 'M4 21h16M6 21V8l6-4v17M12 9h6v12M9 9v.01M9 13v.01M9 17v.01M15 13v.01M15 17v.01', call: 'M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM8 3v4M16 3v4M4 10h16', score: 'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 1-9Z', reg: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3ZM9 12l2 2 4-4' };
const Row = ({ icon, tone, pill, children }: { icon: keyof typeof PATH; tone?: 'stop'; pill?: boolean; children: React.ReactNode }) => <div className="ak-deal-row" data-tone={tone}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATH[icon]} /></svg><span className={pill ? 'ak-pill ak-cut' : 'ak-cut'}>{children}</span></div>;
const load = async () => { const d = await gql<any>('{buyerProjects(first:200,orderBy:[{updatedAt:DescNullsLast}]){totalCount edges{node{id name stage registrationStatus registrationValidTill decision project{id name} buyer{id name score status nextCallAt}}}} projects(first:60){edges{node{id name}}}}'); return { rows: nodes<any>(d.buyerProjects), total: d.buyerProjects.totalCount as number, projects: nodes<any>(d.projects) }; };

const Board = () => {
  const { data, error, reload } = useLoad(load, 'board', 20_000), { act, note, busy, say } = useAct(reload);
  const [drag, setDrag] = useState<string | null>(null), [over, setOver] = useState<string | null>(null), [ask, setAsk] = useState<{ r: any; to: string; why: string } | null>(null), [adding, setAdding] = useState(false), [project, setProject] = useState('all'), [find, setFind] = useState('');
  if (!data) return <Page error={error} loading />;
  const now = new Date(), at = (k: string) => STAGES.findIndex(([s]) => s === k), name = (k: string) => STAGES[at(k)][1];
  const move = (r: any, to: string, why?: string) => { const from = r.stage; return act(() => update('buyerProject', r.id, { stage: to, ...(why && { stageSkipReason: why }) }), `${bare(r.buyer?.name)} is now at ${name(to)}`, () => update('buyerProject', r.id, { stage: from })); };
  const go = (r: any, to: string) => { if (!r || r.stage === to) return; if (at(to) === at(r.stage) + 1) void move(r, to); else setAsk({ r, to, why: '' }); };
  const rows = data.rows.filter((r) => !['CLOSED', 'JUNK'].includes(r.buyer?.status) && (project === 'all' || r.project?.id === project) && (!find || `${r.buyer?.name} ${r.project?.name}`.toLowerCase().includes(find.toLowerCase())));
  return (
    <Page>
      <div className="ak-tools" data-board="">
        <div className="ak-row" style={{ minWidth: 0 }}><span className="ak-view">By stage <span className="ak-quiet ak-num">· {rows.length}</span></span><span className="ak-quiet ak-cut">{(() => { const late = rows.filter((r) => r.buyer?.nextCallAt && new Date(r.buyer.nextCallAt) < now).length, hot = rows.filter((r) => r.buyer?.score === 'HOT').length; return [late ? `${plural(late, 'call')} overdue` : 'No calls overdue', hot ? `${hot} hot` : null].filter(Boolean).join(', '); })()}</span></div>
        <div className="ak-row ak-board-tools">
          <input className="ak-input ak-find" type="search" aria-label="Find a buyer" placeholder="Find a buyer" value={find} onChange={(e) => setFind(e.target.value)} />
          <Select kind="pick" label="Project" value={project} onPick={setProject} options={[{ value: 'all', label: 'All projects' }, ...data.projects.map((p: any) => ({ value: p.id, label: bare(p.name) }))]} />
          <Button kind="main" onClick={() => setAdding(true)}>Add to pipeline</Button>
        </div>
      </div>
      <div className="ak-board" role="group" aria-label="Pipeline by stage">{STAGES.map(([k, l], i) => { const list = rows.filter((r) => r.stage === k); return (
        <section key={k} className="ak-col" aria-label={`${l}, ${list.length}`} data-over={over === k ? '' : undefined} onDragOver={(e) => { e.preventDefault(); if (over !== k) setOver(k); }} onDrop={(e) => { e.preventDefault(); const r = data.rows.find((x) => x.id === drag); setDrag(null); setOver(null); go(r, k); }}>
          <header><h2 className="ak-stage" style={{ background: HUE[k] }}>{l}</h2><span className="ak-quiet ak-num">{list.length}</span></header>
          {list.map((r) => { const late = r.buyer?.nextCallAt && new Date(r.buyer.nextCallAt) < now, ended = r.registrationValidTill && dayDiff(r.registrationValidTill, now) < 0, reg = ended ? 'Registration ended' : r.registrationStatus === 'VALID' ? `Registered till ${day(r.registrationValidTill)}` : 'Not registered', who = bare(r.buyer?.name) || 'Buyer', turn = [...who].reduce((n, c) => n + c.charCodeAt(0), 0) % 360; return (
            <article key={r.id} className="ak-deal" draggable data-drag={drag === r.id ? '' : undefined} onDragStart={() => setDrag(r.id)} onDragEnd={() => { setDrag(null); setOver(null); }}>
              <div className="ak-deal-top"><span className="ak-dot" aria-hidden="true" style={{ background: `conic-gradient(from ${turn}deg, #f6a56d, #f3a3be, #e6c5f2, #fbdcc6, #f6a56d)` }}>{who[0]}</span><h3><button type="button" className="ak-tile-open" onClick={() => openPanel('buyerProject', r.id)}>{who}</button></h3>
                {i < STAGES.length - 1 && <button type="button" className="ak-next" disabled={busy} title={`Move to ${STAGES[i + 1][1]}`} aria-label={`Move ${who} to ${STAGES[i + 1][1]}`} onClick={() => go(r, STAGES[i + 1][0])}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>}</div>
              <div className="ak-deal-rows">
                <Row icon="project" pill>{r.project ? bare(r.project.name) : 'No project'}</Row>
                <Row icon="call" tone={late ? 'stop' : undefined}>{late ? `Call was due ${dayTime(r.buyer.nextCallAt)}` : r.buyer?.nextCallAt ? dayTime(r.buyer.nextCallAt) : 'No call booked'}</Row>
                <Row icon="score">{r.buyer?.score && r.buyer.score !== 'UNKNOWN' ? words(r.buyer.score) : 'Not scored'}</Row>
                {k !== 'LEAD' && <Row icon="reg" tone={ended ? 'stop' : undefined}>{reg}</Row>}
              </div>
            </article>); })}
          <button type="button" className="ak-new" onClick={() => setAdding(true)}>+ New</button>
        </section>); })}</div>
      {data.total > data.rows.length && <p className="ak-quiet">Showing the {data.rows.length} latest of {plural(data.total, 'card')}.</p>}
      {ask && <Sheet title={`Move to ${name(ask.to)}?`} onClose={() => setAsk(null)} footer={<Button kind="ink" wide disabled={busy} onClick={async () => { if (!ask.why.trim()) return say('Write a short reason first.'); if (await move(ask.r, ask.to, ask.why.trim())) setAsk(null); }}>Move {bare(ask.r.buyer?.name)}</Button>}><p className="ak-quiet">{at(ask.to) < at(ask.r.stage) ? 'This goes back a stage.' : 'This skips a stage.'} The reason is kept on the record.</p><Field label="Why?"><input className="ak-input" value={ask.why} onChange={(e) => setAsk({ ...ask, why: e.target.value })} /></Field></Sheet>}
      {adding && <AddForm object="buyerProject" one="to pipeline" onClose={() => setAdding(false)} onDone={(_, text) => { setAdding(false); void reload(); say(text, 'ok'); }} />}
      {note}
    </Page>
  );
};

export default defineFrontComponent({ universalIdentifier: IDS.board, name: 'board', description: 'Buyers on projects, by stage', component: Board });
