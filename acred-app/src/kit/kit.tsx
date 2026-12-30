import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { RestApiClient } from 'twenty-client-sdk/rest';
import { AppPath, navigate, openCommandConfirmationModal, openSidePanelPage, SidePanelPages, useUserId } from 'twenty-sdk/front-component';
import './kit.css';

export type Tone = 'plain' | 'stop' | 'ok' | 'wait' | 'brand' | 'info';
type Edges<T> = { edges: { node: T }[] };
export const nodes = <T,>(c: Edges<T> | null | undefined): T[] => c?.edges.map((e) => e.node) ?? [];
export const gql = async <T,>(query: string, variables: Record<string, unknown> = {}): Promise<T> => {
  const r = (await new RestApiClient().post('/graphql', { query, variables })) as { data?: T; errors?: { message: string }[] };
  if (r.errors?.length || !r.data) throw new Error(r.errors?.[0]?.message ?? 'The CRM did not answer');
  return r.data;
};
const Up = (s: string) => s[0].toUpperCase() + s.slice(1);
export const update = (object: string, id: string, data: Record<string, unknown>) => gql(`mutation($id:UUID!,$data:${Up(object)}UpdateInput!){update${Up(object)}(id:$id,data:$data){id}}`, { id, data });
export const create = async (object: string, data: Record<string, unknown>) => { const k = `create${Up(object)}`; return (await gql<Record<string, { id: string }>>(`mutation($data:${Up(object)}CreateInput!){${k}(data:$data){id}}`, { data }))[k].id; };

/** Loads, keeps fresh, and says when it can't. */
export const useLoad = <T,>(load: () => Promise<T>, key: string, every = 30_000) => {
  const [data, setData] = useState<T | null>(null), [error, setError] = useState<string | null>(null);
  const go = useCallback(() => load().then((d) => { setData(d); setError(null); }, (e: Error) => setError(e.message)), [key]);
  useEffect(() => { setData(null); void go(); const t = setInterval(go, every); return () => clearInterval(t); }, [go, every]);
  return { data, error, reload: go };
};
/** Runs one change at a time; keeps what was typed when it fails. */
export const useAct = (reload: () => Promise<unknown>) => {
  const [busy, setBusy] = useState(false), [note, setNote] = useState<{ text: string; tone: Tone; undo?: () => Promise<unknown> } | null>(null);
  const act = async (fn: () => Promise<unknown>, done?: string, undo?: () => Promise<unknown>) => { setBusy(true); setNote(null); try { await fn(); await reload(); if (done) setNote({ text: done, tone: 'ok', undo }); return true; } catch (e) { setNote({ text: `Not saved: ${(e as Error).message}`, tone: 'stop' }); return false; } finally { setBusy(false); } };
  return { busy, act, note: note && <Toast tone={note.tone} onClose={() => setNote(null)} undo={note.undo && (() => void act(note.undo!, 'Undone'))}>{note.text}</Toast>, say: (text: string, tone: Tone = 'stop') => setNote({ text, tone }) };
};
export const useMe = () => { const userId = useUserId(); const [me, setMe] = useState<{ id: string; name: { firstName: string; lastName: string } } | null>(null); useEffect(() => { if (userId) gql<any>('query($u:UUID!){workspaceMembers(filter:{userId:{eq:$u}}){edges{node{id name{firstName lastName}}}}}', { u: userId }).then((d) => setMe(nodes<any>(d.workspaceMembers)[0] ?? null), () => {}); }, [userId]); return me; };

