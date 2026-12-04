// Homestar HQ DEMO - example data only. Every customer, job, number, message and card below is made up.
// Dates are built relative to today (Pacific time) so the board, schedule and calendars always look current.
// The data regenerates each day (and with "Reset demo data").
export const PEOPLE_IDS = { owner: '11111111-1111-4111-8111-111111111111', office: '22222222-2222-4222-8222-222222222222' };
const OWN = PEOPLE_IDS.owner, OFF = PEOPLE_IDS.office;

// ---------- date helpers (Pacific) ----------
const PT = 'America/Vancouver';
const ymd = (t) => new Intl.DateTimeFormat('en-CA', { timeZone: PT, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(t));
const TODAY = ymd(Date.now());
const ptOffset = (dayStr) => { const d = new Date(dayStr + 'T12:00:00Z'); const h = +new Intl.DateTimeFormat('en-GB', { timeZone: PT, hour: '2-digit', hour12: false }).format(d); return 12 - h; }; // hours behind UTC (7 or 8)
const day = (n) => { const [y, m, d] = TODAY.split('-').map(Number); const t = new Date(Date.UTC(y, m - 1, d + n, 12)); return t.toISOString().slice(0, 10); };
const at = (n, hhmm = '09:00') => { const ds = day(n); const off = ptOffset(ds); const [h, mi] = hhmm.split(':').map(Number); return new Date(Date.UTC(+ds.slice(0, 4), +ds.slice(5, 7) - 1, +ds.slice(8, 10), h + off, mi)).toISOString(); };
const ago = (hours) => new Date(Date.now() - hours * 36e5).toISOString();
const dow = (n) => new Date(day(n) + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });
const mdy = (n) => new Date(day(n) + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
// next weekday n days ahead (skip Sat/Sun)
const wd = (k) => { let n = 0, c = 0; while (c < k) { n++; const w = new Date(day(n) + 'T12:00:00Z').getUTCDay(); if (w > 0 && w < 6) c++; } return n; };

// ---------- deterministic random ----------
let _s = 20261204;
const rnd = () => { _s = (_s * 1664525 + 1013904223) % 4294967296; return _s / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const hex = (n) => Array.from({ length: n }, () => '0123456789abcdef'[Math.floor(rnd() * 16)]).join('');
const uid = () => `${hex(8)}-${hex(4)}-4${hex(3)}-a${hex(3)}-${hex(12)}`;

// ---------- made-up people & places ----------
const FIRST = ['Ava', 'Liam', 'Noah', 'Emma', 'Olivia', 'Mason', 'Grace', 'Owen', 'Chloe', 'Ethan', 'Hannah', 'Lucas', 'Maya', 'Isaac', 'Nora', 'Caleb', 'Ruby', 'Wyatt', 'Leah', 'Henry', 'Sadie', 'Jack', 'Ivy', 'Levi', 'Clara', 'Miles', 'Stella', 'Felix', 'Hazel', 'Theo', 'June', 'Gavin', 'Paige', 'Rhys', 'Tessa', 'Brooke', 'Dean', 'Fiona', 'Grant', 'Holly', 'Ian', 'Jade', 'Kurt', 'Lena', 'Mark', 'Nina', 'Oscar', 'Pam', 'Quinn', 'Rosa'];
const LAST = ['Ashford', 'Bellamy', 'Carrow', 'Dunmore', 'Ellery', 'Fairbank', 'Galloway', 'Hartwell', 'Ingram', 'Jessop', 'Kincaid', 'Lockhart', 'Marlowe', 'Northcott', 'Oakley', 'Pemberton', 'Quarry', 'Radcliffe', 'Sterling', 'Thorne', 'Underhill', 'Vance', 'Whitlock', 'Yardley', 'Ainsley', 'Brennan', 'Calloway', 'Davenport', 'Easton', 'Fenwick', 'Garrow', 'Holloway', 'Iverson', 'Jardine', 'Kestrel', 'Lindqvist', 'Merriweather', 'Norwood', 'Ormsby', 'Pryce', 'Rowntree', 'Selby', 'Tamsin', 'Upton', 'Varga', 'Wexley', 'Ashby', 'Blackwood', 'Cromwell', 'Driscoll'];
const TOWNS = ['Courtenay', 'Comox', 'Cumberland', 'Royston', 'Union Bay', 'Merville', 'Black Creek', 'Campbell River', 'Qualicum Beach', 'Parksville', 'Nanoose Bay', 'Fanny Bay'];
const STREETS = ['Maple Ridge Dr', 'Harbourview Rd', 'Cedar Hollow Ln', 'Sandpiper Way', 'Glacier View Cres', 'Alderwood Pl', 'Foxglove St', 'Kingfisher Ave', 'Tidewater Rd', 'Hemlock Ct', 'Driftwood Lane', 'Salal Pl', 'Ridgeback Rd', 'Arbutus Way', 'Heron Bay Dr', 'Larkspur Ave', 'Quarry Lane', 'Seabreeze Ave', 'Bramble Way', 'Juniper Cres'];
const phone = () => `(250) 555-0${String(Math.floor(rnd() * 900) + 100)}`;
const addr = (town) => `${Math.floor(rnd() * 4800) + 100} ${pick(STREETS)}, ${town || pick(TOWNS)}, BC`;
let used = new Set();
const person = () => { let n; do { n = pick(FIRST) + ' ' + pick(LAST); } while (used.has(n)); used.add(n); return n; };
const email = (n) => n.toLowerCase().replace(/[^a-z ]/g, '').replace(' ', '.') + '@example.com';
const cusId = () => 'cus_' + hex(32);
const jobNo = (() => { let j = 3100; return () => ++j; })();
const estNo = (() => { let e = 1400; return () => ++e; })();

// ---------- customers (Maintenance / Customers tab) ----------
const BRANDS = [['Mitsubishi', 'MUZ-FS12NA', 'MSZ-FS12NA'], ['Fujitsu', 'AOU12RLS3H', 'ASU12RLS3Y'], ['Daikin', 'RXL15QMVJU', 'FTXS15LVJU'], ['Senville', 'SENL-12CD-OD', 'SENL-12CD-ID'], ['Moovair', 'MSHMA18C2AN1', 'MWHMA18C2AS1'], ['Elios', 'EHP24-ODU', 'EAH24-AHU']];
const FILTERS = ['Air handler: 16x25x5 MERV 11', 'Furnace: 16x25x1 MERV 8', 'Air handler: 20x25x4 MERV 13', 'HRV: 2 x washable cores', 'Ductless heads: washable mesh (clean only)'];
function makeCustomer(i) {
  const name = person(), town = pick(TOWNS), id = cusId(), ducted = rnd() < 0.4, heads = ducted ? 0 : 1 + Math.floor(rnd() * 3), b = pick(BRANDS);
  const equipment = ducted ? [{ type: 'Ducted heat pump', make: b[0], model: b[1], serial: 'DEMO' + hex(6).toUpperCase() }, { type: 'Air handler', make: b[0], model: b[2], serial: 'DEMO' + hex(6).toUpperCase() }] : [{ type: 'Ductless heat pump (outdoor)', make: b[0], model: b[1], serial: 'DEMO' + hex(6).toUpperCase() }, ...Array.from({ length: heads }, (_, k) => ({ type: 'Ductless head (indoor)', make: b[0], model: b[2], serial: 'DEMO' + hex(6).toUpperCase(), location: ['Living room', 'Primary bedroom', 'Office', 'Basement'][k] }))];
  if (rnd() < 0.25) equipment.push({ type: 'HRV / ERV', make: 'Venmar', model: 'AVS E15', serial: 'DEMO' + hex(5).toUpperCase() });
  const installAgo = 200 + Math.floor(rnd() * 1800);
  // due dates spread: some overdue, many this month, some later
  const bucket = i % 10; let dueN;
  if (bucket < 3) dueN = -(10 + Math.floor(rnd() * 80)); else if (bucket < 6) dueN = Math.floor(rnd() * 26) - 2; else dueN = 30 + Math.floor(rnd() * 200);
  const visits = [];
  const lastDone = dueN - 365;
  visits.push({ date: day(lastDone), status: 'done', items: [rnd() < 0.2 ? 'Deep clean - ductless heads' : 'Annual maintenance'], job: String(2900 + i), price: ducted ? '$289.00' : `$${189 + heads * 45}.00` });
  if (rnd() < 0.5) visits.push({ date: day(lastDone - 365), status: 'done', items: ['Annual maintenance'], job: String(2600 + i) });
  if (bucket >= 3 && bucket < 5 && dueN > 0) visits.push({ date: day(Math.max(2, dueN)), status: 'scheduled', time: pick(['8:00 AM-10:00 AM', '10:00 AM-12:00 PM', '1:00 PM-3:00 PM', '9:00 AM-11:00 AM']), items: ['Annual maintenance'], job: String(jobNo()) });
  const outreach = bucket < 3 && rnd() < 0.6 ? { status: pick(['Emailed - no reply yet', 'Emailed - round 2 sent', 'Replied - wants January']), sentAt: ago(24 * (3 + Math.floor(rnd() * 20))), slots: [`${mdy(wd(3))} · 9am`, `${mdy(wd(5))} · 1pm`] } : (bucket >= 5 && bucket < 6 ? { status: 'Emailed - no reply yet', sentAt: ago(72), slots: [`${mdy(wd(2))} · 10am`, `${mdy(wd(4))} · 8am`] } : null);
  return { id, name, address: addr(town), town, phone: phone(), email: email(name), equipment, filters: ducted ? [pick(FILTERS.slice(0, 3))] : [FILTERS[4]], visits, nextDue: day(dueN), installDate: day(-installAgo), lastMaint: day(lastDone),
    warranty: { parts: { expires: day(3650 - installAgo) }, labour: { expires: day(730 - installAgo) } }, outreach, notes: rnd() < 0.3 ? pick(['Gate code 1234#. Dog is friendly.', 'Prefers texts over calls.', 'Call 30 min before arriving.', 'Park on the street - shared driveway.']) : '',
    flags: rnd() < 0.15 ? [{ text: 'Condensate line slow to drain - check at next visit', date: day(lastDone), status: 'open' }] : [], removed: false };
}

// ---------- KPI rows (fiscal year Jun-May) ----------
function makeKpi(customers) {
  const months = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];
  const last = (ym) => { const [y, m] = ym.split('-').map(Number); return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10); };
  const projects = [], estimates = [], financials = [], wip = [];
  const depts = ['installation', 'service', 'maintenance'];
  const sources = ['Google', 'Referral', 'Website form', 'Repeat customer', 'Facebook', 'Door hanger'];
  months.forEach((ym, mi) => {
    const nJobs = { installation: 3 + Math.floor(rnd() * 3), service: 8 + Math.floor(rnd() * 6), maintenance: 10 + Math.floor(rnd() * 10) };
    depts.forEach((dept) => {
      for (let k = 0; k < nJobs[dept]; k++) {
        const c = pick(customers), gross = dept === 'installation' ? 9000 + Math.round(rnd() * 14000) : dept === 'service' ? 250 + Math.round(rnd() * 1200) : 189 + Math.round(rnd() * 200);
        const matPct = dept === 'installation' ? 0.32 + rnd() * 0.15 : dept === 'service' ? 0.12 + rnd() * 0.2 : 0.04;
        const hours = dept === 'installation' ? 14 + Math.round(rnd() * 20) : dept === 'service' ? 1.5 + Math.round(rnd() * 4) : 1 + Math.round(rnd() * 2);
        const labour = Math.round(hours * 38 * 100) / 100;   // made-up burdened labour cost
        const d = 1 + Math.floor(rnd() * 27);
        projects.push({ key: `${ym}-${dept}-${k}`, job: String(2700 + projects.length), customer: c.name, dept, completed: `${ym}-${String(d).padStart(2, '0')}`, gross, materials: Math.round(gross * matPct * 1.05 * 100) / 100, other_cost: dept === 'installation' ? Math.round(rnd() * 600) : 0, labour, hours, calvin_hours: Math.round(hours * 0.7 * 10) / 10, calvin_labour: Math.round(labour * 0.7 * 100) / 100, jacob_hours: Math.round(hours * 0.3 * 10) / 10, jacob_labour: Math.round(labour * 0.3 * 100) / 100, lead_source: pick(sources), segments: dept === 'installation' ? 1 + Math.floor(rnd() * 3) : 1, rebate_claim: dept === 'installation' && rnd() < 0.5, claim_jobs: [] });
      }
      const nEst = dept === 'installation' ? 6 + Math.floor(rnd() * 5) : dept === 'service' ? 3 : 1;
      for (let k = 0; k < nEst; k++) { const r = rnd(); estimates.push({ key: `e-${ym}-${dept}-${k}`, estimate: String(1300 + estimates.length), customer: pick(customers).name, dept, created: `${ym}-${String(1 + Math.floor(rnd() * 27)).padStart(2, '0')}`, value: dept === 'installation' ? 8000 + Math.round(rnd() * 16000) : 400 + Math.round(rnd() * 2000), result: mi === 5 && r < 0.4 ? 'pending' : r < 0.5 ? 'won' : r < 0.8 ? 'lost - price' : 'lost - no reply' }); }
    });
    const inc = {}; depts.forEach((d) => { inc[d] = projects.filter((p) => p.dept === d && p.completed.startsWith(ym)).reduce((a, p) => a + p.gross, 0); });
    const all = depts.reduce((a, d) => a + inc[d], 0);
    const row = (dept, income, gpct, npct) => ({ period: ym, dept, date_from: ym + '-01', date_to: last(ym), income: Math.round(income), gross: Math.round(income * gpct), net: Math.round(income * npct) });
    financials.push(row('all', all, 0.44, 0.14), row('installation', inc.installation, 0.4, 0.11), row('service', inc.service, 0.58, 0.19), row('maintenance', inc.maintenance, 0.67, 0.24), { period: ym, dept: 'administration', date_from: ym + '-01', date_to: last(ym), income: 0, net: -Math.round(all * 0.03) });
  });
  // quarters + ytd
  const sumRows = (period, ms, from, to) => ['all', 'installation', 'service', 'maintenance', 'administration'].forEach((dept) => { const rs = financials.filter((f) => ms.includes(f.period) && f.dept === dept); financials.push({ period, dept, date_from: from, date_to: to, income: rs.reduce((a, f) => a + (f.income || 0), 0), gross: rs.reduce((a, f) => a + (f.gross || 0), 0), net: rs.reduce((a, f) => a + (f.net || 0), 0) }); });
  sumRows('q1', months.slice(0, 3), '2026-06-01', '2026-08-31'); sumRows('q2', months.slice(3, 6), '2026-09-01', '2026-11-30'); sumRows('ytd', months, '2026-06-01', '2026-11-30');
  for (let k = 0; k < 3; k++) wip.push({ key: 'w' + k, customer: pick(customers).name, dept: 'installation', as_of: '2026-11-30', billed_to_date: 6000 + Math.round(rnd() * 5000), cost_to_date: 3500 + Math.round(rnd() * 3000), wip: true, status_at_close: 'In progress' });
  return { projects: { rows: projects, updated: ago(30) }, estimates: { rows: estimates, updated: ago(30) }, financials: { rows: financials, updated: ago(30), closed_through: '2026-11-30' }, wip: { rows: wip, updated: ago(30) } };
}

