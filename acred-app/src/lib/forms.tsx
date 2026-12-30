import { useEffect, useState } from 'react';
import { bare, Button, Chips, create, Field, gql, inr, nodes, Sheet, useAct, useMe, Select, When } from 'src/kit/kit';
import { num, readPhone } from 'src/lib/rules';

// Short add forms: only what is needed to start. Everything else is filled in later, on the record, when it is known.
type Kind = 'text' | 'long' | 'phone' | 'money' | 'number' | 'date' | 'month' | 'pick' | 'link';
type F = { k: string; l: string; t: Kind; need?: boolean; hint?: string; options?: [string, string][]; from?: string };
const f = (k: string, l: string, t: Kind = 'text', x: Partial<F> = {}): F => ({ k, l, t, ...x }), project = f('projectId', 'Project', 'link', { from: 'projects' }), developer = f('developerId', 'Developer', 'link', { from: 'developers' });
const HOMES: [string, string][] = [['STUDIO', 'Studio'], ['BHK1', '1 BHK'], ['BHK2', '2 BHK'], ['BHK2_STUDY', '2 BHK + Study'], ['BHK3', '3 BHK'], ['BHK3_STUDY', '3 BHK + Study'], ['SKY_VILLA', 'Sky Villa']], DUE: [string, string][] = [['AGREEMENT', 'Agreement signed'], ['LOAN', 'Loan sanctioned'], ['REGISTRATION', 'Registration done']];
export const FORMS: Record<string, F[]> = {
  buyer: [f('name', 'Name', 'text', { need: true }), f('phone', 'Phone', 'phone', { need: true, hint: '98765 43210' }), project],
  buyerProject: [f('buyerId', 'Buyer', 'link', { from: 'buyers', need: true }), { ...project, need: true }],
  project: [f('name', 'Project name', 'text', { need: true }), f('area', 'Area', 'text', { hint: 'e.g. Bagalur' }), developer], developer: [f('name', 'Developer name', 'text', { need: true }), f('contactName', 'Point of contact'), f('contactPhone', 'Contact phone', 'phone')],
  unitLayout: [{ ...project, need: true }, f('name', 'Layout code', 'text', { need: true }), f('homeType', 'Type', 'pick', { options: HOMES }), f('carpet', 'Carpet area, sq ft', 'number'), f('priceFrom', 'Price from, ₹', 'money')], projectFact: [{ ...project, need: true }, f('name', 'Title', 'text', { need: true }), f('detail', 'The fact', 'long', { need: true }), f('sourceName', 'Where it came from', 'text', { need: true })],
  libraryQuestion: [f('name', 'Question', 'text', { need: true }), project, f('callbackOn', 'Call the buyer back on', 'date')], booking: [f('buyerProjectId', 'Buyer and project', 'link', { from: 'buyerProjects', need: true }), f('unit', 'Unit', 'text', { need: true }), f('value', 'Value, ₹', 'money', { need: true }), f('bookedOn', 'Booked on', 'date', { need: true })],
  brokerageLine: [f('bookingId', 'Booking', 'link', { from: 'bookings', need: true }), developer, f('expected', 'Expected, ₹', 'money', { need: true }), f('dueAt', 'Falls due at', 'pick', { options: DUE })], brokerageInvoice: [{ ...developer, need: true }, f('amount', 'Amount, ₹', 'money', { need: true })],
  monthlyTarget: [f('month', 'Month', 'month', { need: true }), project, f('bookings', 'Bookings', 'number'), f('brokerage', 'Brokerage, ₹', 'money')], leadSource: [f('name', 'Source name', 'text', { need: true }), f('platform', 'Platform', 'pick', { options: [['META', 'Meta'], ['NINETY_NINE_ACRES', '99acres'], ['GOOGLE', 'Google'], ['OTHER', 'Other']] })],
  ad: [f('name', 'Ad name', 'text', { need: true }), f('promise', 'What does it promise?', 'long', { need: true, hint: 'One line, as the buyer reads it' }), f('sourceId', 'Source', 'link', { from: 'leadSources' }), project], reason: [f('name', 'Reason', 'text', { need: true })], messageTemplate: [f('name', 'Template name', 'text', { need: true }), f('body', 'Text', 'long', { need: true, hint: 'Hi {name}, …' })],
  callOutcome: [f('name', 'Outcome', 'text', { need: true }), f('group', 'Group', 'pick', { need: true, options: [['NOT_REACHED', 'Not reached'], ['NOT_NOW', 'Spoke, not now'], ['MOVING', 'Spoke, moving']] })],
};
type Option = { id: string; name: string };
export const AddForm = ({ object, one, onClose, onDone }: { object: string; one: string; onClose: () => void; onDone: (id: string, text: string) => void }) => {
  const form = FORMS[object], me = useMe(), [v, setV] = useState<Record<string, string>>({}), [bad, setBad] = useState<Record<string, string>>({}), [links, setLinks] = useState<Record<string, Option[]>>({}), { busy, act, note } = useAct(async () => {});
  const from = [...new Set(form.map((x) => x.from).filter(Boolean))] as string[];
  useEffect(() => { if (from.length) gql<any>(`{${from.map((p) => `${p}(first:200,orderBy:[{name:AscNullsLast}]){edges{node{id name}}}`).join(' ')}}`).then((d) => setLinks(Object.fromEntries(from.map((p) => [p, nodes<Option>(d[p])]))), () => {}); }, [object]);
  const name = (k: string, p: string) => bare(links[p]?.find((o) => o.id === v[k])?.name);
  const save = async () => {
    const wrong: Record<string, string> = {}, data: Record<string, unknown> = {};
    for (const x of form) { const s = (v[x.k] ?? '').trim();
      if (!s) { if (x.need) wrong[x.k] = x.t === 'link' || x.t === 'pick' ? 'Choose one' : 'Fill this in'; continue; }
      if (x.t === 'phone') { const p = readPhone(s); if (!p.valid) wrong[x.k] = 'This is not a mobile number. Ten digits, or + and the country code.'; else data[x.k] = { primaryPhoneNumber: p.number, ...(p.callingCode && { primaryPhoneCallingCode: p.callingCode, primaryPhoneCountryCode: p.countryCode }) }; }
      else if (x.t === 'money' || x.t === 'number') { const n = num(s); if (n == null || n < 0) wrong[x.k] = 'Type a number'; else data[x.k] = x.t === 'money' ? inr(n) : n; }
      else data[x.k] = x.t === 'month' ? `${s}-01` : s; }
    setBad(wrong); if (Object.keys(wrong).length) return;
    let id = '', said = '';
    const ok = await act(async () => {
      if (object === 'buyer') { // the same number never makes a second buyer
        const { projectId, ...b } = data, n = (data.phone as any).primaryPhoneNumber, known = nodes<any>((await gql<any>('query($n:String!){buyers(filter:{phone:{primaryPhoneNumber:{eq:$n}}},first:1){edges{node{id name buyerProjects{edges{node{projectId}}}}}}}', { n })).buyers)[0];
        id = known?.id ?? (await create('buyer', { ...b, status: 'NEW', arrivedAt: new Date().toISOString(), ...(me && { ownerId: me.id }) })); said = known ? `Already here as ${bare(known.name)}, so nothing was doubled` : `${b.name} added`;
        if (projectId && !(known && nodes<any>(known.buyerProjects).some((p) => p.projectId === projectId))) await create('buyerProject', { name: `${bare(known?.name ?? (b.name as string))} · ${name('projectId', 'projects')}`, buyerId: id, projectId });
      } else if (object === 'buyerProject') {
        const known = nodes<any>((await gql<any>('query($b:UUID!,$p:UUID!){buyerProjects(filter:{and:[{buyerId:{eq:$b}},{projectId:{eq:$p}}]},first:1){edges{node{id}}}}', { b: data.buyerId, p: data.projectId })).buyerProjects)[0]; id = known?.id ?? (await create('buyerProject', { ...data, name: `${name('buyerId', 'buyers')} · ${name('projectId', 'projects')}`, stage: 'LEAD' })); said = known ? 'That buyer is already on this project' : 'Added to the pipeline';
      } else { const label = (data.name as string) ?? (object === 'booking' ? `${name('buyerProjectId', 'buyerProjects')}, ${data.unit}` : object === 'monthlyTarget' ? `${new Date(data.month as string).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}` : object === 'brokerageLine' ? `Brokerage, ${name('bookingId', 'bookings')}` : `Invoice, ${name('developerId', 'developers')}`); id = await create(object, { ...data, name: label, ...(object === 'projectFact' && { checkedOn: new Date().toLocaleDateString('en-CA') }) }); said = `${label} added`; }
    });
    if (ok) onDone(id, said);
  };
  return (
    <Sheet title={`Add ${one}`} onClose={onClose} footer={<Button kind="main" wide disabled={busy} onClick={() => void save()}>{busy ? 'Adding' : `Add ${one}`}</Button>}>
      {form.map((x) => { const set = (s: string) => { setV((o) => ({ ...o, [x.k]: s })); setBad(({ [x.k]: _, ...o }) => o); }, label = `${x.l}${x.need ? '' : ' (optional)'}`, p = { className: 'ak-input', value: v[x.k] ?? '', 'aria-invalid': bad[x.k] ? true : undefined, onChange: (e: any) => set(e.target.value) } as const; return (
        <div key={x.k} className="ak-stack" data-tight="">
          {x.t === 'pick' ? <><span className="ak-label">{label}</span><Chips label={x.l} value={v[x.k] ?? null} onPick={set} options={x.options!.map(([value, l]) => ({ value, label: l }))} /></>
            : x.t === 'date' || x.t === 'month' ? <When mode={x.t} clear={!x.need} label={label} value={v[x.k] ?? ''} invalid={!!bad[x.k]} onChange={set} />
            : <Field label={label}>{x.t === 'link' ? <Select label={x.l} value={v[x.k] ?? ''} invalid={!!bad[x.k]} onPick={set} placeholder={links[x.from!] ? (links[x.from!].length ? 'Choose' : 'None yet') : 'Loading'} options={(links[x.from!] ?? []).map((o) => ({ value: o.id, label: bare(o.name) }))} /> : x.t === 'long' ? <textarea {...p} placeholder={x.hint} /> : <input {...p} placeholder={x.hint} type={x.t === 'phone' ? 'tel' : 'text'} inputMode={x.t === 'money' || x.t === 'number' ? 'decimal' : x.t === 'phone' ? 'tel' : undefined} onKeyDown={(e) => { if (e.key === 'Enter') void save(); }} />}</Field>}
          {bad[x.k] && <p role="alert" className="ak-label" style={{ color: 'var(--stop)' }}>{bad[x.k]}</p>}
        </div>); })}
      {note}
    </Sheet>
  );
};