export const openPanel = (object: string, id: string) => void openSidePanelPage({ page: SidePanelPages.ViewRecord, recordId: id, objectNameSingular: object, resetNavigationStack: true });
export const openRecord = (object: string, id: string) => void navigate(AppPath.RecordShowPage, { objectNameSingular: object, objectRecordId: id });
/** A section's page of cards, found by its name; Twenty's own table if it has none */
const PAGE: Record<string, string> = { buyers: 'Buyers', buyerProjects: 'Pipeline', brokerageLines: 'Brokerage', monthlyTargets: 'Targets', systemChecks: 'Systems', settings: 'Rules and rates' };
export const openList = async (many: string) => {
  const list = () => navigate(AppPath.RecordIndexPage, { objectNamePlural: many });
  try { const r = (await new RestApiClient().post('/metadata', { query: '{getPageLayouts{id name type}}' })) as any, p = r.data?.getPageLayouts?.find((x: any) => x.type === 'STANDALONE_PAGE' && x.name === PAGE[many]); await (p ? navigate(AppPath.PageLayoutPage, { pageLayoutId: p.id }) : list()); } catch { await list(); }
};

export const rupees = (n: number | null | undefined) => { if (n == null) return 'Unknown'; const a = Math.abs(n), s = n < 0 ? '-' : ''; return a >= 1e7 ? `${s}₹${(a / 1e7).toFixed(2).replace(/\.?0+$/, '')} Cr` : a >= 1e5 ? `${s}₹${(a / 1e5).toFixed(2).replace(/\.?0+$/, '')} L` : `${s}₹${Math.round(a).toLocaleString('en-IN')}`; };
export const micros = (c: { amountMicros: number | string | null } | null | undefined) => (c?.amountMicros == null ? null : Number(c.amountMicros) / 1e6);
export const inr = (n: number | null) => ({ amountMicros: n == null ? null : Math.round(n * 1e6), currencyCode: 'INR' });
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const ago = (iso: string, now = new Date()) => { const m = Math.max(0, Math.round((now.getTime() - new Date(iso).getTime()) / 60_000)); return m < 60 ? `${m} min` : m < 2880 ? plural(Math.round(m / 60), 'hour') : plural(Math.round(m / 1440), 'day'); };
export const dayTime = (iso: string) => new Date(iso).toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
export const day = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
export const words = (s: string | null | undefined) => { if (!s) return 'Unknown'; const w = s.toLowerCase().replaceAll('_', ' '); return w[0].toUpperCase() + w.slice(1); };
/** Sample buyers are marked in words beside the name, not inside it */
export const bare = (n: string | null | undefined) => (n ?? '').replace(/^Sample:?\s*/i, '') || 'Name unknown';
const initials = (n: string) => n.replace(/^Sample:?\s*/i, '').split(/\s+/).slice(0, 2).map((x) => x[0] ?? '').join('').toUpperCase() || '?';

export const Page = ({ children, error, loading }: { children?: ReactNode; error?: string | null; loading?: boolean }) => (
  <div className="ak">{error && loading ? <p role="alert" className="ak-say" data-tone="stop">This can’t be shown: {error}</p> : loading ? <div className="ak-stack" role="status" aria-label="Loading"><div className="ak-skeleton" /><div className="ak-skeleton" /><div className="ak-skeleton" /></div> : <div className="ak-stack" data-page="">{children}</div>}</div>
);
export const Card = ({ title, aside, children }: { title?: ReactNode; aside?: ReactNode; children: ReactNode }) => <section className="ak-card">{title && <header><h2 className="ak-h">{title}</h2>{aside}</header>}{children}</section>;
export const Button = ({ kind, wide, children, ...p }: { kind?: 'main' | 'ink' | 'text'; wide?: boolean; children: ReactNode; onClick: () => void; disabled?: boolean; 'aria-label'?: string }) => <button type="button" className="ak-btn" data-kind={kind} data-wide={wide ? '' : undefined} {...p}>{children}</button>;
export const LinkButton = ({ href, kind, wide, off, label, onClick, children }: { href: string | null; kind?: 'main' | 'ink'; wide?: boolean; off?: string; label: string; onClick?: () => void; children: ReactNode }) => href ? <a className="ak-btn" data-kind={kind} data-wide={wide ? '' : undefined} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} onClick={onClick}>{children}</a> : <span className="ak-btn" role="link" aria-disabled="true" aria-label={`${label}. ${off ?? 'Not available'}`} title={off} data-wide={wide ? '' : undefined}>{children}</span>;
/** A pop-up in the middle of the window, over a dimmed page; from the bottom on a phone. Escape, Close and a click outside
 *  close it, Tab stays inside, and focus goes back to where it was. */