// ---------- pipelines (Go High Level style) ----------
function makePipelines(customers) {
  const it = (stage, extra) => { const c = pick(customers); const val = extra && extra.value; return { id: 'opp_' + hex(16), name: c.name, contact: c.name, stage, since: ago(24 * (1 + Math.floor(rnd() * 40))), value: val || 0, phone: c.phone, email: c.email, address: c.address, hcpCus: c.id, hcp: 'https://pro.housecallpro.com/app/customers/' + c.id, ghl: 'https://app.gohighlevel.com/v2/location/demo/opportunities/list', conv: 'https://app.gohighlevel.com/v2/location/demo/conversations/conversations/demo', source: pick(['Website form', 'Google', 'Referral', 'Phone call', 'Facebook']), tags: pick([['heat pump'], ['rebate', 'heat pump'], ['service'], ['maintenance']]),
    msgs: [{ at: ago(60), dir: 'inbound', type: 'SMS', text: pick(['Hi, can we get a quote for a heat pump?', 'Our furnace is making a noise, can someone come look?', 'Thanks for the estimate, still thinking it over.', 'What times do you have next week?']) }, { at: ago(58), dir: 'outbound', type: 'SMS', text: 'Thanks for reaching out! We will call you today to set up a time.', src: 'workflow' }],
    notes: [{ at: ago(50), body: pick(['Wants a ducted system, 1,800 sq ft rancher.', 'Interested in the rebate.', 'Prefers mornings.', 'Has an old oil furnace to remove.']) }], summary: pick(['Oil to heat pump conversion | ~2,000 sq ft | wants rebate info', 'Ductless 3 heads | main floor + 2 bedrooms', 'Service call | no heat upstairs', 'Annual maintenance | 2 heads']), ...extra }; };
  const est = (stage, n, extra) => Array.from({ length: n }, () => { const e = estNo(); const v = 7500 + Math.round(rnd() * 15000); const x = it(stage, { value: v, number: 'Estimate #' + e, rebate: rnd() < 0.5, ...(extra || {}) }); x.name = x.contact + ' - Estimate #' + e; return x; });
  const auto = (status) => [{ name: 'Estimates - follow-up texts', status, start: ago(24 * 6), steps: [{ label: 'Day 2 text - checking in', when: ago(24 * 4), state: 'sent' }, { label: 'Day 7 text - questions?', when: at(1, '10:00'), state: status === 'active' ? 'next' : 'later' }, { label: 'Day 14 call task', when: at(8, '10:00'), state: 'later' }], ...(status === 'stopped' ? { why: 'customer replied' } : {}) }];
  const stg = (name, items) => ({ name, n: items.length, value: items.reduce((a, x) => a + (x.value || 0), 0), items });
  const leads = [stg('New Lead', [it('New Lead', { auto: [] }), it('New Lead')]), stg('New Customer', [it('New Customer')]), stg('Contacted', [it('Contacted'), it('Contacted'), it('Contacted', { stale: { why: '12 days with no reply', next: 'Call them' } })]), stg('Appointment Set', [it('Appointment Set', { scheduled: mdy(wd(2)) + ' 1:00 PM' })]), stg('Lost', [])];
  const sent = est('Sent', 3, { auto: auto('active') }), f1 = est('Follow-up 1 Sent', 2, { auto: auto('active') }), f2 = est('Follow-up 2 Sent', 2, { auto: auto('active'), nudge: 'No reply after 2 follow-ups' }), call = est('Call to Make', 2, { nudge: 'Time to call', stale: { why: '21 days in stage', next: 'Call and ask if they have questions' } });
  const estimates = [stg('Pending Estimate', est('Pending Estimate', 2)), stg('Sent', sent), stg('Follow-up 1 Sent', f1), stg('Follow-up 2 Sent', f2), stg('Call to Make', call), stg('On Hold', est('On Hold', 1, { auto: auto('stopped') })), stg('Approved', est('Approved', 2)), stg('Rejected', [])];
  const job = (stage, n) => Array.from({ length: n }, () => { const j = jobNo(); const x = it(stage, { value: 300 + Math.round(rnd() * 14000), number: 'Job #' + j }); x.name = x.contact + ' - Job #' + j; return x; });
  const jobs = [stg('Scheduled', job('Scheduled', 4)), stg('In Progress', job('In Progress', 1)), stg('Invoice Sent', job('Invoice Sent', 2)), stg('Paid', job('Paid', 3))];
  return { at: ago(0.6), pipelines: [{ name: 'Leads', stages: leads }, { name: 'Estimates', stages: estimates }, { name: 'Jobs', stages: jobs }] };
}

