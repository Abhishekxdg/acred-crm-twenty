import { useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { openSidePanelPage, SidePanelPages } from 'twenty-sdk/front-component';
import { ago, Avatar, bare, Button, Card, Chips, day, dayTime, Empty, gql, IconLink, micros, nodes, openList, openPanel, Page, plural, rupees, Strip, Tag, useLoad, type Tone, Select } from 'src/kit/kit';
import { IDS } from 'src/ids';
import { dayDiff, num, urgency, waLink } from 'src/lib/rules';

// Admin Home (brief, section 5): what to do now first, then the state of the business, in the approved order
type Buyer = { id: string; name: string; status: string; score: string; tries: number; flags: string[] | null; firstCallAt: string | null; arrivedAt: string | null; nextCallAt: string | null; nextStep: string | null; pinnedAt: string | null; ownerId: string | null; phone: { primaryPhoneNumber: string; primaryPhoneCallingCode: string } | null; source: { id: string; name: string } | null; buyerProjects: { edges: { node: { stage: string; registrationStatus: string; registrationValidTill: string | null; project: { id: string; name: string } | null } }[] } };
const STAGES = ['LEAD', 'INTERESTED', 'MEETING', 'DECISION', 'BOOKED'] as const;
const STAGE_NAME: Record<string, string> = { LEAD: 'Lead', INTERESTED: 'Interested', MEETING: 'Meeting', DECISION: 'Decision', BOOKED: 'Booked' };

const load = async () => {
  const now = new Date(), first = new Date(now.getFullYear(), now.getMonth(), 1), last = new Date(now.getFullYear(), now.getMonth() + 1, 0), iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const d = await gql<any>(`query($from:Date!,$to:Date!,$dayFrom:DateTime!,$dayTo:DateTime!){
    buyers(first:200,orderBy:[{arrivedAt:DescNullsLast}]){totalCount edges{node{id name status score tries flags firstCallAt arrivedAt nextCallAt nextStep pinnedAt ownerId phone{primaryPhoneNumber primaryPhoneCallingCode} source{id name} buyerProjects{edges{node{stage registrationStatus registrationValidTill project{id name}}}}}}}
    meetings(first:50,filter:{and:[{status:{eq:BOOKED}},{startsAt:{gte:$dayFrom}},{startsAt:{lte:$dayTo}}]},orderBy:[{startsAt:AscNullsLast}]){edges{node{id name kind startsAt place buyer{id name} project{id name}}}}
    brokerageLines(first:200){edges{node{id name status dueOn receivedOn expected{amountMicros} received{amountMicros} developer{name}}}}
    bookings(first:100,filter:{and:[{status:{eq:CONFIRMED}},{bookedOn:{gte:$from}},{bookedOn:{lte:$to}}]}){totalCount}
    monthlyTargets(filter:{and:[{month:{gte:$from}},{month:{lte:$to}}]}){edges{node{bookings brokerage{amountMicros}}}}
    systemChecks(first:20,orderBy:[{name:AscNullsLast}]){edges{node{id name status detail}}}
    leadSources(first:30){edges{node{id name isOn feedbackStatus}}}
    projects(first:60){edges{node{id name}}}
    settings(first:200){edges{node{key value}}}
    workspaceMembers{edges{node{id name{firstName lastName}}}}
  }`, { from: iso(first), to: iso(last), dayFrom: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString(), dayTo: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59).toISOString() });
  return { buyers: nodes<Buyer>(d.buyers), total: d.buyers.totalCount as number, meetings: nodes<any>(d.meetings), lines: nodes<any>(d.brokerageLines), booked: d.bookings.totalCount as number, targets: nodes<any>(d.monthlyTargets), systems: nodes<any>(d.systemChecks), sources: nodes<any>(d.leadSources), projects: nodes<any>(d.projects), team: nodes<any>(d.workspaceMembers), settings: Object.fromEntries(nodes<any>(d.settings).map((s) => [s.key, s.value])) as Record<string, string> };
};

