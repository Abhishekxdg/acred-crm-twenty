import { useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { useSelectedRecordIds } from 'twenty-sdk/front-component';
import { bare, Button, Card, Chips, day, Empty, Field, gql, micros, nodes, openPanel, Page, rupees, Sheet, Tag, update, useAct, useLoad, When } from 'src/kit/kit';
import { IDS } from 'src/ids';
import { dayDiff } from 'src/lib/rules';

// One buyer on one project: its stage, its registration and what it earns (brief, principles 2 and 8)
const STAGES = [['LEAD', 'Lead'], ['INTERESTED', 'Interested'], ['MEETING', 'Meeting'], ['DECISION', 'Decision'], ['BOOKED', 'Booked']] as const;
const REG = [['NONE', 'Not registered'], ['WAITING', 'Waiting for approval'], ['SENT', 'Sent to developer'], ['VALID', 'Valid'], ['EXPIRED', 'Expired']] as const;
const load = async (id: string) => { const d = await gql<any>('query($id:UUID!){buyerProject(filter:{id:{eq:$id}}){id name stage stageSkipReason registrationStatus registrationValidTill reaction decision negotiation objections buyer{id name} project{id name termsCards(first:1){edges{node{registrationDays registrationMethod}}}} bookings{edges{node{id unit status value{amountMicros} bookedOn}}}}}', { id }); const ids = nodes<any>(d.buyerProject?.bookings).map((b) => b.id); const lines = ids.length ? nodes<any>((await gql<any>('query($i:[UUID!]!){brokerageLines(filter:{bookingId:{in:$i}}){edges{node{id status bookingId expected{amountMicros}}}}}', { i: ids })).brokerageLines) : []; return d.buyerProject && { ...d.buyerProject, lines }; };

const Pair = () => {
  const id = useSelectedRecordIds()[0] ?? '', { data: p, error, reload } = useLoad(() => load(id), id), { busy, act, note, say } = useAct(reload);
  const [skip, setSkip] = useState<{ to: string; why: string } | null>(null);
  if (!p) return <Page error={error} loading />;
  const now = new Date(), at = STAGES.findIndex(([k]) => k === p.stage), terms = nodes<any>(p.project?.termsCards)[0], ended = p.registrationValidTill && dayDiff(p.registrationValidTill, now) < 0;
  const move = (to: string, why?: string) => { const from = p.stage; return act(() => update('buyerProject', id, { stage: to, ...(why && { stageSkipReason: why }) }), `Now at ${STAGES.find(([k]) => k === to)![1]}`, () => update('buyerProject', id, { stage: from })); };
  const go = (to: string, i: number) => { if (i === at) return; if (i > at + 1 || i < at) setSkip({ to, why: '' }); else void move(to); };
  return (
    <Page>
      <Card title={p.project ? bare(p.project.name) : 'Project'} aside={p.buyer && <Button kind="text" onClick={() => openPanel('buyer', p.buyer.id)}>{bare(p.buyer.name)}</Button>}>
        <div className="ak-steps" role="group" aria-label="Stage">{STAGES.map(([k, l], i) => <button key={k} type="button" className="ak-step" data-done={i < at ? '' : undefined} aria-current={i === at ? 'step' : undefined} disabled={busy} onClick={() => go(k, i)}>{l}</button>)}</div>
      </Card>
      <Card title="Registration" aside={ended ? <Tag tone="stop">Ended {day(p.registrationValidTill)}</Tag> : p.registrationValidTill ? <Tag tone="ok">Till {day(p.registrationValidTill)}</Tag> : undefined}>
        <Chips label="Registration" value={p.registrationStatus} onPick={(v) => void act(() => update('buyerProject', id, { registrationStatus: v }))} options={REG.map(([value, label]) => ({ value, label }))} />
        <When mode="date" clear settle={900} label="Valid till" value={(p.registrationValidTill ?? '').slice(0, 10)} onChange={(v) => void act(() => update('buyerProject', id, { registrationValidTill: v || null }), v ? 'Date saved' : 'Date cleared')} />
        <p className="ak-quiet">{terms?.registrationMethod || 'How to register is not on this project’s terms card yet.'}{terms?.registrationDays ? ` Valid for ${terms.registrationDays} days.` : ''}</p>
      </Card>
      <Card title="Booking and brokerage">{nodes<any>(p.bookings).length ? <div className="ak-list">{nodes<any>(p.bookings).map((b) => <div key={b.id} className="ak-item"><button type="button" className="ak-open" data-plain="" onClick={() => openPanel('booking', b.id)}><span><span className="ak-strong ak-name">{b.unit || 'Unit not set'} · {rupees(micros(b.value))}</span><span className="ak-quiet" style={{ display: 'block' }}>{p.lines.filter((l: any) => l.bookingId === b.id).map((l: any) => `${rupees(micros(l.expected))} ${String(l.status).toLowerCase().replace('_', ' ')}`).join(', ') || 'No brokerage line yet'}</span></span></button></div>)}</div> : <Empty>Nothing booked. The buyer pays the developer directly; only the brokerage is tracked here.</Empty>}</Card>
      {skip && <Sheet title={`Move to ${STAGES.find(([k]) => k === skip.to)![1]}`} onClose={() => setSkip(null)} footer={<Button kind="ink" wide disabled={busy} onClick={async () => { if (!skip.why.trim()) return say('A skipped stage or a step back needs a reason.'); if (await move(skip.to, skip.why.trim())) setSkip(null); }}>Move</Button>}><Field label="Why skip a stage or go back?"><input className="ak-input" value={skip.why} onChange={(e) => setSkip({ ...skip, why: e.target.value })} /></Field></Sheet>}
      {note}
    </Page>
  );
};

export default defineFrontComponent({ universalIdentifier: IDS.pair, name: 'pair', description: 'Stage, registration and brokerage for one buyer on one project', component: Pair });