// ---------- schedule (Housecall Pro calendar copy) ----------
function makeSchedule(customers) {
  const pros = { pro_owner: 'Calvin Windsor', pro_office: 'Jacob Office' };
  const items = [];
  const add = (n, s, e, type, c, desc, pro, extra) => items.push({ id: 'sch_' + hex(10), ref: (type === 'Estimate' ? 'est_' : type === 'Job' ? 'job_' : 'evt_') + hex(12), type, num: type === 'Estimate' ? String(estNo()) : type === 'Job' ? String(jobNo()) : '', contact: c ? c.name : '', name: type === 'Event' ? desc : (c ? c.name : ''), desc: type === 'Event' ? '' : desc, start: at(n, s), end: at(n, e), pros: pro, address: c ? c.address : '', phone: c ? c.phone : '', cus: c ? c.id : '', note: c && rnd() < 0.5 ? c.notes || 'Customer will be home.' : '', tags: type === 'Job' ? [pick(['Maintenance', 'Heat Pump Diagnostic', 'Install'])] : [], amount: type === 'Job' ? Math.round(18900 + rnd() * 200000) : 0, ...extra });
  const c = () => pick(customers);
  add(0, '08:00', '10:00', 'Job', c(), 'Annual maintenance - 2 ductless heads', ['pro_owner'], { started: true });
  add(0, '10:30', '12:00', 'Estimate', c(), 'Heat pump estimate - oil conversion', ['pro_owner']);
  add(0, '13:00', '16:00', 'Job', c(), 'No heat diagnostic - ducted heat pump', ['pro_owner']);
  add(0, '09:00', '12:00', 'Event', null, 'Office - booking + closeouts', ['pro_office']);
  add(0, '13:00', '14:30', 'Job', c(), 'Filter change + HRV clean', ['pro_office']);
  add(1, '08:00', '16:00', 'Job', c(), 'Ductless install - 2 heads', ['pro_owner', 'pro_office']);
  add(1, '16:30', '17:30', 'Estimate', c(), 'Site visit - mini split quote', ['pro_owner']);
  add(1, '09:00', '10:00', 'Event', null, 'Supplier pickup - Andrew Sheret', ['pro_office']);
  return { at: ago(0.4), to: at(2, '00:00'), pros, items };
}