const why = (b: Buyer, kind: string, late: boolean, now: Date): { text: string; tone: Tone } => {
  if (kind === 'pinned') return { text: (b.flags ?? []).includes('REPEAT') ? 'Enquired again' : 'Just active', tone: 'brand' };
  if (kind === 'first') return { text: `First call · ${b.arrivedAt ? ago(b.arrivedAt, now) : 'new'}`, tone: late ? 'stop' : 'brand' };
  if (kind === 'none') return { text: 'No next date', tone: 'stop' };
  if (kind === 'overdue') { const n = -dayDiff(b.nextCallAt!, now); return { text: n === 0 ? 'Overdue today' : `${plural(n, 'day')} late`, tone: 'stop' }; }
  return { text: new Date(b.nextCallAt!).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }), tone: 'plain' };
};
type Show = 'all' | 'first' | 'late' | 'due';
type Period = 'all' | '1' | '7' | '30';

const Today = () => {
  const { data, error } = useLoad(load, 'today');
  const [show, setShow] = useState<Show>('all'), [period, setPeriod] = useState<Period>('all'), [project, setProject] = useState('all'), [source, setSource] = useState('all'), [more, setMore] = useState(false);
  if (!data) return <Page error={error} loading />;
  const now = new Date(), red = num(data.settings.lead_red_minutes);
  const mine = (b: Buyer) => (project === 'all' || nodes(b.buyerProjects).some((p) => p.project?.id === project)) && (source === 'all' || b.source?.id === source);
  const inPeriod = (b: Buyer) => period === 'all' || (b.arrivedAt != null && -dayDiff(b.arrivedAt, now) < Number(period));
  // The list to act on never hides behind the period: only the counts below follow it
  const act = data.buyers.filter(mine).map((b) => ({ b, u: urgency(b, now, red) })).filter((x) => x.u).map((x) => ({ b: x.b, u: x.u! })).sort((a, b) => a.u.rank - b.u.rank || (new Date(a.b.nextCallAt ?? a.b.arrivedAt ?? 0).getTime() - new Date(b.b.nextCallAt ?? b.b.arrivedAt ?? 0).getTime()));
  const is = { first: act.filter((x) => x.u.kind === 'first'), late: act.filter((x) => x.u.kind === 'overdue' || x.u.kind === 'none'), due: act.filter((x) => x.u.kind === 'today' || x.u.kind === 'pinned') };
  const list = show === 'all' ? act : is[show], shown = more ? list : list.slice(0, 6);
  const ending = data.buyers.filter(mine).flatMap((b) => nodes(b.buyerProjects).filter((p) => p.registrationStatus === 'VALID' && p.registrationValidTill && dayDiff(p.registrationValidTill, now) <= (num(data.settings.registration_warn_days) ?? 7)).map((p) => ({ b, p })));
  const meetings = data.meetings.filter((m) => project === 'all' || m.project?.id === project);
  const month = (iso: string | null) => iso != null && new Date(iso).getMonth() === now.getMonth() && new Date(iso).getFullYear() === now.getFullYear();
  const sum = (ls: any[], k: string) => ls.reduce((n, l) => n + (micros(l[k]) ?? 0), 0);
  const expected = sum(data.lines.filter((l) => l.status === 'EXPECTED' && month(l.dueOn)), 'expected'), invoiced = sum(data.lines.filter((l) => ['INVOICED', 'OVERDUE', 'SHORT_PAID'].includes(l.status)), 'expected') - sum(data.lines.filter((l) => l.status === 'SHORT_PAID'), 'received'), received = sum(data.lines.filter((l) => month(l.receivedOn)), 'received');
  const target = data.targets.length ? { bookings: data.targets.reduce((n, t) => n + (t.bookings ?? 0), 0), brokerage: sum(data.targets, 'brokerage') } : null, daysLeft = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - now.getDate();
  const people = data.buyers.filter(mine).filter(inPeriod), pairs = people.flatMap((b) => nodes(b.buyerProjects).filter((p) => project === 'all' || p.project?.id === project));
  const reached = STAGES.map((_, i) => pairs.filter((p) => STAGES.indexOf(p.stage as any) >= i).length);
  const by = (f: (b: Buyer) => string[]) => { const m = new Map<string, number>(); people.forEach((b) => f(b).forEach((k) => m.set(k, (m.get(k) ?? 0) + 1))); return [...m].sort((a, b) => b[1] - a[1]).slice(0, 4); };
  const off = data.systems.filter((s) => s.status !== 'WORKING').length;

  return (
    <Page>
      <header className="ak-hero">
        <div style={{ minWidth: 0 }}>
          <h1 className="ak-big">{act.length ? `${plural(act.length, 'buyer')} to call` : 'Nobody to call'}</h1>
          <p className="ak-quiet">{act.length ? [is.late.length ? `${is.late.length} overdue` : null, is.first.length ? `${plural(is.first.length, 'first call')}` : null, is.due.length ? `${is.due.length} due today` : null].filter(Boolean).join(', ') : 'New leads and follow-ups that fall due appear here by themselves.'}</p>
        </div>
        <Button onClick={() => void openSidePanelPage({ page: SidePanelPages.AskAI, pageTitle: 'Morning brief', preprompt: { mode: 'PREFILL', text: 'Give me my morning brief: which buyers need a call first and why, which meetings are today, and what is overdue. Use only what is in the CRM and say when something is missing.' } })}>Morning brief</Button>
      </header>

      <div className="ak-cols" data-main="">
        <div className="ak-stack">
          <div className="ak-tools">
            <div className="ak-seg"><Chips<Show> label="Show" value={show} onPick={(v) => { setShow(v); setMore(false); }} options={[{ value: 'all', label: `All ${act.length}` }, { value: 'first', label: `First call ${is.first.length}` }, { value: 'late', label: `Overdue ${is.late.length}` }, { value: 'due', label: `Due today ${is.due.length}` }]} scroll /></div>
            <div className="ak-picks">
              <Select kind="pick" label="Project" value={project} onPick={setProject} options={[{ value: 'all', label: 'All projects' }, ...data.projects.map((p: any) => ({ value: p.id, label: bare(p.name) }))]} />
              <Select kind="pick" label="Source" value={source} onPick={setSource} options={[{ value: 'all', label: 'All sources' }, ...data.sources.map((s: any) => ({ value: s.id, label: s.name }))]} />
            </div>
          </div>
          {shown.length ? <div className="ak-group">{shown.map(({ b, u }) => {
            const w = why(b, u.kind, u.late, now), code = b.phone?.primaryPhoneCallingCode ?? '', n = b.phone?.primaryPhoneNumber ?? '', flags = b.flags ?? [], ps = nodes(b.buyerProjects).map((p) => p.project && bare(p.project.name)).filter(Boolean), stopped = flags.includes('STOPPED');
            const canCall = Boolean(n) && !flags.includes('INVALID_NUMBER'), canChat = Boolean(n) && !stopped && !flags.includes('NOT_ON_WHATSAPP');
            return (
              <div key={b.id} className="ak-line">
                <button type="button" className="ak-line-open" onClick={() => openPanel('buyer', b.id)}>
                  <Avatar name={b.name} />
                  <span style={{ minWidth: 0 }}>
                    <span className="ak-cut ak-strong ak-name">{bare(b.name)}</span>
                    <span className="ak-cut ak-quiet"><span className="ak-why" data-tone={w.tone}>{w.text}</span>{[b.name.startsWith('Sample') ? 'Sample' : null, ps[0] ?? 'No project yet', b.source?.name, b.tries ? plural(b.tries, 'try', 'tries') : null, b.nextStep && b.nextStep !== 'Call' ? b.nextStep : null].filter(Boolean).map((x) => ` · ${x}`).join('')}</span>
                  </span>
                </button>
                <IconLink label={`Call ${bare(b.name)}`} text="Call" kind={u.kind === 'first' ? 'ink' : undefined} href={canCall ? `tel:${code}${n}` : null} off={n ? 'This number is invalid' : 'No number'} icon="call" />
                <IconLink label={`WhatsApp ${bare(b.name)}`} text="WhatsApp" href={canChat ? waLink(code, n, '') : null} off={stopped ? 'This buyer asked not to be messaged' : 'Not on WhatsApp'} icon="chat" />
              </div>);
          })}</div> : <Empty>{show === 'all' ? 'Nobody is waiting. New leads and follow-ups that fall due appear here by themselves.' : show === 'late' ? 'Nothing is overdue. The day can close.' : 'None right now.'}</Empty>}
          {list.length > 6 && <div><Button kind="text" onClick={() => setMore(!more)}>{more ? 'Show fewer' : `Show all ${list.length}`}</Button></div>}
          {(meetings.length > 0 || ending.length > 0) && <div className="ak-stack" data-tight=""><h3 className="ak-hs">Also today</h3><div className="ak-group">
            {meetings.map((m) => <div key={m.id} className="ak-line"><button type="button" className="ak-line-open" data-plain="" onClick={() => openPanel('meeting', m.id)}><span style={{ minWidth: 0 }}><span className="ak-cut ak-strong ak-name">{m.kind === 'SITE_VISIT' ? 'Site visit' : 'Face to face'} with {m.buyer ? bare(m.buyer.name) : 'a buyer'}</span><span className="ak-cut ak-quiet">{[dayTime(m.startsAt), m.project && bare(m.project.name), m.place].filter(Boolean).join(' · ')}</span></span></button></div>)}
            {ending.map(({ b, p }) => <div key={b.id + p.project?.id} className="ak-line"><button type="button" className="ak-line-open" data-plain="" onClick={() => openPanel('buyer', b.id)}><span style={{ minWidth: 0 }}><span className="ak-cut ak-strong ak-name">{bare(b.name)}’s registration {dayDiff(p.registrationValidTill!, now) < 0 ? 'has ended' : 'is ending'}</span><span className="ak-cut ak-quiet">{bare(p.project?.name)} · {day(p.registrationValidTill!)}</span></span></button></div>)}
          </div></div>}
        </div>
        <div className="ak-stack">
          <Card title="Brokerage this month" aside={<Button kind="text" onClick={() => void openList('brokerageLines')}>Open brokerage</Button>}>
            <p><span className="ak-title">{rupees(received)}</span> <span className="ak-quiet">received</span></p>
            <Strip items={[{ label: 'Expected', value: rupees(expected) }, { label: 'Invoiced, awaited', value: rupees(invoiced) }]} />
          </Card>
          <Card title="Targets" aside={<span className="ak-quiet">{plural(daysLeft, 'day')} left</span>}>
            {target ? <div className="ak-white ak-stack">{[{ l: 'Bookings', now: data.booked, of: target.bookings, f: String }, { l: 'Brokerage', now: received, of: target.brokerage, f: rupees as (n: number) => string }].map((t) => <div key={t.l} className="ak-stack" data-tight=""><div className="ak-row" data-between=""><span>{t.l}</span><span className="ak-num ak-strong">{t.f(t.now)} <span className="ak-quiet">of {t.f(t.of)}</span></span></div><div className="ak-meter"><span style={{ width: `${t.of ? Math.min(100, (t.now / t.of) * 100) : 0}%` }} /></div></div>)}</div>
              : <><Empty>No target is set for {now.toLocaleDateString('en-IN', { month: 'long' })}.</Empty><div><Button onClick={() => void openList('monthlyTargets')}>Set targets</Button></div></>}
          </Card>
        </div>
      </div>

      <div className="ak-tools" data-rule="">
        <h2 className="ak-h">The business</h2>
        <div className="ak-seg"><Chips label="Period" value={period} onPick={setPeriod} options={[{ value: 'all', label: 'All time' }, { value: '1', label: 'Today' }, { value: '7', label: '7 days' }, { value: '30', label: '30 days' }]} scroll /></div>
      </div>

      <div className="ak-cols" data-even="">
        <Card title="Funnel" aside={<Button kind="text" onClick={() => void openList('buyerProjects')}>Open pipeline</Button>}>
          <div className="ak-white ak-stack">{STAGES.map((s, i) => <div key={s} style={{ display: 'grid', gridTemplateColumns: '80px minmax(0,1fr) 88px', gap: 12, alignItems: 'center' }}>
            <span>{STAGE_NAME[s]}</span><div className="ak-meter"><span style={{ width: `${reached[0] ? (reached[i] / reached[0]) * 100 : 0}%` }} /></div>
            <span className="ak-num" style={{ textAlign: 'right' }}><span className="ak-strong">{pairs.filter((p) => p.stage === s).length}</span>{i > 0 && <span className="ak-quiet"> · {reached[i - 1] ? `${Math.round((reached[i] / reached[i - 1]) * 100)}%` : 'none'}</span>}</span></div>)}</div>
          <p className="ak-quiet">Number at each stage, then the share that reached it from the one before. Based on {plural(pairs.length, 'buyer and project', 'buyers and projects')}.</p>
        </Card>
        <Card title="Buyers" aside={<Button kind="text" onClick={() => void openList('buyers')}>All buyers</Button>}>
          <Strip items={[{ label: 'New today', value: data.buyers.filter(mine).filter((b) => b.arrivedAt && dayDiff(b.arrivedAt, now) === 0).length }, { label: 'Last 7 days', value: data.buyers.filter(mine).filter((b) => b.arrivedAt && -dayDiff(b.arrivedAt, now) < 7).length }, { label: 'Hot', value: people.filter((b) => b.score === 'HOT').length }]} />
          <div className="ak-two">{[{ t: 'By source', r: by((b) => [b.source?.name ?? 'Unknown']) }, { t: 'By project', r: by((b) => { const n = nodes(b.buyerProjects).map((p) => (p.project ? bare(p.project.name) : 'Unknown')); return n.length ? n : ['No project yet']; }) }].map((g) => <div key={g.t} className="ak-white ak-stack" data-tight=""><h3 className="ak-label">{g.t}</h3>{g.r.length ? g.r.map(([k, n]) => <div key={k} className="ak-row" data-between=""><span className="ak-cut">{k}</span><span className="ak-num ak-strong">{n}</span></div>) : <span className="ak-quiet">None yet</span>}</div>)}</div>
        </Card>
      </div>

      {data.team.length > 1 && <Card title="Team"><div className="ak-list">{data.team.map((m) => { const own = act.filter((x) => x.b.ownerId === m.id); return <div key={m.id} className="ak-item"><div className="ak-row" data-between=""><span className="ak-row"><Avatar name={`${m.name.firstName} ${m.name.lastName}`} /><span className="ak-strong">{m.name.firstName} {m.name.lastName}</span></span><span className="ak-quiet">{own.length} to act on · {own.filter((x) => x.u.late).length} late</span></div></div>; })}</div></Card>}

      <Card title="Systems" aside={<Button kind="text" onClick={() => void openList('systemChecks')}>Open systems</Button>}>
        <div className="ak-chips">{data.systems.map((s) => <Tag key={s.id} tone={s.status === 'WORKING' ? 'ok' : s.status === 'FAILING' ? 'stop' : 'plain'}>{s.name}: {s.status === 'WORKING' ? 'working' : s.status === 'FAILING' ? 'failing' : 'not connected'}</Tag>)}{data.sources.filter((s) => s.isOn).map((s) => <Tag key={s.id} tone={s.feedbackStatus === 'WORKING' ? 'ok' : s.feedbackStatus === 'BLOCKED' ? 'stop' : 'plain'}>{s.name}: {s.feedbackStatus === 'WORKING' ? 'feedback working' : s.feedbackStatus === 'BLOCKED' ? 'feedback blocked' : 'feedback not connected'}</Tag>)}</div>
        <p className="ak-quiet">{off ? `${off} of ${data.systems.length} still to connect.` : 'Everything is working.'}</p>
      </Card>
      {data.total > data.buyers.length && <p className="ak-quiet">Showing the newest {data.buyers.length} of {data.total} buyers.</p>}
    </Page>
  );
};

export default defineFrontComponent({ universalIdentifier: IDS.today, name: 'today', description: 'What to do now, then the state of the business', component: Today });