export const Sheet = ({ title, onClose, footer, wide, children }: { title: string; onClose: () => void; footer?: ReactNode; wide?: boolean; children: ReactNode }) => {
  const box = useRef<HTMLElement>(null), from = useRef<HTMLElement | null>(null);
  useEffect(() => { from.current = document.activeElement as HTMLElement | null; box.current?.focus(); return () => from.current?.focus?.(); }, []);
  const back = () => box.current?.focus();
  return (
    <div className="ak-over" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <span tabIndex={0} onFocus={back} />
      <section ref={box} tabIndex={-1} role="dialog" aria-modal="true" className="ak-pop" data-wide={wide ? '' : undefined} aria-label={title} onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}><header><h2 className="ak-h">{title}</h2><Button kind="text" onClick={onClose}>Close</Button></header>{children}{footer ? <footer>{footer}</footer> : <div style={{ height: 8 }} />}</section>
      <span tabIndex={0} onFocus={back} />
    </div>
  );
};
export const Toast = ({ tone, undo, onClose, children }: { tone: Tone; undo?: () => void; onClose: () => void; children: ReactNode }) => {
  useEffect(() => { if (tone === 'stop') return; const t = setTimeout(onClose, 8000); return () => clearTimeout(t); }, [children, tone]);
  return <div role={tone === 'stop' ? 'alert' : 'status'} className="ak-toast" data-tone={tone}><span>{children}</span>{undo && <Button kind="text" onClick={undo}>Undo</Button>}<Button kind="text" onClick={onClose} aria-label="Dismiss">Close</Button></div>;
};
/** Twenty's own confirm window, for what closes, junks or goes live */
export const confirm = async (title: string, subtitle: string, yes: string, danger = false) => (await openCommandConfirmationModal({ title, subtitle, confirmButtonText: yes, confirmButtonAccent: danger ? 'danger' : 'default' })) === 'confirm';
export const Tag = ({ tone = 'plain', children }: { tone?: Tone; children: ReactNode }) => <span className="ak-tag" data-tone={tone}>{children}</span>;
/** Initials on the mesh: the same person always gets the same turn of it */
export const Avatar = ({ name }: { name: string }) => { const turn = [...name].reduce((n, c) => n + c.charCodeAt(0), 0) % 360; return <span className="ak-avatar" aria-hidden="true" style={{ background: `conic-gradient(from ${turn}deg, #f6a56d, #f3a3be, #e6c5f2, #fbdcc6, #f6a56d)` }}>{initials(name)}</span>; };
const ICON = { call: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2', chat: 'M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12Z' };
/** A square action in a row: the icon alone on a phone, with its word where there is room */
export const IconLink = ({ href, icon, text, label, off, kind }: { href: string | null; icon: keyof typeof ICON; text: string; label: string; off?: string; kind?: 'ink' }) => {
  const body = <><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICON[icon]} /></svg><span>{text}</span></>;
  return href ? <a className="ak-ib" data-kind={kind} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label}>{body}</a> : <span className="ak-ib" role="link" aria-disabled="true" aria-label={`${label}. ${off ?? 'Not available'}`} title={off}>{body}</span>;
};
export const Strip = ({ items }: { items: { label: string; value: ReactNode; tone?: Tone }[] }) => <dl className="ak-strip">{items.map((i) => <div key={i.label}><dt>{i.label}</dt><dd data-tone={i.tone}>{i.value}</dd></div>)}</dl>;
export const Chips = <T extends string>({ label, value, options, onPick, scroll }: { label: string; value: T | null; options: { value: T; label: string }[]; onPick: (v: T) => void; scroll?: boolean }) => <div role="group" aria-label={label} className={`ak-chips${scroll ? ' ak-scroll' : ''}`}>{options.map((o) => <button key={o.value} type="button" className="ak-chip" aria-pressed={o.value === value} onClick={() => onPick(o.value)}>{o.label}</button>)}</div>;
export const Field = ({ label, children }: { label: string; children: ReactNode }) => <label className="ak-field"><span>{label}</span>{children}</label>;
export const Empty = ({ children }: { children: ReactNode }) => <p className="ak-white ak-quiet">{children}</p>;
/** Local time for a date-and-time box, and back */
export const toBox = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
export const fromBox = (s: string) => (s ? new Date(s).toISOString() : null);