// ---------- cards ----------
function makeCards(customers, ownerId) {
  const C = [];
  const card = (id, o) => C.push({ id, data: { created: ago(o.age || 20), updated: ago(o.upd != null ? o.upd : 2), msgs: [], source: 'claude', priority: 'normal', ...o, age: undefined, upd: undefined } });
  const hcpJob = (n) => [{ label: 'Job #' + n, url: 'https://pro.housecallpro.com/app/jobs/job_' + hex(32) }];
  const hcpEst = (n) => [{ label: 'Estimate #' + n, url: 'https://pro.housecallpro.com/app/estimates/est_' + hex(32) }];
  if (ownerId === OWN) {
    const a = customers[0], b = customers[1], c = customers[2], d = customers[3], e = customers[4], f = customers[5], g = customers[6], h = customers[7], k = customers[8], m = customers[9];
    const j1 = jobNo(), j2 = jobNo(), e1 = estNo(), e2 = estNo(), j3 = jobNo();
    card('install-prep-' + j1, { column: 'todo', priority: 'urgent', title: `${a.name} #${j1} install ${mdy(wd(3))}: order the supplier list`, customer: a.name, job: 'Job #' + j1, hcpLinks: hcpJob(j1), summary: `Ducted heat pump install (3-ton). Supplier list built: 14 lines, main units in stock. Order by ${dow(wd(1))} for delivery.`, nextStep: 'Review the cart and place the order.', orderLink: 'https://www.master.ca/demo-cart', msgs: [{ from: 'claude', text: `Install prep done: cart loaded (14 lines), Project Organization checklist filled, electrician email drafted. Verified 4/4.`, at: ago(5) }] });
    card('email-' + hex(6), { column: 'emails', title: `${b.name}: asked about filter sizes`, customer: b.name, source: 'email', draftReady: true, draftSubject: 'Re: Filter size?', draftPreview: `Hi ${b.name.split(' ')[0]},\n\nYour air handler takes a 16x25x5 MERV 11. We can drop one off at your next maintenance visit, or you can pick them up at any hardware store.\n\nThanks,\nCalvin`, emailWebLink: 'https://outlook.office.com/mail/inbox/id/demo', summary: 'Customer email asking which filter to buy. Reply drafted in your Drafts.', msgs: [{ from: 'claude', text: 'New email 8:12 AM. Reply drafted (unsent).', at: ago(3) }] });
    card('email-' + hex(6), { column: 'emails', title: `${c.name}: wants to book maintenance`, customer: c.name, source: 'email', draftReady: true, draftSubject: 'Re: Annual maintenance', draftPreview: `Hi ${c.name.split(' ')[0]},\n\nThanks for reaching out. I have ${mdy(wd(4))} at 9am or ${mdy(wd(6))} at 1pm open. Which works best?\n\nThanks,\nCalvin`, emailWebLink: 'https://outlook.office.com/mail/inbox/id/demo', summary: 'Two slots offered from the open times on the schedule.', msgs: [{ from: 'claude', text: 'Checked the schedule for both days before offering. Draft ready.', at: ago(6) }] });
    card('estimate-' + e1 + '-followup', { column: 'waiting', title: `${d.name} #${e1}: deciding between option A and B`, customer: d.name, job: 'Estimate #' + e1, hcpLinks: hcpEst(e1), summary: 'Sent Tue. She is comparing the 2-head and 3-head options. Follow-up text goes out Thursday.', nextStep: 'Wait for her reply - Claude nudges in 3 days.', upd: 30 });
    card('clash-' + hex(5), { column: 'todo', priority: 'urgent', title: `Schedule clash ${mdy(wd(2))}: ${e.name} 1-4 vs ${f.name} 2-3`, summary: 'Both jobs are booked for you at the same time. Pick one to move.', nextStep: 'Tell Claude which one to move, or move it in HCP.', givenTo: 'Jacob', givenToId: OFF, givenAt: ago(4), msgs: [{ from: 'person', by: 'Calvin', text: 'Gave this to Jacob', at: ago(4) }] });
    card('closeout-' + j2, { column: 'todo', title: `#${j2} ${g.name}: closeout - waiting on Calvin`, customer: g.name, job: 'Job #' + j2, hcpLinks: hcpJob(j2), summary: 'Done: tags, OneDrive filing, equipment record, closeout checklist (9/12). Needed: nameplate photo of the outdoor unit for the warranty registration.', nextStep: 'Add the outdoor nameplate photo to the HCP job.', msgs: [{ from: 'claude', text: 'Closeout run: 9 of 12 checklist items done or N/A. Waiting on 1 photo.', at: ago(20) }] });
    card('lead-' + hex(5), { column: 'todo', title: `New web lead: ${h.name} - heat pump not heating`, customer: h.name, summary: `Website form 9:40 PM: "Heat pump blowing cold air upstairs." ${h.phone}`, nextStep: 'Call today and book a diagnostic.', priority: 'urgent', age: 10, upd: 9, msgs: [{ from: 'claude', text: 'Lead added to Go High Level and Housecall Pro. Speed-to-lead text sent automatically.', at: ago(9) }] });
    card('order-' + j3, { column: 'doing', title: `${k.name} #${j3}: parts on order (fan motor)`, customer: k.name, job: 'Job #' + j3, hcpLinks: hcpJob(j3), summary: 'Supplier shipped Monday. Delivery expected tomorrow via courier.', nextStep: 'Book the return visit once it lands.', upd: 26 });
    card('quote-' + e2, { column: 'waiting', title: `${m.name} #${e2}: rebate pre-approval`, customer: m.name, job: 'Estimate #' + e2, hcpLinks: hcpEst(e2), summary: 'Rebate pre-approval submitted. Usually 5-7 business days.', upd: 60 });
    card('month-end', { column: 'todo', title: 'November month end - ready for your review', summary: 'Bills entered, bank matched, 3 receipts missing (listed). KPI dashboard refreshed.', nextStep: 'Review the 3 missing receipts.', upd: 40 });
    card('done-1', { column: 'done', title: `${customers[10].name}: thank-you + review request sent`, summary: 'Review link sent after the job was paid.', completedAt: ago(30), upd: 30 });
    card('done-2', { column: 'done', title: 'Supplier statement filed', summary: 'Matched to 4 invoices. Nothing outstanding.', completedAt: ago(50), upd: 50 });
    card('jacob-change-' + hex(4), { column: 'changes', title: 'Jacob changed: Maintenance booking emails now go out at 9 AM', summary: `${mdy(-1)} · his task settings file`, upd: 20 });
    card('hvac-alert-' + hex(4), { column: 'hvac', title: `HVAC Monitoring: ${customers[11].name} - long run times overnight`, summary: '10-12 h runs while outdoor temp was 2-4 °C (36-39 °F). Supply temps normal. Worth a filter check.', upd: 8 });
    card('pipeline-stale', { column: 'todo', title: 'Pipeline: 3 stale estimate cards', summary: 'Three estimates have sat 3+ weeks with no reply. Open the Pipeline tab > Stale only.', upd: 12 });
  } else {
    const a = customers[12], b = customers[13], c = customers[14], d = customers[15];
    card('from-clash-demo', { column: 'todo', title: 'Schedule clash: pick a job to move', fromOwner: 'Calvin Windsor', originOwner: OWN, handoffNote: 'Can you call one of them and move it to next week?', summary: 'Two jobs overlap on the same afternoon.', upd: 4 });
    card('maint-followups', { column: 'todo', title: 'Send 4 round-2 maintenance emails', summary: 'Drafts are ready in Office@ Drafts for 4 customers who did not reply to the first email.', nextStep: 'Review and send.', upd: 10 });
    card('callback-' + hex(4), { column: 'todo', priority: 'urgent', title: `Call back ${a.name} - missed call 3:12 PM`, customer: a.name, summary: `Voicemail: asking about a quote for their basement. ${a.phone}`, upd: 3 });
    card('closeout-office-' + hex(4), { column: 'todo', title: `#${jobNo()} ${b.name}: rebate application + warranty registration`, customer: b.name, assistAsk: 'Rebate application + manufacturer warranty registration', summary: 'Claude finished the closeout checklist up to the portal steps.', upd: 6 });
    card('email-office-' + hex(4), { column: 'emails', title: `${c.name}: moving out, passing maintenance to new owner`, customer: c.name, draftReady: true, draftSubject: 'Re: Moving', draftPreview: `Hi ${c.name.split(' ')[0]},\n\nThanks for letting us know. Please pass our number to the new owners and we will keep the maintenance schedule going.\n\nThanks,\nJacob`, upd: 7 });
    card('waiting-office-' + hex(4), { column: 'waiting', title: `${d.name}: waiting on a reply to the booking offer`, customer: d.name, summary: 'Offered two times on Monday. No reply yet.', upd: 30 });
  }
  return C;
}

