import { useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { bare, Button, Card, Chips, Empty, Field, gql, micros, nodes, openList, Page, rupees, Strip, useLoad, Select } from 'src/kit/kit';
import { IDS } from 'src/ids';
import { emi, moneyView, num, preEmi, scenario } from 'src/lib/rules';

// Numbers (brief, 7.5). The calculator does the maths; every figure is illustrative and editable; the high case never stands alone.
const load = async () => { const d = await gql<any>('{settings(first:200){edges{node{id key name value unit}}} projects(first:60){edges{node{id name status area possession rera priceFrom{amountMicros} priceTo{amountMicros} developer{name} paymentPlans(first:5,filter:{isLive:{eq:true}}){edges{node{id name}}}}}} planMilestones(first:200,orderBy:[{step:AscNullsLast}]){edges{node{id percent trigger paymentPlanId}}}}'); return { milestones: nodes<any>(d.planMilestones), settings: nodes<any>(d.settings), projects: nodes<any>(d.projects) }; };
const Box = ({ label, value, onChange, hint }: { label: string; value: string; onChange: (v: string) => void; hint?: string }) => <Field label={label}><input className="ak-input" inputMode="decimal" value={value} placeholder={hint} onChange={(e) => onChange(e.target.value)} /></Field>;

const Numbers = () => {
  const { data, error } = useLoad(load, 'numbers', 120_000);
  const [tab, setTab] = useState<'money' | 'investor' | 'compare'>('money'), [budget, setBudget] = useState(''), [own, setOwn] = useState(''), [rate, setRate] = useState<string | null>(null), [years, setYears] = useState<string | null>(null), [drawn, setDrawn] = useState('20'), [plan, setPlan] = useState('');
  const [i, setI] = useState({ price: '', paid: '', years: '5', low: '', base: '', high: '', rentLow: '', rentBase: '', rentHigh: '' }), [pick, setPick] = useState<string[]>([]);
  if (!data) return <Page error={error} loading />;
  const s = Object.fromEntries(data.settings.map((x) => [x.key, x.value])), name = Object.fromEntries(data.settings.map((x) => [x.key, x.name]));
  const total = num(budget), m = total && total > 0 ? moneyView(total, s) : null, r = num(rate ?? s.loan_rate_percent), y = num(years ?? s.loan_years), loan = total ? Math.max(0, total - (num(own) ?? 0)) : 0;
  const livePlan = nodes<any>(data.projects.find((p) => p.id === plan)?.paymentPlans)[0];
  const cases = ([['Low', i.low, i.rentLow], ['Base', i.base, i.rentBase], ['High', i.high, i.rentHigh]] as const).map(([l, g, rent]) => ({ l, g: num(g), rent: num(rent) })), ready = num(i.price) && num(i.years) && cases.every((c) => c.g != null && c.rent != null);
  const chosen = pick.map((id) => data.projects.find((p) => p.id === id)).filter(Boolean);
  return (
    <Page>
      <header className="ak-hero"><div style={{ minWidth: 0 }}><h1 className="ak-big">Work out the numbers</h1><p className="ak-quiet">Illustrative only. Every figure can be changed. Not financial advice, and no return is guaranteed.</p></div></header>
      <div className="ak-tools"><div className="ak-seg"><Chips label="View" value={tab} onPick={setTab} options={[{ value: 'money', label: 'Money view' }, { value: 'investor', label: 'Investor view' }, { value: 'compare', label: 'Compare projects' }]} scroll /></div></div>
      {tab === 'money' && <div className="ak-cols" data-even="">
        <Card title="What the budget buys">
          <div className="ak-white"><Box label="All-in budget, in rupees" value={budget} onChange={setBudget} hint="9000000" /></div>
          {!m ? <Empty>Type the budget the buyer confirmed. It is treated as everything included.</Empty> : 'missing' in m ? <><p className="ak-say" data-tone="wait">Not calculated. Admin has not entered: {m.missing.map((k) => name[k] ?? k).join(', ')}. No rate is assumed.</p><div><Button onClick={() => void openList('settings')}>Open rules and rates</Button></div></> : <>
            <p><span className="ak-title">{rupees(m.base)}</span> <span className="ak-quiet">base price that fits</span></p>
            <Strip items={[{ label: 'GST', value: rupees(m.gst) }, { label: 'Stamp duty', value: rupees(m.stamp) }, { label: 'Registration', value: rupees(m.registration) }, { label: 'Other', value: rupees(m.other) }]} />
            <Field label="Split by a project’s live payment plan"><Select label="Project" value={plan} onPick={setPlan} placeholder="Choose a project" options={data.projects.map((p: any) => ({ value: p.id, label: bare(p.name) }))} /></Field>
            {plan && (livePlan ? <div className="ak-list">{data.milestones.filter((x) => x.paymentPlanId === livePlan.id).map((x) => <div key={x.id} className="ak-item"><div className="ak-row" data-between=""><span>{x.trigger} · {x.percent}%</span><span className="ak-num ak-strong">{rupees((m.base * x.percent) / 100)}</span></div></div>)}</div> : <Empty>That project has no live payment plan.</Empty>)}
          </>}
        </Card>
        <Card title="Monthly payment">
          <div className="ak-white ak-two"><Box label="Own money, in rupees" value={own} onChange={setOwn} hint="2000000" /><Box label="Loan rate, % (example)" value={rate ?? s.loan_rate_percent ?? ''} onChange={setRate} hint="Type a rate" /><Box label="Years (example)" value={years ?? s.loan_years ?? ''} onChange={setYears} hint="Type the years" /><Box label="Loan drawn so far, %" value={drawn} onChange={setDrawn} /></div>
          {total && r != null && y ? <><p><span className="ak-title">{rupees(emi(loan, r, y))}</span> <span className="ak-quiet">a month, full EMI</span></p><Strip items={[{ label: 'Loan', value: rupees(loan) }, { label: `Pre-EMI at ${num(drawn) ?? 0}% drawn`, value: rupees(preEmi((loan * (num(drawn) ?? 0)) / 100, r)) }]} /></> : <Empty>Needs the budget, a loan rate and the years.</Empty>}
        </Card>
      </div>}
      {tab === 'investor' && <Card title="Three cases, always together">
        <div className="ak-white ak-two ak-four"><Box label="Price, in rupees" value={i.price} onChange={(v) => setI({ ...i, price: v })} /><Box label="Money actually paid" value={i.paid} onChange={(v) => setI({ ...i, paid: v })} /><Box label="Years held" value={i.years} onChange={(v) => setI({ ...i, years: v })} /></div>
        <div className="ak-table" tabIndex={0} role="region" aria-label="Investor cases"><table><thead><tr><th scope="col">Case</th><th scope="col">Growth a year, %</th><th scope="col">Rent a month, ₹</th><th scope="col">Yield</th><th scope="col">Value at exit</th><th scope="col">Gain before tax</th></tr></thead><tbody>{cases.map((c, n) => { const g = (['low', 'base', 'high'] as const)[n], rk = (['rentLow', 'rentBase', 'rentHigh'] as const)[n], x = ready ? scenario({ price: num(i.price)!, paid: num(i.paid) ?? 0, growth: c.g!, monthlyRent: c.rent!, years: num(i.years)! }) : null; return <tr key={c.l}><th scope="row">{c.l}</th><td style={{ minWidth: 112 }}><input className="ak-input" inputMode="decimal" aria-label={`${c.l} growth`} value={i[g]} onChange={(e) => setI({ ...i, [g]: e.target.value })} /></td><td style={{ minWidth: 128 }}><input className="ak-input" inputMode="decimal" aria-label={`${c.l} rent`} value={i[rk]} onChange={(e) => setI({ ...i, [rk]: e.target.value })} /></td><td>{x ? `${x.yieldPercent.toFixed(1)}%` : '–'}</td><td>{x ? rupees(x.exit) : '–'}</td><td>{x ? `${rupees(x.gain)}${x.onPaid != null ? ` (${Math.round(x.onPaid)}% on paid)` : ''}` : '–'}</td></tr>; })}</tbody></table></div>
        {!ready && <Empty>Fill in all three cases. Where rent and growth figures come from is still open in the brief, so none is filled in for you.</Empty>}
      </Card>}
      {tab === 'compare' && <Card title="Projects side by side"><div className="ak-chips" role="group" aria-label="Projects">{data.projects.map((p) => <button key={p.id} type="button" className="ak-chip" aria-pressed={pick.includes(p.id)} onClick={() => setPick(pick.includes(p.id) ? pick.filter((x) => x !== p.id) : [...pick, p.id].slice(-4))}>{bare(p.name)}</button>)}</div>
        {chosen.length > 1 ? <div className="ak-table" tabIndex={0} role="region" aria-label="Projects side by side"><table><thead><tr><th scope="col">What</th>{chosen.map((p: any) => <th key={p.id} scope="col">{bare(p.name)}</th>)}</tr></thead><tbody>{([['Area', (p: any) => p.area], ['Price', (p: any) => p.priceFrom?.amountMicros && `${rupees(micros(p.priceFrom))} to ${rupees(micros(p.priceTo))}`], ['Possession', (p: any) => p.possession], ['Developer', (p: any) => p.developer && bare(p.developer.name)], ['RERA', (p: any) => p.rera]] as const).map(([l, f]) => <tr key={l}><th scope="row">{l}</th>{chosen.map((p: any) => <td key={p.id}>{f(p) || 'Unknown'}</td>)}</tr>)}</tbody></table></div> : <Empty>Pick two to four projects.{data.projects.length < 2 ? ' Only one is in the library so far.' : ''}</Empty>}
      </Card>}
    </Page>
  );
};

export default defineFrontComponent({ universalIdentifier: IDS.numbers, name: 'numbers', description: 'Money view, investor view and compare', component: Numbers });