/* ── Our own controls, in place of the browser's dropdown and date boxes ───────────────────────────────── */

type Option = { value: string; label: string };
const Tick = () => <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
const onPhone = () => typeof matchMedia === 'function' && matchMedia('(max-width: 768px)').matches;

/** A dropdown. On a desktop the list opens under the button (above it when there is no room); on a phone it is a
 *  sheet from the bottom with large rows. Arrows, Home, End, Enter, Escape and typing a name all work. */
export const Select = ({ label, value, options, onPick, kind = 'input', placeholder, disabled, invalid }: { label: string; value: string; options: Option[]; onPick: (v: string) => void; kind?: 'input' | 'pick'; placeholder?: string; disabled?: boolean; invalid?: boolean }) => {
  const [open, setOpen] = useState<false | 'menu' | 'sheet'>(false), [hi, setHi] = useState(0), [up, setUp] = useState(false);
  const root = useRef<HTMLDivElement>(null), list = useRef<HTMLDivElement>(null), typed = useRef({ s: '', at: 0 });
  const cur = options.find((o) => o.value === value);
  const show = () => {
    if (disabled || !options.length) return;
    const r = root.current?.getBoundingClientRect();
    setUp(!!r && window.innerHeight - r.bottom < 300 && r.top > window.innerHeight - r.bottom);
    setHi(Math.max(0, options.findIndex((o) => o.value === value))); setOpen(onPhone() ? 'sheet' : 'menu');
  };
  const shut = () => { setOpen(false); root.current?.querySelector('button')?.focus(); };
  const choose = (o: Option) => { shut(); if (o.value !== value) onPick(o.value); };
  useEffect(() => {
    if (open !== 'menu') return;
    const out = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', out); return () => document.removeEventListener('mousedown', out);
  }, [open]);
  useEffect(() => { if (open === 'menu') (list.current?.querySelector('[data-hi]') as HTMLElement | null)?.scrollIntoView?.({ block: 'nearest' }); }, [open, hi]);
  const key = (e: React.KeyboardEvent) => {
    if (open !== 'menu') { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(); } return; }
    const move = (i: number) => { e.preventDefault(); setHi(Math.max(0, Math.min(options.length - 1, i))); };
    if (e.key === 'ArrowDown') move(hi + 1); else if (e.key === 'ArrowUp') move(hi - 1); else if (e.key === 'Home') move(0); else if (e.key === 'End') move(options.length - 1);
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (options[hi]) choose(options[hi]); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); }
    else if (e.key === 'Tab') setOpen(false);
    else if (e.key.length === 1) {
      const now = Date.now(); typed.current = { s: (now - typed.current.at < 700 ? typed.current.s : '') + e.key.toLowerCase(), at: now };
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.s)); if (i >= 0) setHi(i);
    }
  };
  const rows = (big: boolean) => options.map((o, i) => (
    <button key={o.value} type="button" role="option" aria-selected={o.value === value} className="ak-opt" data-big={big ? '' : undefined} data-hi={!big && i === hi ? '' : undefined} tabIndex={big ? 0 : -1}
      onMouseEnter={big ? undefined : () => setHi(i)} onMouseDown={big ? undefined : (e) => e.preventDefault()} onClick={() => choose(o)}><span>{o.label}</span>{o.value === value && <Tick />}</button>));
  return (
    <div ref={root} className="ak-sel" data-kind={kind} onKeyDown={key}>
      <button type="button" className={kind === 'pick' ? 'ak-pick' : 'ak-input'} aria-haspopup="listbox" aria-expanded={!!open} aria-label={kind === 'pick' ? `${label}: ${cur?.label ?? placeholder ?? ''}` : undefined} aria-invalid={invalid || undefined} disabled={disabled} data-empty={cur ? undefined : ''} onClick={() => (open ? setOpen(false) : show())}>{cur?.label ?? placeholder ?? 'Choose'}</button>
      {open === 'menu' && <div ref={list} role="listbox" aria-label={label} className="ak-menu" data-up={up ? '' : undefined}>{rows(false)}</div>}
      {open === 'sheet' && <Sheet title={label} onClose={shut}><div role="listbox" aria-label={label} className="ak-optlist">{rows(true)}</div></Sheet>}
    </div>
  );
};