// ---------- today briefs ----------
function makeToday(customers, ownerId) {
  const c = (i) => customers[i];
  if (ownerId === OWN) return { date: TODAY, at: ago(1.5), summary: [
    { label: 'Today', level: 'urgent', text: `${mdy(0)}\n- 8-10: ${c(20).name} maintenance (2 heads)\n- 10:30-12: Estimate - ${c(21).name} oil conversion\n- 1-4: ${c(22).name} no-heat diagnostic\n- Call ${c(7).name} this morning - new web lead (card)` },
    { label: 'Tomorrow', level: 'info', text: `${mdy(1)}\n- 8-4: Ductless install - ${c(23).name} (you + Jacob)\n- 4:30-5:30: Site visit - ${c(24).name}` },
    { label: 'Heat pump', level: 'urgent', text: `Installs next 30 days\n- ${mdy(wd(3))}: ${c(0).name} ducted 3-ton - NOT ORDERED. Supplier list ready (card)\n- ${c(0).name.split(' ')[0]} replied to the install reminder: 'See you then'. Electrician confirmed.\n- ${mdy(wd(9))}: ${c(25).name} ductless 2 heads - ordered, delivery ${mdy(wd(7))}` },
    { label: 'Orders', level: 'warn', text: `- ${c(8).name} fan motor: shipped, arriving tomorrow\n- ${c(26).name} #${jobNo()}: filters + condensate pump to pick up before Friday` },
    { label: 'Schedule & clashes', level: 'warn', text: `- ${mdy(wd(2))}: ${c(4).name} 1-4 overlaps ${c(5).name} 2-3 - pick one to move (card)\n- ${mdy(wd(5))}: ${c(27).name} address in HCP does not match the email - check it` },
    { label: 'Your Drafts', level: 'warn', text: `3 replies unsent in your Drafts\n- ${c(1).name}: filter size answer (card)\n- ${c(2).name}: maintenance times (card)\n- Supplier rep: thanks for the price sheet` },
    { label: 'Call / nudge', level: 'warn', text: `- ${c(7).name}: new lead, call today (above)\n- ${c(3).name}: deciding option A vs B\n- Pipeline: 3 stale estimate cards (card)` },
    { label: 'Messages', level: 'info', text: `- HCP texts: ${c(28).name} confirmed tomorrow\n- Money in: ${c(29).name} paid $1,284.50\n- No customer email waiting on you` },
  ], schedule: [{ time: mdy(0), text: `- 8-10 ${c(20).name}\n- 10:30-12 Estimate ${c(21).name}\n- 1-4 ${c(22).name}` }] };
  return { date: TODAY, at: ago(2), summary: [
    { label: 'Call backs', level: 'urgent', text: `- ${c(12).name}: missed call 3:12 PM - basement quote\n- ${c(30).name}: wants to move Thursday's visit` },
    { label: 'Close-outs', level: 'warn', text: `- ${c(13).name}: rebate application + warranty registration ready for you (card)` },
    { label: "Calvin's correspondence", level: 'info', text: `- Calvin emailed ${c(3).name} the revised estimate\n- Calvin texted ${c(23).name} about tomorrow's start time` },
    { label: 'This week', level: 'info', text: `- 4 maintenance visits booked\n- 2 installs\n- Month end due Friday` },
  ], schedule: [] };
}

