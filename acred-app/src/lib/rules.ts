// The brief's rules, with no screen and no network in them, so they can be tested and used anywhere (screens, intake, agents).
export type Outcome = { name: string; group: string; countsAsTry: boolean; nextInHours: number | null; needsReason: string | null; setsStatus: string | null; setsFlag: string | null; opens: string | null };
export type BuyerState = { status: string; tries: number | null; flags: string[] | null; firstCallAt: string | null; arrivedAt: string | null; nextCallAt: string | null; pinnedAt: string | null };
export type Settings = Record<string, string | null | undefined>;

export const num = (v: string | number | null | undefined) => { const n = typeof v === 'number' ? v : Number.parseFloat(String(v ?? '').replaceAll(',', '')); return Number.isFinite(n) ? n : null; };
const HOUR = 3_600_000, DAY = 86_400_000;
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const dayDiff = (iso: string, now: Date) => Math.round((startOfDay(new Date(iso)).getTime() - startOfDay(now).getTime()) / DAY);

// Indian mobile numbers: ten digits from 6 to 9. Anything else with a country code is kept as it is; the rest is invalid.
export const readPhone = (raw: string) => {
  const s = raw.trim(), d = s.replace(/\D/g, '');
  const local = d.length === 10 ? d : d.length === 11 && d.startsWith('0') ? d.slice(1) : d.length === 12 && d.startsWith('91') ? d.slice(2) : null;
  if (local) return { valid: /^[6-9]\d{9}$/.test(local) && !/^(\d)\1{9}$/.test(local), callingCode: '+91', countryCode: 'IN', number: local };
  const abroad = s.startsWith('+') && !d.startsWith('91') && d.length >= 8 && d.length <= 15;
  return { valid: abroad, callingCode: '', countryCode: '', number: abroad ? `+${d}` : d };
};
export const waLink = (callingCode: string, number: string, text: string) => `https://wa.me/${(callingCode + number).replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
export const fill = (body: string, values: Record<string, string | null | undefined>) => {
  const missing = new Set<string>();
  const text = body.replace(/\{(\w+)\}/g, (all, k: string) => { const v = values[k]; if (v) return v; missing.add(k); return all; });
  return { text, missing: [...missing] };
};

// The next call an outcome suggests. The caller always confirms it. Day-long waits land in the morning.
export const suggestNext = (o: Outcome, now: Date, morning = 10) => {
  if (o.nextInHours == null) return null;
  if (o.nextInHours < 12) return new Date(now.getTime() + o.nextInHours * HOUR);
  const d = startOfDay(new Date(now.getTime() + o.nextInHours * HOUR)); d.setHours(morning); return d;
};

export type Problem = { error: string };
/** What one tap after a call does. `last` is the outcome of the call before this one. */
export const afterCall = (b: BuyerState, o: Outcome, input: { nextAt: string | null; reasonId: string | null; lastOutcome: string | null; maxTries: number | null; now: Date }) => {
  const { now } = input, closes = o.setsStatus === 'CLOSED';
  if (!closes && !input.nextAt) return { error: 'Pick the next date. No open buyer is saved without one.' } as Problem;
  if (!closes && new Date(input.nextAt!).getTime() <= now.getTime()) return { error: 'The next date has to be ahead of now.' } as Problem;
  if (o.needsReason && !input.reasonId) return { error: 'Pick a reason first.' } as Problem;
  const flags = new Set(b.flags ?? []), tries = o.group === 'NOT_REACHED' ? (b.tries ?? 0) + (o.countsAsTry ? 1 : 0) : 0;
  // Switched off flags the number only when it happens twice in a row; the other flags are set at once
  if (o.setsFlag === 'MAYBE_INACTIVE') { if (input.lastOutcome === o.name) flags.add('MAYBE_INACTIVE'); } else if (o.setsFlag) flags.add(o.setsFlag);
  if (o.group !== 'NOT_REACHED') flags.delete('MAYBE_INACTIVE');
  // Out of tries means a dated nurture, never lost
  const spent = o.group === 'NOT_REACHED' && input.maxTries != null && tries >= input.maxTries;
  const whatsAppOnly = flags.has('INVALID_NUMBER') || flags.has('MAYBE_INACTIVE');
  const status = spent ? 'NURTURE' : o.setsStatus ?? (o.group === 'NOT_REACHED' ? 'TRYING' : 'TALKING');
  return { buyer: { status, tries, flags: [...flags], firstCallAt: b.firstCallAt ?? now.toISOString(), nextCallAt: closes ? null : input.nextAt, pinnedAt: null, nextStep: closes ? 'Closed' : whatsAppOnly ? 'WhatsApp only' : o.opens === 'VISIT' ? 'Site visit' : 'Call', ...(input.reasonId && { reasonId: input.reasonId }) }, outOfTries: spent };
};

/** Fit and intent decide the route (brief, 6.5). Unknown stays unknown. */
export const route = (fit: string, intent: string) => fit === 'UNKNOWN' || intent === 'UNKNOWN' ? null : fit === 'HIGH' ? (intent === 'HIGH' ? 'Book a visit now' : 'Nurture with a date') : intent === 'HIGH' ? 'Show other projects first' : 'Close with a reason';

/** Junk needs a reason and evidence: a connected call, or three no-answers at different times of day. */
export const canJunk = (reasonId: string | null, calls: { group: string; calledAt: string }[]) => {
  if (!reasonId) return false;
  if (calls.some((c) => c.group !== 'NOT_REACHED')) return true;
  return new Set(calls.map((c) => { const d = new Date(c.calledAt); return `${d.toDateString()}-${Math.floor(d.getHours() / 4)}`; })).size >= 3;
};

export type TodayKind = 'pinned' | 'first' | 'overdue' | 'today' | 'none';
/** Why a buyer is on Today, and how urgent. Null: not today. An uncalled lead turns red only once Admin has set the time. */
export const urgency = (b: BuyerState, now: Date, redAfterMinutes: number | null) => {
  if (b.status === 'CLOSED' || b.status === 'JUNK') return null;
  if (b.pinnedAt) return { kind: 'pinned' as TodayKind, rank: 0, late: false };
  if (!b.firstCallAt && b.status === 'NEW' && !(b.flags ?? []).includes('INVALID_NUMBER')) {
    const m = b.arrivedAt ? (now.getTime() - new Date(b.arrivedAt).getTime()) / 60_000 : 0; return { kind: 'first' as TodayKind, rank: 1, late: redAfterMinutes != null && m > redAfterMinutes };
  }
  if (!b.nextCallAt) return { kind: 'none' as TodayKind, rank: 2, late: true };
  if (new Date(b.nextCallAt).getTime() < now.getTime()) return { kind: 'overdue' as TodayKind, rank: 3, late: true };
  return dayDiff(b.nextCallAt, now) === 0 ? { kind: 'today' as TodayKind, rank: 4, late: false } : null;
};

// Money view: from an all-in budget back to the base price that fits. No rate is assumed: a missing one is named.
export const RATES = ['gst_percent', 'stamp_duty_percent', 'registration_percent'] as const;
export const moneyView = (budget: number, s: Settings) => {
  const missing = RATES.filter((k) => num(s[k]) == null); if (missing.length) return { missing } as { missing: string[] };
  const [gst, stamp, reg] = RATES.map((k) => num(s[k])!), fixed = num(s.other_charges_rupees) ?? 0;
  const base = Math.max(0, (budget - fixed) / (1 + (gst + stamp + reg) / 100));
  return { base, gst: (base * gst) / 100, stamp: (base * stamp) / 100, registration: (base * reg) / 100, other: fixed, total: base * (1 + (gst + stamp + reg) / 100) + fixed };
};
export const emi = (principal: number, yearlyPercent: number, years: number) => { const r = yearlyPercent / 1200, n = years * 12; return n <= 0 ? 0 : r === 0 ? principal / n : (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1); };
export const preEmi = (drawn: number, yearlyPercent: number) => (drawn * yearlyPercent) / 1200;
/** One investor scenario. Growth and rent are what the person typed; before tax. */
export const scenario = (i: { price: number; paid: number; growth: number; monthlyRent: number; years: number }) => { const exit = i.price * (1 + i.growth / 100) ** i.years, rent = i.monthlyRent * 12 * i.years; return { exit, rent, gain: exit - i.price + rent, yieldPercent: i.price ? (i.monthlyRent * 1200) / i.price : 0, onPaid: i.paid ? ((exit - i.price + rent) / i.paid) * 100 : null }; };

/** What a lead's arrival does (brief, 6.2). `recent` are this number's earlier arrivals. */
export const arrive = (lead: { phone: string; arrivedAt: string; projectId: string | null }, known: { id: string } | null, recent: { arrivedAt: string; projectId: string | null }[], s: Settings) => {
  const phone = readPhone(lead.phone), at = new Date(lead.arrivedAt).getTime(), flags: string[] = [];
  const forms = num(s.spam_forms), hours = num(s.spam_hours), projects = num(s.spam_projects);
  if (!phone.valid) flags.push('INVALID_NUMBER');
  if (known) flags.push('REPEAT');
  if (forms != null && hours != null && recent.filter((r) => at - new Date(r.arrivedAt).getTime() <= hours * HOUR).length + 1 >= forms) flags.push('POSSIBLE_SPAM');
  if (projects != null && new Set([...recent.map((r) => r.projectId), lead.projectId].filter(Boolean)).size >= projects) flags.push('POSSIBLE_BROKER');
  const result = !phone.valid ? 'INVALID' : flags.some((f) => f.startsWith('POSSIBLE')) ? 'REVIEW' : known ? 'REPEAT' : 'NEW';
  return { phone, flags, result, merge: known?.id ?? null, pin: Boolean(known) && phone.valid, message: !phone.valid ? null : known ? 'DETAILS' : 'FIRST_CONTACT' };
};
/** Event time must be later than the lead's creation. */
export const eventTime = (leadAt: string, now: Date) => new Date(Math.max(now.getTime(), new Date(leadAt).getTime() + 1000)).toISOString();