/** One column of a wheel: scroll, drag, click a row or use the arrow keys; the row in the middle is the choice. */
const Wheel = ({ label, items, index, onIndex, grow }: { label: string; items: string[]; index: number; onIndex: (i: number) => void; grow?: boolean }) => {
  const el = useRef<HTMLDivElement>(null), timer = useRef<ReturnType<typeof setTimeout> | null>(null), quiet = useRef(0);
  // Measured, not assumed: the page may be zoomed, so one row's height comes from the element itself
  const step = () => { const e = el.current; return e && items.length > 1 ? (e.scrollHeight - e.clientHeight) / (items.length - 1) : 0; };
  useEffect(() => {
    // Right after it appears the column has no size to measure yet, so the first placing is tried again for a moment
    let tries = 0, again: ReturnType<typeof setTimeout> | null = null;
    const place = () => {
      const e = el.current, s = step();
      if (!e || !s) { if (tries++ < 25) again = setTimeout(place, 60); return; }
      if (Math.round(e.scrollTop / s) !== index) { quiet.current = Date.now(); e.scrollTop = index * s; }
    };
    place(); return () => { if (again) clearTimeout(again); };
  }, [index, items.length]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const scrolled = () => {
    if (Date.now() - quiet.current < 150) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { const e = el.current, s = step(); if (!e || !s) return; const i = Math.max(0, Math.min(items.length - 1, Math.round(e.scrollTop / s))); if (i !== index) onIndex(i); }, 110);
  };
  const key = (e: React.KeyboardEvent) => {
    const to = e.key === 'ArrowDown' ? index + 1 : e.key === 'ArrowUp' ? index - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : e.key === 'PageDown' ? index + 5 : e.key === 'PageUp' ? index - 5 : null;
    if (to === null) return; e.preventDefault(); onIndex(Math.max(0, Math.min(items.length - 1, to)));
  };
  return <div ref={el} role="listbox" aria-label={label} tabIndex={0} className="ak-wheel" data-grow={grow ? '' : undefined} onScroll={scrolled} onKeyDown={key}>{items.map((s, i) => <div key={i} role="option" aria-selected={i === index} className="ak-wheel-row" onClick={() => onIndex(i)}>{s}</div>)}</div>;
};

const two = (n: number) => String(n).padStart(2, '0');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** A date, a month or a day and time, chosen by scrolling wheels. Takes and gives the same text the browser's own boxes
 *  did ("2027-01-06T10:00", "2027-01-06", "2027-01"). Nothing is set until a wheel is moved; "settle" waits that many
 *  milliseconds after the last move before giving the value, for fields that save as they change. */