// ---------- Systems / Policies / Training content (generic examples) ----------
function makeSystems(depts) {
  const D = Object.fromEntries(depts.map((d) => [d.name, d.id]));
  const folders = [], items = [], tracks = [], quizzes = [];
  const fol = (name, library, dept, parent) => { const f = { id: uid(), name, library, department_id: dept ? D[dept] : null, parent_id: parent || null, sort_order: folders.length }; folders.push(f); return f.id; };
  const item = (type, title, dept, folder, overview, body, extra) => { const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); const it = { id: uid(), type, title, slug, folder_id: folder || null, department_id: dept ? D[dept] : null, overview, body_md: body, state: 'live', owner_id: OWN, next_review: day(120), last_reviewed: day(-40), videos: [], templates: [], attachments: [], requires_signoff: type === 'policy', sort_order: items.length, created_at: ago(24 * 90), updated_at: ago(24 * (2 + items.length)), ...(extra || {}) }; items.push(it); return it; };
  const fInst = fol('Installs', 'system', 'Installation'), fServ = fol('Service calls', 'system', 'Service'), fMaint = fol('Maintenance visits', 'system', 'Maintenance'), fOff = fol('Office', 'system', 'Office & Admin');
  item('system', '01. Heat pump install - start to finish', 'Installation', fInst, 'Every step of a heat pump install, from the order to the customer walkthrough.', '## Before the day\n1. Confirm the order has landed (supplier + delivery date).\n2. Load the truck from the Project Organization checklist.\n3. Text the customer the arrival window.\n\n## On site\n1. Walk the job with the customer - confirm unit locations.\n2. Set the outdoor pad level, 6 in off grade.\n3. Mount the indoor unit(s), run line set, drain and control wire.\n4. Pressure test with nitrogen, then pull a vacuum to 500 microns or lower.\n5. Commission: record pressures, temperatures and supply/return split.\n\n## Wrap up\n- Photos of every nameplate.\n- Show the customer the thermostat/remote and filter cleaning.\n- Mark the HCP job finished so the closeout starts.');
  item('system', '02. Commissioning checklist', 'Installation', fInst, 'Readings to record on every install.', '- [ ] Line set pressure test held 30 min\n- [ ] Vacuum below 500 microns, decay test passed\n- [ ] Superheat / subcool in range\n- [ ] Supply and return temperatures recorded\n- [ ] Static pressure (ducted)\n- [ ] Condensate drains freely\n- [ ] Customer walkthrough done');
  item('system', '01. Service call flow', 'Service', fServ, 'From the phone call to the invoice.', '1. Book in HCP with the job type and business unit.\n2. Call 30 minutes before arriving.\n3. Diagnose, then explain the options in plain words.\n4. Build the repair options in HCP; get approval before work.\n5. Invoice on site and take payment.');
  item('system', '01. Annual maintenance visit', 'Maintenance', fMaint, 'What we do on every maintenance visit.', '## Ductless\n- Clean filters and coil, check the drain\n- Check refrigerant temperatures\n\n## Ducted\n- Replace the filter (size is on the customer record)\n- Check blower, coil and drain\n\n## Every visit\n- Note anything to raise next year in the customer record');
  item('system', '01. Month-end close', 'Office & Admin', fOff, 'The office month end, step by step.', '1. Collect receipts into the month folder.\n2. Match bank and card lines.\n3. Send the coding sheet to the bookkeeper.\n4. Refresh the KPI dashboard.');
  item('system', '02. New lead handling', 'Office & Admin', fOff, 'Speed to lead: every new lead called within the hour.', '1. Lead arrives (website, phone, Facebook).\n2. Auto text goes out right away.\n3. Call within the hour - book a visit.\n4. Move the lead card to Contacted.');
  item('policy', 'Vehicle use policy', 'Company', null, 'Company vehicles: who can drive them and how.', 'Company vehicles are for work use. Keep them clean, log fuel receipts, and report any damage the same day.');
  item('policy', 'Safety on site', 'Company', null, 'Basic safety rules on every job.', '- PPE on every job\n- Lock out / tag out before electrical work\n- Ladders: three points of contact\n- Report every near miss');
  item('policy', 'Customer communication', 'Company', null, 'How we talk to customers.', 'Answer the same business day. Be clear about price before work starts. Never leave a customer guessing about the next step.');
  const tr = item('training', 'New tech onboarding', 'Company', null, 'The first two weeks for a new technician.', 'Work through each step with your lead. Mark each one complete as you go.');
  const steps = items.filter((i) => i.type === 'system').slice(0, 4).map((i, k) => ({ item_id: i.id, order: k + 1 }));
  tracks.push({ id: uid(), training_id: tr.id, steps });
  quizzes.push({ item_id: items[0].id, pass_mark: 80, questions: [{ q: 'What vacuum level do we pull to before opening the valves?', a: ['1,000 microns', '500 microns or lower', 'Any level'], correct: 1 }, { q: 'When does the closeout start?', a: ['When the HCP job is marked finished', 'Next month', 'Never'], correct: 0 }] });
  return { folders, items, tracks, quizzes };
}

