import { useEffect, useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { useSelectedRecordIds } from 'twenty-sdk/front-component';
import { ago, Avatar, bare, Button, Card, Chips, confirm, create, day, dayTime, Empty, Field, fromBox, gql, inr, LinkButton, micros, nodes, openPanel, Page, plural, rupees, Sheet, Tag, toBox, update, useAct, useLoad, useMe, words, Select, When } from 'src/kit/kit';
import { IDS } from 'src/ids';
import { afterCall, canJunk, dayDiff, fill, num, route, suggestNext, waLink, type Outcome } from 'src/lib/rules';

// The call screen (brief, sections 6.4, 6.5 and 7). In the order a call goes: what the ad said, what the buyer wants, how it ended.
const OUT = 'id name group order countsAsTry nextInHours needsReason setsStatus setsFlag opens isOn';
const load = async (id: string) => {
  const d = await gql<any>(`query($id:UUID!){
    buyer(filter:{id:{eq:$id}}){id name status score tries flags firstCallAt arrivedAt nextCallAt nextStep pinnedAt purpose fit intent callerNote consent isSample reasonId
      formConfiguration confirmedConfiguration formBudget confirmedBudget{amountMicros} formArea confirmedArea formPossession confirmedPossession formLoan confirmedLoan
      phone{primaryPhoneNumber primaryPhoneCallingCode} source{name} ad{name angle promise}
      buyerProjects{edges{node{id name stage shortlist registrationStatus registrationValidTill project{id name}}}}
      callLogs(orderBy:[{calledAt:DescNullsLast}],first:20){edges{node{id calledAt outcome{name group}}}}
      meetings(orderBy:[{startsAt:DescNullsLast}],first:10){edges{node{id kind startsAt status place project{name}}}}
      trackedLinks(first:1){edges{node{token pageVersion lastSeenAt interactions project{pageVersion}}}}}
    callOutcomes(first:40,orderBy:[{order:AscNullsLast}],filter:{isOn:{eq:true}}){edges{node{${OUT}}}}
    reasons(first:60,filter:{isOn:{eq:true}}){edges{node{id name lists}}}
    messageTemplates(first:40,orderBy:[{order:AscNullsLast}],filter:{lane:{eq:BUSINESS_APP}}){edges{node{id name body usedFor}}}
    projects(first:60){edges{node{id name}}} settings(first:200){edges{node{key value}}}
  }`, { id });
  return { b: d.buyer, outcomes: nodes<any>(d.callOutcomes), reasons: nodes<any>(d.reasons), templates: nodes<any>(d.messageTemplates), projects: nodes<any>(d.projects), settings: Object.fromEntries(nodes<any>(d.settings).map((s) => [s.key, s.value])) as Record<string, string> };
};
const GROUPS = [{ k: 'MOVING', l: 'Spoke, moving' }, { k: 'NOT_NOW', l: 'Spoke, not now' }, { k: 'NOT_REACHED', l: 'Not reached' }];
const CLAIMS = [{ l: 'Configuration', form: 'formConfiguration', own: 'confirmedConfiguration', say: 'e.g. 2 BHK + Study' }, { l: 'Area', form: 'formArea', own: 'confirmedArea', say: 'Where they want to live' }, { l: 'Possession', form: 'formPossession', own: 'confirmedPossession', say: 'By when' }, { l: 'Loan', form: 'formLoan', own: 'confirmedLoan', say: 'e.g. Approved, needs one' }];
const LEVEL = [{ value: 'HIGH', label: 'High' }, { value: 'LOW', label: 'Low' }, { value: 'UNKNOWN', label: 'Unknown' }];

const Claim = ({ label, claim, value, hint, money, onSave }: { label: string; claim: string | null; value: string; hint: string; money?: boolean; onSave: (v: string) => void }) => {
  const [v, setV] = useState(value); useEffect(() => setV(value), [value]);
  return (
    <div className="ak-claim"><span className="ak-strong">{label}</span>
      <div className="ak-stack" data-tight="">
        <div className="ak-row"><input className="ak-input" aria-label={`${label}, confirmed`} inputMode={money ? 'decimal' : 'text'} placeholder={hint} value={v} onChange={(e) => setV(e.target.value)} onBlur={() => v !== value && onSave(v)} />{claim && !value && !money && <Button onClick={() => onSave(claim)} aria-label={`Confirm ${label}: ${claim}`}>Confirm</Button>}</div>
        <span className="ak-quiet">{claim ? `Form said: ${claim}` : 'Not on the form'}{value ? (money ? ` · confirmed ${rupees(Number(value))}` : ' · confirmed') : ' · unknown'}</span>
      </div></div>
  );
};

const CallScreen = () => {
  const id = useSelectedRecordIds()[0] ?? '', me = useMe();
  const { data, error, reload } = useLoad(() => load(id), id, 60_000), { busy, act, note, say } = useAct(reload);
  const [qualify, setQualify] = useState(false), [picked, setPicked] = useState<any>(null), [next, setNext] = useState(''), [reason, setReason] = useState<string | null>(null), [text, setText] = useState<string | null>(null), [template, setTemplate] = useState<string | null>(null), [callerNote, setCallerNote] = useState<string | null>(null);
  const [meet, setMeet] = useState<{ kind: 'SITE_VISIT' | 'F2F'; at: string; place: string; projectId: string } | null>(null);
  if (!data) return <Page error={error} loading />;
  const { b, settings } = data; if (!b) return <Page><Empty>This buyer is no longer in the CRM.</Empty></Page>;
  const now = new Date(), morning = num(settings.morning_hour) ?? 10, code = b.phone?.primaryPhoneCallingCode ?? '', n = b.phone?.primaryPhoneNumber ?? '', flags: string[] = b.flags ?? [], pairs = nodes<any>(b.buyerProjects), calls = nodes<any>(b.callLogs), link = nodes<any>(b.trackedLinks)[0];
  const set = (data: Record<string, unknown>, done?: string) => act(() => update('buyer', id, data), done);
  const reasons = picked?.needsReason ? data.reasons.filter((r) => r.lists?.includes(picked.needsReason)) : [], closes = picked?.setsStatus === 'CLOSED';
  const at = (days: number, hour: number) => { const d = new Date(now); d.setDate(d.getDate() + days); d.setHours(hour, 0, 0, 0); return toBox(d); };
  const quick = [{ l: 'In 1 hour', v: toBox(new Date(now.getTime() + 3.6e6)) }, ...(now.getHours() < 18 ? [{ l: 'Today, 6 pm', v: at(0, 18) }] : []), { l: 'Tomorrow morning', v: at(1, morning) }, { l: 'In 3 days', v: at(3, morning) }, { l: 'In a week', v: at(7, morning) }, { l: 'In a month', v: at(30, morning) }];
  const pick = (o: any) => { setPicked(o); setReason(null); const s = suggestNext(o as Outcome, now, morning); setNext(s ? toBox(s) : ''); };
  const saveCall = async () => {
    const r = afterCall(b, picked as Outcome, { nextAt: fromBox(next), reasonId: reason, lastOutcome: calls[0]?.outcome?.name ?? null, maxTries: num(settings.max_tries), now: new Date() });
    if ('error' in r) return say(r.error);
    const opens = picked.opens;
    const ok = await act(async () => { await create('callLog', { name: picked.name, buyerId: id, outcomeId: picked.id, calledAt: new Date().toISOString(), nextCallAt: r.buyer.nextCallAt, tryNumber: r.buyer.tries, ...(reason && { reasonId: reason }), ...(me && { callerId: me.id }) }); await update('buyer', id, r.buyer); if (opens === 'QUALIFY') for (const p of pairs.filter((p) => p.stage === 'LEAD')) await update('buyerProject', p.id, { stage: 'INTERESTED' }); }, r.outOfTries ? 'Saved. Out of tries, so this buyer is in Nurture until that date.' : r.buyer.nextCallAt ? `Saved. Next: ${dayTime(r.buyer.nextCallAt)}` : 'Saved and closed. The lead stays in the lead bank.');
    if (ok) { setPicked(null); if (opens === 'QUALIFY') setQualify(true); if (opens === 'VISIT') setMeet({ kind: 'SITE_VISIT', at: next, place: '', projectId: pairs[0]?.project?.id ?? '' }); }
  };
  const values = { name: (b.name as string).replace(/^Sample: /, '').split(' ')[0], project: pairs[0]?.project && bare(pairs[0].project.name), caller: me ? me.name.firstName : null, number: settings.calling_number, link: settings.web_address && link ? `${settings.web_address.replace(/\/$/, '')}/l/${link.token}` : null, when: nodes<any>(b.meetings).find((m) => m.status === 'BOOKED')?.startsAt ? dayTime(nodes<any>(b.meetings).find((m) => m.status === 'BOOKED')!.startsAt) : null };
  const message = text ?? '', left = [...message.matchAll(/\{(\w+)\}/g)].map((m) => m[1]), stopped = flags.includes('STOPPED');
  const meetPair = meet && pairs.find((p) => p.project?.id === meet.projectId), regBad = meet?.kind === 'SITE_VISIT' && (!meetPair || meetPair.registrationStatus !== 'VALID' || (meetPair.registrationValidTill && dayDiff(meetPair.registrationValidTill, now) < 0));
  const saveMeeting = async () => {
    if (!meet!.at) return say('Pick a day and time for the meeting.'); if (meet!.kind === 'SITE_VISIT' && !meet!.projectId) return say('Pick the project to visit.');
    const ok = await act(async () => { await create('meeting', { name: `${meet!.kind === 'F2F' ? 'Face to face' : 'Site visit'}, ${bare(b.name)}`, kind: meet!.kind, startsAt: fromBox(meet!.at), place: meet!.place, buyerId: id, status: 'BOOKED', ...(meet!.kind === 'SITE_VISIT' && { projectId: meet!.projectId }), ...(me && { hostId: me.id }) }); await update('buyer', id, { nextCallAt: fromBox(meet!.at), nextStep: meet!.kind === 'F2F' ? 'Face to face meeting' : 'Site visit' }); if (meetPair && ['LEAD', 'INTERESTED'].includes(meetPair.stage)) await update('buyerProject', meetPair.id, { stage: 'MEETING' }); }, 'Meeting booked. It will be on Today that day.');
    if (ok) setMeet(null);
  };
  const startMessage = (v: string) => { setTemplate(v); setText(v === 'custom' ? '' : fill(data.templates.find((t) => t.id === v)?.body ?? '', values).text); };
  const way = route(b.fit, b.intent), junkReason = b.reasonId ?? reason;

  return (
    <Page>
      <section className="ak-card">
        <div className="ak-row ak-wrap" data-between=""><div className="ak-who"><Avatar name={b.name} /><div style={{ minWidth: 0 }}><h2 className="ak-sheet-title">{bare(b.name)}</h2><p className="ak-quiet">{[b.isSample ? 'Sample buyer' : null, b.source?.name, b.arrivedAt && `arrived ${ago(b.arrivedAt, now)} ago`, b.tries ? plural(b.tries, 'try', 'tries') : null].filter(Boolean).join(' · ')}</p></div></div>
          <div className="ak-chips"><Tag tone={b.status === 'NEW' ? 'brand' : 'info'}>{({ NEW: 'First call', TRYING: 'Trying to reach', TALKING: 'In conversation' } as Record<string, string>)[b.status] ?? words(b.status)}</Tag>{flags.map((f) => <Tag key={f} tone="wait">{words(f)}</Tag>)}</div></div>
        <div className="ak-row"><LinkButton wide kind="main" label={`Call ${b.name}`} href={n && !flags.includes('INVALID_NUMBER') ? `tel:${code}${n}` : null} off={n ? 'This number is invalid' : 'No number'}>Call</LinkButton><LinkButton wide label={`WhatsApp ${b.name}`} href={n && !stopped && !flags.includes('NOT_ON_WHATSAPP') ? waLink(code, n, '') : null} off={stopped ? 'This buyer asked not to be messaged' : 'Not on WhatsApp'}>WhatsApp</LinkButton></div>
        {b.ad && <div className="ak-say" data-tone="brand"><span className="ak-strong">The ad said:</span> {b.ad.promise || 'Marketing has not written this yet.'}{b.ad.angle?.length ? ` (${b.ad.angle.map((x: string) => words(x).toLowerCase()).join(', ')})` : ''}</div>}
        {b.nextCallAt && <p className="ak-quiet">Next: {b.nextStep ?? 'Call'}, {dayTime(b.nextCallAt)}{new Date(b.nextCallAt) < now ? ' (overdue)' : ''}</p>}
        {n && !n.match(/^[6-9]\d{9}$/) && code === '+91' && <p className="ak-hint">{b.isSample ? 'A sample buyer. The number cannot be called.' : 'This does not look like a mobile number.'}</p>}
      </section>
          <Card title="How the call ended">
            <div className="ak-outcomes">{GROUPS.map((g) => <div key={g.k} className="ak-stack" data-tight=""><h3 className="ak-label">{g.l}</h3><div role="group" aria-label={g.l} className="ak-chips">{data.outcomes.filter((o) => o.group === g.k).map((o) => <button key={o.id} type="button" className="ak-chip" aria-pressed={picked?.id === o.id} onClick={() => pick(o)}>{o.name}</button>)}</div></div>)}</div>
            {canJunk(junkReason, calls.map((c) => ({ group: c.outcome?.group ?? '', calledAt: c.calledAt }))) && b.status !== 'JUNK' && b.status === 'CLOSED' && <div><Button kind="text" onClick={async () => { if (await confirm('Mark as junk?', 'It leaves Today but stays in the lead bank. Nothing is deleted.', 'Mark as junk', true)) void set({ status: 'JUNK', nextCallAt: null, junkEvidence: calls.some((c) => c.outcome?.group !== 'NOT_REACHED') ? 'A connected call' : 'Three no-answers at different times' }, 'Marked as junk. It stays in the lead bank.'); }}>Mark as junk</Button></div>}
          </Card>
      <div className="ak-cols" data-even="">
        <div className="ak-stack">
          <Card title="What they want" aside={<Button onClick={() => setQualify(true)}>{b.purpose === 'UNKNOWN' && b.fit === 'UNKNOWN' ? 'Ask and fill in' : 'Edit'}</Button>}>
            <dl className="ak-white ak-facts">{([['Wants it', b.purpose === 'LIVING' ? 'To live in' : b.purpose === 'INVESTING' ? 'To invest' : null, null], ['Budget', micros(b.confirmedBudget) == null ? null : rupees(micros(b.confirmedBudget)), b.formBudget], ...CLAIMS.map((c) => [c.l, b[c.own] || null, b[c.form]])] as [string, string | null, string | null][]).map(([l, own, form]) => [<dt key={`${l}t`}>{l}</dt>, <dd key={`${l}d`}>{own ? <span className="ak-strong">{own}</span> : form ? <span>{form} <span className="ak-quiet">form only</span></span> : <span className="ak-quiet">Unknown</span>}</dd>])}</dl>
            {way && <p className="ak-say" data-tone="ok"><span className="ak-strong">{way}.</span>{way === 'Close with a reason' ? ' The lead stays in the lead bank.' : ''}</p>}
          </Card>
          <Card title="Projects">
            {pairs.length ? <div className="ak-list">{pairs.map((p) => <div key={p.id} className="ak-item"><button type="button" className="ak-open" data-plain="" onClick={() => openPanel('buyerProject', p.id)}><span style={{ minWidth: 0 }}><span className="ak-cut ak-strong ak-name">{p.project ? bare(p.project.name) : 'Project'}</span><span className="ak-cut ak-quiet">{words(p.stage)} · registration {p.registrationStatus === 'NONE' ? 'missing' : words(p.registrationStatus).toLowerCase()}{p.registrationValidTill ? ` till ${day(p.registrationValidTill)}` : ''}</span></span></button></div>)}</div> : <Empty>No project yet. Add the one they asked about.</Empty>}
            {data.projects.some((p) => !pairs.find((x) => x.project?.id === p.id)) && <Field label="Add a project"><Select label="Add a project" value="" disabled={busy} placeholder="Choose" onPick={(v) => { const p = data.projects.find((x: any) => x.id === v); if (p) void act(() => create('buyerProject', { name: `${bare(b.name)} · ${p.name}`, buyerId: id, projectId: p.id }), `${p.name} added`); }} options={data.projects.filter((p) => !pairs.find((x) => x.project?.id === p.id)).map((p: any) => ({ value: p.id, label: bare(p.name) }))} /></Field>}
            {link && link.project?.pageVersion > (link.pageVersion ?? 0) && <p className="ak-say" data-tone="wait">The project page has changed since this buyer’s link was sent.</p>}
          </Card>
        </div>
        <div className="ak-stack">
          <Card title="Meetings" aside={<Button onClick={() => setMeet({ kind: 'SITE_VISIT', at: '', place: '', projectId: pairs[0]?.project?.id ?? '' })}>Book a meeting</Button>}>{nodes<any>(b.meetings).length ? <div className="ak-list">{nodes<any>(b.meetings).map((m) => <div key={m.id} className="ak-item"><button type="button" className="ak-open" data-plain="" onClick={() => openPanel('meeting', m.id)}><span className="ak-row" data-between=""><span className="ak-cut ak-name">{m.kind === 'F2F' ? 'Face to face' : (m.project ? bare(m.project.name) : 'Site visit')} · {dayTime(m.startsAt)}</span><Tag tone={m.status === 'DONE' ? 'ok' : m.status === 'NO_SHOW' ? 'stop' : 'info'}>{m.status === 'DONE' ? 'Done' : words(m.status)}</Tag></span></button></div>)}</div> : <Empty>None booked.</Empty>}</Card>
          <Card title="Caller note" aside={<Tag>Internal</Tag>}>
            <textarea className="ak-input" aria-label="Caller note, internal" placeholder="What they said, liked and worried about" value={callerNote ?? b.callerNote ?? ''} onChange={(e) => setCallerNote(e.target.value)} />
            <div className="ak-row" data-between=""><span className="ak-quiet">Never shown to Marketing or put in a message.</span><Button kind="ink" disabled={busy || callerNote == null || callerNote === (b.callerNote ?? '')} onClick={async () => { if (await set({ callerNote }, 'Note saved')) setCallerNote(null); }}>Save note</Button></div>
          </Card>
          <Card title="Message">
            {stopped ? <p className="ak-say" data-tone="stop">This buyer replied stop. They are never messaged again.</p> : <Chips label="Start from" value={text != null ? template : null} onPick={startMessage} options={[...data.templates.map((t) => ({ value: t.id as string, label: t.name as string })), { value: 'custom', label: 'Write my own' }]} />}
          </Card>
        </div>
      </div>
      {qualify && !picked && <Sheet title={`What ${bare(b.name).split(' ')[0]} wants`} onClose={() => setQualify(false)} footer={<Button kind="ink" wide onClick={() => setQualify(false)}>Done</Button>}>
            <Chips label="Living or investing" value={b.purpose} onPick={(v) => void set({ purpose: v })} options={[{ value: 'LIVING', label: 'To live in' }, { value: 'INVESTING', label: 'To invest' }, { value: 'UNKNOWN', label: 'Unknown' }]} />
            <div className="ak-list">
              <Claim label="All-in budget" money claim={b.formBudget} value={micros(b.confirmedBudget) == null ? '' : String(micros(b.confirmedBudget))} hint="Rupees, everything included" onSave={(v) => { const x = v.trim() === '' ? null : num(v); if (v.trim() && (x == null || x <= 0)) return say('Type the budget in rupees, for example 9000000.'); void set({ confirmedBudget: inr(x) }); }} />
              {CLAIMS.map((c) => <Claim key={c.own} label={c.l} claim={b[c.form]} value={b[c.own] ?? ''} hint={c.say} onSave={(v) => void set({ [c.own]: v })} />)}
            </div>
            <div className="ak-two" data-stack=""><div className="ak-stack" data-tight=""><h3 className="ak-label">Fit</h3><Chips label="Fit" value={b.fit} onPick={(v) => void set({ fit: v })} options={LEVEL} /></div><div className="ak-stack" data-tight=""><h3 className="ak-label">Intent</h3><Chips label="Intent" value={b.intent} onPick={(v) => void set({ intent: v })} options={LEVEL} /></div></div>
            {way && <p className="ak-say" data-tone="ok"><span className="ak-strong">{way}.</span>{way === 'Close with a reason' ? ' The lead stays in the lead bank.' : ''}</p>}
          
      </Sheet>}
      {picked && <Sheet key={picked.id} title={picked.name} onClose={() => setPicked(null)} footer={<Button kind="ink" wide disabled={busy} onClick={() => void saveCall()}>{closes ? 'Save and close the buyer' : 'Save call'}</Button>}>
        {reasons.length > 0 && <div className="ak-stack" data-tight=""><h3 className="ak-hs">Why?</h3><Chips label="Reason" value={reason} onPick={setReason} options={reasons.map((r) => ({ value: r.id, label: r.name }))} /></div>}
        {closes ? <p className="ak-quiet">This closes the buyer. Nothing is deleted.</p> : <div className="ak-stack" data-tight=""><h3 className="ak-hs">When next?</h3><Chips label="Next date" value={quick.find((q) => q.v === next)?.v ?? null} onPick={setNext} options={quick.map((q) => ({ value: q.v, label: q.l }))} /><When label="Or another time" value={next} onChange={setNext} /></div>}
      </Sheet>}
      {meet && !picked && <Sheet title="Book a meeting" onClose={() => setMeet(null)} footer={<Button kind="ink" wide disabled={busy} onClick={() => void saveMeeting()}>Book {meet.kind === 'F2F' ? 'meeting' : 'visit'}</Button>}>
        <Chips label="Kind of meeting" value={meet.kind} onPick={(kind) => setMeet({ ...meet, kind })} options={[{ value: 'SITE_VISIT', label: 'Site visit' }, { value: 'F2F', label: 'Face to face' }]} />
        <When label="Day and time" value={meet.at} onChange={(v) => setMeet({ ...meet, at: v })} />
        {meet.kind === 'SITE_VISIT' && <Field label="Project"><Select label="Project" value={meet.projectId ?? ''} placeholder="Choose" onPick={(v) => setMeet({ ...meet, projectId: v })} options={pairs.filter((p: any) => p.project?.id).map((p: any) => ({ value: p.project.id, label: bare(p.project.name) }))} /></Field>}
        <Field label="Place"><input className="ak-input" value={meet.place} onChange={(e) => setMeet({ ...meet, place: e.target.value })} /></Field>
        {regBad && meet.projectId && <p className="ak-say" data-tone="wait">This buyer has no valid registration with the developer. You can still book the visit.</p>}
      </Sheet>}
      {text != null && !picked && !meet && !stopped && <Sheet title="Message" onClose={() => setText(null)} footer={<LinkButton kind="ink" wide label="Open in WhatsApp" href={message.trim() && !left.length && n && !flags.includes('NOT_ON_WHATSAPP') ? waLink(code, n, message) : null} off="Finish the message first" onClick={() => void act(() => create('messageLog', { name: template === 'custom' ? 'Own words' : data.templates.find((t) => t.id === template)?.name ?? 'Message', lane: 'BUSINESS_APP', kind: template === 'custom' ? 'CUSTOM' : 'TEMPLATE', body: message, sentAt: new Date().toISOString(), buyerId: id, ...(template !== 'custom' && { templateId: template }), ...(me && { senderId: me.id }) }), 'Logged as sent from the Business app').then((ok) => ok && setText(null))}>Open in WhatsApp</LinkButton>}>
        <textarea className="ak-input" aria-label="Message" value={message} onChange={(e) => setText(e.target.value)} />
        {left.length > 0 && <p className="ak-say" data-tone="wait">Still to fill in: {left.join(', ')}.{left.includes('link') && !settings.web_address ? ' Links need the web address in Rules and rates.' : ''}</p>}
      </Sheet>}
      {note}
    </Page>
  );
};

export default defineFrontComponent({ universalIdentifier: IDS.call, name: 'call-screen', description: 'What the ad said, what the buyer wants, and how the call ended', component: CallScreen });