export const When = ({ label, value, onChange, mode = 'datetime', clear, invalid, settle = 0 }: { label: string; value: string; onChange: (v: string) => void; mode?: 'datetime' | 'date' | 'month'; clear?: boolean; invalid?: boolean; settle?: number }) => {
  const [draft, setDraft] = useState<string | null>(null), wait = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => { setDraft(null); }, [value]);
  useEffect(() => () => { if (wait.current) clearTimeout(wait.current); }, []);
  const shown = draft ?? value, set = !!shown;
  const give = (v: string) => { if (!settle) return onChange(v); setDraft(v); if (wait.current) clearTimeout(wait.current); wait.current = setTimeout(() => onChange(v), settle); };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let wheels: ReactNode, says: string;
  if (mode === 'datetime') {
    const fallback = new Date(Math.ceil((Date.now() + 3.6e6) / 9e5) * 9e5);
    const d = set ? new Date(shown) : fallback, first = d < today ? new Date(d.getFullYear(), d.getMonth(), d.getDate()) : today;
    const days = Array.from({ length: 120 }, (_, i) => new Date(first.getFullYear(), first.getMonth(), first.getDate() + i));
    const di = Math.max(0, days.findIndex((x) => sameDay(x, d))), h = d.getHours(), mi = Math.min(11, Math.round(d.getMinutes() / 5));
    const put = (day: Date, hour: number, minute: number) => give(`${day.getFullYear()}-${two(day.getMonth() + 1)}-${two(day.getDate())}T${two(hour)}:${two(minute)}`);
    const name = (x: Date) => { const n = Math.round((x.getTime() - today.getTime()) / 864e5); return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : x.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); };
    says = set ? dayTime(shown) : 'Scroll to set a day and time';
    wheels = <>
      <Wheel grow label="Day" items={days.map(name)} index={di} onIndex={(i) => put(days[i], h, mi * 5)} />
      <Wheel label="Hour" items={Array.from({ length: 12 }, (_, i) => String(i + 1))} index={(h + 11) % 12} onIndex={(i) => put(days[di], ((i + 1) % 12) + (h >= 12 ? 12 : 0), mi * 5)} />
      <Wheel label="Minute" items={Array.from({ length: 12 }, (_, i) => two(i * 5))} index={mi} onIndex={(i) => put(days[di], h, i * 5)} />
      <Wheel label="Morning or afternoon" items={['am', 'pm']} index={h >= 12 ? 1 : 0} onIndex={(i) => put(days[di], (h % 12) + (i ? 12 : 0), mi * 5)} />
    </>;
  } else {
    const [y, m, dd] = set ? shown.split('-').map(Number) : [today.getFullYear(), today.getMonth() + 1, today.getDate()];
    const from = Math.min(y, today.getFullYear() - 80), years = Array.from({ length: Math.max(y, today.getFullYear() + 20) - from + 1 }, (_, i) => from + i);
    const last = (yy: number, mm: number) => new Date(yy, mm, 0).getDate();
    const put = (yy: number, mm: number, day: number) => give(mode === 'month' ? `${yy}-${two(mm)}` : `${yy}-${two(mm)}-${two(Math.min(day, last(yy, mm)))}`);
    const day = dd || 1;
    says = !set ? (mode === 'month' ? 'Scroll to set a month' : 'Scroll to set a date') : mode === 'month' ? `${MONTHS[m - 1]} ${y}` : new Date(y, m - 1, day).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
    wheels = <>
      {mode === 'date' && <Wheel label="Day" items={Array.from({ length: last(y, m) }, (_, i) => String(i + 1))} index={Math.min(day, last(y, m)) - 1} onIndex={(i) => put(y, m, i + 1)} />}
      <Wheel grow label="Month" items={MONTHS} index={m - 1} onIndex={(i) => put(y, i + 1, day)} />
      <Wheel label="Year" items={years.map(String)} index={years.indexOf(y)} onIndex={(i) => put(years[i], m, day)} />
    </>;
  }
  return (
    <div role="group" aria-label={label} className="ak-field ak-when" data-set={set ? '' : undefined} aria-invalid={invalid || undefined}>
      <span>{label}</span>
      <div className="ak-when-top"><strong aria-live="polite">{says}</strong>{clear && set && <button type="button" className="ak-btn" data-kind="text" onClick={() => { if (wait.current) clearTimeout(wait.current); setDraft(null); onChange(''); }}>Clear</button>}</div>
      <div className="ak-wheels">{wheels}</div>
    </div>
  );
};