// ---------- monitoring ----------
function makeMonitor(customers) {
  const sites = [], systems = [], units = [], sensors = [], events = [];
  [customers[11], customers[16]].forEach((c, k) => {
    const [fn, ...ln] = c.name.split(' '); const site = { id: uid(), first_name: fn, last_name: ln.join(' '), address: c.address, equipment: '', notes: k ? '' : 'Example house for the monitoring demo.', active: true, created_at: ago(24 * 40), phone: c.phone, email: c.email, customer_id: c.id, tile_layout: null, design_temp_f: 23, f280_loss: 28000 };
    sites.push(site);
    const sys = { id: uid(), site_id: site.id, name: k ? 'Ductless heat pump' : 'Ducted heat pump', type: k ? 'ductless' : 'ducted', installed: day(-500), notes: '', sort: 0, created_at: ago(24 * 40) }; systems.push(sys);
    const od = { id: uid(), system_id: sys.id, role: 'outdoor', style: 'outdoor', location: 'Outside', make: 'Fujitsu', model: 'AOU24RLXFZH', serial: 'DEMO' + hex(6), capacity: 24000, sort: 0, created_at: ago(24 * 40), photos: [] };
    const ind = { id: uid(), system_id: sys.id, role: 'indoor', style: k ? 'wall' : 'air_handler', location: k ? 'Living room' : 'Basement', make: 'Fujitsu', model: 'ARU24RGLX', serial: 'DEMO' + hex(6), capacity: 24000, sort: 1, created_at: ago(24 * 40), photos: [], cap_enabled: false };
    units.push(od, ind);
    const sen = (kind, label, color, unit, unit_id, grp, sort) => sensors.push({ id: uid(), site_id: site.id, kind, label, color, unit, provider: 'demo', model: 'Example sensor', external_id: hex(8), channel: kind, sort, active: true, created_at: ago(24 * 40), grp, pair_id: null, unit_id: unit_id || null, last_ts: ago(0.2), last_value: kind === 'outdoor' ? 4.2 : kind === 'power' ? 950 : kind === 'supply' ? 38 : 21.3 });
    sen('outdoor', 'Outdoor', '#64748b', 'C', null, 'ambient', 0); sen('room', 'Living room', '#3f9e62', 'C', null, 'ambient', 1); sen('return', 'Return air', '#2596BE', 'C', ind.id, 'equipment', 2); sen('supply', 'Supply air', '#d9534f', 'C', ind.id, 'equipment', 3); sen('power', 'Outdoor unit power', '#c7930f', 'W', od.id, 'equipment', 4);
    events.push({ id: uid(), site_id: site.id, unit_id: ind.id, ts: ago(24 * 6), kind: 'filter', title: 'Filter cleaned', note: 'Example event', created_by: OWN, created_at: ago(24 * 6) });
  });
  return { monitor_sites: sites, monitor_systems: systems, monitor_units: units, monitor_sensors: sensors, monitor_events: events };
}

// ---------- timesheets ----------
function makeTime(customers) {
  // two-week pay periods, Sundays, around today
  const periods = []; const base = new Date(day(0) + 'T12:00:00Z'); base.setUTCDate(base.getUTCDate() - base.getUTCDay() - 28);
  for (let k = 0; k < 8; k++) { const s = new Date(base); s.setUTCDate(s.getUTCDate() + k * 14); const e = new Date(s); e.setUTCDate(e.getUTCDate() + 13); const p = new Date(e); p.setUTCDate(p.getUTCDate() + 5); periods.push({ start_date: s.toISOString().slice(0, 10), end_date: e.toISOString().slice(0, 10), pay_date: p.toISOString().slice(0, 10) }); }
  const entries = [];
  for (let n = -27; n <= 0; n++) { const w = new Date(day(n) + 'T12:00:00Z').getUTCDay(); if (w === 0 || w === 6) continue;
    [OWN, OFF].forEach((pid) => { let t = 8; while (t < 16) { const len = pick([1.5, 2, 3, 4]); const c = pick(customers); const dept = pick(['M', 'S', 'I']); const st = `${String(Math.floor(t)).padStart(2, '0')}:${t % 1 ? '30' : '00'}`; const en = Math.min(16.5, t + len); entries.push({ id: uid(), person_id: pid, work_date: day(n), job_no: String(3000 + Math.floor(rnd() * 99)), customer: c.name, dept, start_t: st, end_t: `${String(Math.floor(en)).padStart(2, '0')}:${en % 1 ? '30' : '00'}`, note: '', flag: null, source: 'hcp', synced_at: ago(3) }); t = en + 0.5; } }); }
  const prev = periods.filter((p) => p.end_date < day(0)).slice(-1)[0];
  const timesheets = prev ? [{ id: uid(), person_id: OFF, period_start: prev.start_date, status: 'filed', rows: [], totals: { regular: 80, ot: 0 }, banked: 0, drawn: 0, file_name: 'Timesheet example.xlsx', file_path: '', storage_path: '', error: null, sent_by: OWN, sent_at: ago(24 * 4), filed_at: ago(24 * 4), revision: 1, history: [], verify_status: 'ok', verify_notes: '', verified_at: ago(24 * 4) }] : [];
  const bank_ledger = [{ id: uid(), person_id: OFF, timesheet_id: null, kind: 'bank', period_start: prev ? prev.start_date : day(-14), work_date: day(-10), job_no: '3012', customer: customers[3].name, dept: 'I', hours_original: 2, multiplier: 1.5, hours: 3, note: 'Install ran late', created_by: OWN, created_at: ago(24 * 9), source_id: null }];
  return { pay_periods: periods, time_entries: entries, timesheets, bank_ledger, sick_leave: [] };
}

