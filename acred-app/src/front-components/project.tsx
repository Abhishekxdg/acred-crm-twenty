import { useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { useSelectedRecordIds } from 'twenty-sdk/front-component';
import { bare, Button, Card, Chips, confirm, day, Empty, gql, LinkButton, micros, nodes, openPanel, Page, plural, rupees, Strip, Tag, update, useAct, useLoad, words } from 'src/kit/kit';
import { IDS } from 'src/ids';

// The project as the salesperson needs it (brief, sections 7.3 and 13): homes, facts with their source, terms, and what is missing
const HOME: Record<string, string> = { STUDIO: 'Studio', BHK1: '1 BHK', BHK1_STUDY: '1 BHK + Study', BHK2: '2 BHK', BHK2_STUDY: '2 BHK + Study', BHK3: '3 BHK', BHK3_STUDY: '3 BHK + Study', LOFT: 'Loft', SKY_VILLA: 'Sky Villa' };
const load = async (id: string) => { const d = await gql<any>(`query($id:UUID!){project(filter:{id:{eq:$id}}){id name status sheetComplete area summary possession rera pageVersion pageUpdatedAt priceFrom{amountMicros} priceTo{amountMicros} buyerPage{primaryLinkUrl} developer{id name contactName salesRmName salesRmPhone{primaryPhoneNumber primaryPhoneCallingCode}}
  termsCards(first:1){edges{node{id brokeragePercent brokerageTerms dueAt payoutDays registrationDays registrationMethod contactName checkedOn}}} unitLayouts(first:120){edges{node{id name homeType tower superBuiltUp carpet floors priceFrom{amountMicros} roomSizes facing checkedWithRmAt}}} projectFacts(first:80){edges{node{id name topic detail sourceName checkedOn}}} paymentPlans(first:10){edges{node{id name isLive validTill}}} } planMilestones(first:200,orderBy:[{step:AscNullsLast}]){edges{node{id name step percent trigger paymentPlanId}}}}`, { id }); return d.project && { ...d.project, milestones: nodes<any>(d.planMilestones) }; };

const Project = () => {
  const id = useSelectedRecordIds()[0] ?? '', { data: p, error, reload } = useLoad(() => load(id), id, 60_000), { act, note, busy, say } = useAct(reload);
  const [type, setType] = useState('all'), [compare, setCompare] = useState<string[]>([]);
  if (!p) return <Page error={error} loading />;
  const terms = nodes<any>(p.termsCards)[0], homes = nodes<any>(p.unitLayouts), facts = nodes<any>(p.projectFacts), plans = nodes<any>(p.paymentPlans), live = plans.find((x) => x.isLive), rm = p.developer?.salesRmPhone;
  const need = [{ l: 'Brokerage terms', ok: Boolean(terms?.brokeragePercent || terms?.brokerageTerms) }, { l: 'Payout days', ok: terms?.payoutDays != null }, { l: 'How long a registration stays valid', ok: terms?.registrationDays != null }, { l: 'How registration is done', ok: Boolean(terms?.registrationMethod) }, { l: 'Developer’s point of contact', ok: Boolean(terms?.contactName || p.developer?.contactName) }, { l: 'Project sheet', ok: Boolean(p.sheetComplete) }], left = need.filter((n) => !n.ok);
  const types = [...new Set(homes.map((h) => h.homeType).filter(Boolean))], shown = homes.filter((h) => type === 'all' || h.homeType === type), chosen = compare.map((c) => homes.find((h) => h.id === c)).filter(Boolean);
  const answers = facts.filter((f) => f.topic === 'OBJECTION'), rest = facts.filter((f) => f.topic !== 'OBJECTION');
  const Fact = ({ f }: { f: any }) => <div className="ak-item"><div><div className="ak-row" data-between=""><span className="ak-strong">{bare(f.name)}</span><Tag>{f.topic === 'RERA' ? 'RERA' : words(f.topic)}</Tag></div><p style={{ margin: '4px 0', maxWidth: '68ch' }}>{f.detail}</p><p className="ak-label">{f.sourceName || 'No source'}{f.checkedOn ? `, checked ${day(f.checkedOn)}` : ', never checked'}</p></div></div>;
  return (
    <Page>
      <section className="ak-card">
        <div className="ak-row ak-wrap" data-between=""><div><h2 className="ak-h">{bare(p.name)}</h2><p className="ak-quiet">{[p.area, p.developer && bare(p.developer.name)].filter(Boolean).join(' · ')}</p></div><Tag tone={p.status === 'LIVE' ? 'ok' : 'wait'}>{p.status === 'DRAFT' ? 'Being set up' : words(p.status)}</Tag></div>
        <p><span className="ak-title">{p.priceFrom ? `${rupees(micros(p.priceFrom))} to ${rupees(micros(p.priceTo))}` : 'Price unknown'}</span></p>
        {p.summary && <p style={{ maxWidth: '68ch' }}>{p.summary}</p>}
        <div className="ak-row ak-wrap"><LinkButton label="Open the buyer’s page" href={p.buyerPage?.primaryLinkUrl || null} off="No buyer page is linked yet">What the buyer sees</LinkButton><LinkButton label="Call the developer’s sales RM" href={rm?.primaryPhoneNumber ? `tel:${rm.primaryPhoneCallingCode}${rm.primaryPhoneNumber}` : null} off="No RM number yet">Call the RM</LinkButton></div>
      </section>
      {p.status !== 'LIVE' && <Card title={left.length ? `${left.length} left before it can go live` : 'Ready to go live'} aside={<Button kind={left.length ? undefined : 'main'} disabled={busy || left.length > 0} onClick={async () => { if (await confirm(`Make ${p.name} live?`, 'Callers can then pitch it to buyers.', 'Go live')) void act(() => update('project', id, { status: 'LIVE' }), `${p.name} is live`, () => update('project', id, { status: 'DRAFT' })); }}>Go live</Button>}>
        <div className="ak-list">{need.map((n) => <div key={n.l} className="ak-item"><div className="ak-row" data-between=""><span>{n.l}</span><Tag tone={n.ok ? 'ok' : 'wait'}>{n.ok ? 'Done' : 'Missing'}</Tag></div></div>)}</div>
        <div className="ak-row ak-wrap">{terms && <Button onClick={() => openPanel('termsCard', terms.id)}>Fill in the terms card</Button>}{!p.sheetComplete && <Button disabled={busy} onClick={() => facts.length ? void act(() => update('project', id, { sheetComplete: true }), 'Project sheet marked complete', () => update('project', id, { sheetComplete: false })) : say('Add the project’s facts first.')}>The project sheet is complete</Button>}</div>
      </Card>}
      <div className="ak-cols" data-even="">
        <div className="ak-stack">
          <Card title="Homes" aside={homes.length > 0 && <span className="ak-quiet">{plural(shown.length, 'layout')}</span>}>
            {homes.length ? <><Chips label="Type" value={type} onPick={setType} scroll options={[{ value: 'all', label: 'All' }, ...types.map((t) => ({ value: t as string, label: HOME[t] ?? t }))]} />
              <div className="ak-list">{shown.map((h) => <div key={h.id} className="ak-item" data-actions=""><button type="button" className="ak-open" data-plain="" onClick={() => openPanel('unitLayout', h.id)}><span style={{ minWidth: 0 }}><span className="ak-cut ak-strong ak-name">{HOME[h.homeType] ?? 'Home'} · {bare(h.name)}</span><span className="ak-cut ak-quiet">{[h.tower && `Tower ${h.tower}`, h.carpet && `${h.carpet} sq ft carpet`, h.priceFrom?.amountMicros && `from ${rupees(micros(h.priceFrom))}`, h.checkedWithRmAt ? `RM checked ${day(h.checkedWithRmAt)}` : 'not checked with the RM'].filter(Boolean).join(' · ')}</span></span></button><div className="ak-row" data-actions=""><Button disabled={busy} onClick={() => void act(() => update('unitLayout', h.id, { checkedWithRmAt: new Date().toISOString() }), `${h.name} marked as checked with the RM`)}>Checked with RM</Button><button type="button" className="ak-chip" aria-pressed={compare.includes(h.id)} onClick={() => setCompare(compare.includes(h.id) ? compare.filter((c) => c !== h.id) : [...compare, h.id].slice(-3))}>Compare</button></div></div>)}</div></> : <Empty>No homes loaded yet. The brief says there are 55 layouts on the source page; they have to be added with their plans.</Empty>}
          </Card>
          {chosen.length > 1 && <Card title="Side by side"><div className="ak-table" tabIndex={0} role="region" aria-label="Homes side by side"><table><thead><tr><th scope="col">What</th>{chosen.map((h: any) => <th key={h.id} scope="col">{h.name}</th>)}</tr></thead><tbody>{([['Type', (h: any) => HOME[h.homeType]], ['Tower', (h: any) => h.tower], ['Carpet', (h: any) => h.carpet && `${h.carpet} sq ft`], ['Super built-up', (h: any) => h.superBuiltUp && `${h.superBuiltUp} sq ft`], ['Floors', (h: any) => h.floors], ['Price from', (h: any) => h.priceFrom?.amountMicros && rupees(micros(h.priceFrom))], ['Rooms', (h: any) => h.roomSizes], ['Facing', (h: any) => h.facing]] as const).map(([l, f]) => <tr key={l}><th scope="row">{l}</th>{chosen.map((h: any) => <td key={h.id}>{f(h) || 'Unknown'}</td>)}</tr>)}</tbody></table></div></Card>}
          <Card title="Brokerage and terms" aside={<Tag>Never shown to buyers</Tag>}>{terms ? <><Strip items={[{ label: 'Brokerage', value: terms.brokeragePercent != null ? `${terms.brokeragePercent}%` : 'Not set' }, { label: 'Payout', value: terms.payoutDays != null ? plural(terms.payoutDays, 'day') : 'Not set' }, { label: 'Registration', value: terms.registrationDays != null ? plural(terms.registrationDays, 'day') : 'Not set' }]} />{terms.brokerageTerms && <p>{terms.brokerageTerms}</p>}</> : <Empty>There is no terms card for this project, or your role may not see it.</Empty>}</Card>
          <Card title="Payment plan">{live ? <><p className="ak-row ak-wrap"><span className="ak-strong">{bare(live.name)}</span>{live.validTill && <Tag tone={new Date(live.validTill) < new Date() ? 'stop' : 'ok'}>{new Date(live.validTill) < new Date() ? 'Expired' : 'Valid till'} {day(live.validTill)}</Tag>}</p><div className="ak-list">{p.milestones.filter((x: any) => x.paymentPlanId === live.id).map((m: any) => <div key={m.id} className="ak-item"><div className="ak-row" data-between=""><span>{m.trigger || m.name}</span><span className="ak-num ak-strong">{m.percent}%</span></div></div>)}</div></> : <Empty>{plans.length ? 'No plan is marked live.' : 'No payment plan yet.'}</Empty>}</Card>
        </div>
        <div className="ak-stack">
          <Card title="Say it like this">{answers.length ? <div className="ak-list">{answers.map((f) => <Fact key={f.id} f={f} />)}</div> : <Empty>No objection answers yet. The brief asks for four with a source: distance, too many homes, lifts and possession.</Empty>}</Card>
          <Card title="Facts">{rest.length ? <div className="ak-list">{rest.map((f) => <Fact key={f.id} f={f} />)}</div> : <Empty>No facts yet.</Empty>}</Card>
        </div>
      </div>
      {note}
    </Page>
  );
};

export default defineFrontComponent({ universalIdentifier: IDS.project, name: 'project', description: 'Homes, facts, terms and what is missing before a project goes live', component: Project });