// ---------- assemble ----------
function build() {
  _s = 20261204; used = new Set();
  const departments = ['Company', 'Installation', 'Service', 'Maintenance', 'Estimating & Sales', 'Office & Admin', 'Operations'].map((name, i) => ({ id: uid(), name, sort_order: i }));
  const D = (n) => departments.find((d) => d.name === n).id;
  const people = [
    { id: OWN, name: 'Calvin Windsor', email: 'calvin@demo-hvac.example', department_id: D('Company'), role: 'admin', active: true, start_date: '2020-03-01', created_at: ago(24 * 400), invited_at: null, registered_at: ago(24 * 400), sees_all_boards: true, extra_department_ids: [], sees_all_timesheets: true, hcp_pro_id: 'pro_owner' },
    { id: OFF, name: 'Jacob Office', email: 'jacob@demo-hvac.example', department_id: D('Office & Admin'), role: 'manager', active: true, start_date: '2025-02-01', created_at: ago(24 * 300), invited_at: ago(24 * 300), registered_at: ago(24 * 299), sees_all_boards: false, extra_department_ids: [], sees_all_timesheets: false, hcp_pro_id: 'pro_office' },
  ];
  const customers = Array.from({ length: 46 }, (_, i) => makeCustomer(i));
  const bd = [];
  let seq = 1;
  const doc = (owner, collection, doc_id, data) => bd.push({ id: seq++, owner_id: owner, collection, doc_id, data, version: 1, created_at: ago(24 * 5), updated_at: ago(1), updated_by: 'claude' });
  customers.forEach((c) => doc(null, 'customers', c.id, c));
  doc(null, 'meta', 'info', { lastImport: ago(5), source: 'Housecall Pro (example data)', customers: customers.length });
  doc(null, 'meta', 'waitlist', { zones: ['Sayward', 'Campbell River', 'Port Alberni', 'Gold River / Tahsis', 'Cumberland / Union Bay'], rows: [
    { id: 'w1', n: person(), a: addr('Campbell River'), ph: phone(), z: 'Campbell River', what: 'Maintenance', eq: '2 ductless heads', t: 90, urg: 'Low', st: 'Waiting', note: '', added: day(-20) },
    { id: 'w2', n: person(), a: addr('Cumberland'), ph: phone(), z: 'Cumberland / Union Bay', what: 'Service', eq: 'Furnace', t: 60, urg: 'High', st: 'Contacted', note: 'Noisy blower', added: day(-6) },
    { id: 'w3', n: person(), a: '42 Seaview Rd, Sayward, BC', ph: phone(), z: 'Sayward', what: 'Maintenance', eq: 'Ducted heat pump', t: 60, urg: 'Medium', st: 'Waiting', note: '', added: day(-35) }], updated: ago(30) });
  const K = makeKpi(customers); Object.entries(K).forEach(([k, v]) => doc(null, 'kpi', k, v));
  [OWN, OFF].forEach((o) => {
    doc(o, 'board', 'view', o === OWN ? { layout: 'new', accent: 'brand', theme: 'auto' } : { layout: 'new', theme: 'auto' });
    doc(o, 'board', 'today', makeToday(customers, o));
    doc(o, 'board', 'schedule', makeSchedule(customers));
    doc(o, 'board', 'settings', {});
    makeCards(customers, o).forEach((c) => doc(o, 'cards', c.id, c.data));
  });
  const pipes = makePipelines(customers);
  doc(OWN, 'board', 'pipelines', pipes);
  const hm = { at: ago(1), msgs: {} }; pipes.pipelines.forEach((p) => p.stages.forEach((s) => s.items.slice(0, 2).forEach((x) => { hm.msgs[x.hcpCus] = [{ at: ago(30), dir: 'inbound', type: 'Text', text: 'Sounds good, see you then.', who: x.contact }, { at: ago(29), dir: 'outbound', type: 'Text', text: 'Great - we will text when we are on the way.', who: 'Jacob Office' }]; })));
  doc(OWN, 'board', 'hcp_msgs', hm);
  const S = makeSystems(departments), M = makeMonitor(customers), T = makeTime(customers);
  const change_log = [
    { id: 3, at: ago(3), actor: 'claude', actor_kind: 'task', source: 'Board Check', action: 'update', system: 'board', target: 'Card: new lead', heading: 'Lead card added', reason: 'New website form', reversible: true, batch_id: 'b1', type: 'board', before: null, after: null },
    { id: 2, at: ago(20), actor: 'claude', actor_kind: 'task', source: 'Job Closeout Check', action: 'update', system: 'hcp', target: 'Job checklist', heading: 'Closeout checklist items marked', reason: 'Closeout run', reversible: false, batch_id: 'b2', type: 'hcp', before: null, after: null },
    { id: 1, at: ago(30), actor: 'claude', actor_kind: 'task', source: 'GHL Sync', action: 'update', system: 'ghl', target: 'Lead card', heading: 'Lead moved to Contacted', reason: 'Outbound call found in HCP', reversible: true, batch_id: 'b3', type: 'ghl', before: null, after: null }];
  return {
    __v: 'demo-3-' + TODAY,
    people, departments, folders: S.folders, items: S.items, tracks: S.tracks, quizzes: S.quizzes, progress: [], signoffs: [], quiz_results: [], comments: [], activity_log: [], item_versions: [],
    ask_log: [{ id: uid(), conversation_id: uid(), person_id: OWN, item_id: null, question: 'What vacuum level do we pull to?', answer: '500 microns or lower, then a decay test (see the install system).', sources: [], model: 'demo', covered: true, rating: 1, feedback: null, ms: 900, created_at: ago(48) }],
    ops_control: [{ key: 'automations_paused', value: false, updated_at: ago(24 * 3) }], undo_queue: [], change_log, push_subs: [],
    board_docs: bd, ...M, ...T,
  };
}
export const SEED = build();

// ---------- canned answers ----------
export function demoAnswer(DB, body) {
  const q = String(body.q || body.instruction || '').trim();
  if (body.mode === 'draft_fix') return { draft: '(Demo) In the real HQ, Claude rewrites this page from your instruction and shows the draft here.' };
  const hit = (DB.items || []).find((i) => q && (i.title + ' ' + i.body_md).toLowerCase().includes(q.toLowerCase().split(/\s+/).find((w) => w.length > 4) || '~~'));
  return { answer: `This is the example HQ, so answers are canned. In the real HQ, Claude answers from your board, email, calendar and the Systems pages${hit ? `. The closest page here is "${hit.title}".` : '.'}`, sources: hit ? [{ slug: hit.slug, title: hit.title, type: hit.type }] : [], id: null, conversation_id: body.conversation_id || 'demo', covered: !!hit };
}
export function searchChunks(DB, q, n) {
  const k = String(q || '').toLowerCase(); if (!k) return [];
  return (DB.items || []).filter((i) => (i.title + ' ' + i.body_md).toLowerCase().includes(k)).slice(0, n || 8).map((i) => ({ item_id: i.id, slug: i.slug, title: i.title, type: i.type, heading: i.title, content: (i.body_md || '').slice(0, 240), score: 1 }));
}
export function monitorSeries() { return []; }   // empty = the monitoring page draws its own sample curves
