// Homestar HQ DEMO - in-browser stand-in for supabase-js (no server, no real data).
// Every table lives in memory, seeded from demo-data.js, and is saved in this browser's localStorage so clicks stick.
// "Reset demo data" (bottom-right) puts everything back to the starting example data.
import { SEED, PEOPLE_IDS, demoAnswer, monitorSeries, searchChunks } from './demo-data.js?v=1';

const KEY = 'hq-demo-db-v1';
const clone = (x) => JSON.parse(JSON.stringify(x));
let DB;
try { DB = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (_) { DB = null; }
if (!DB || DB.__v !== SEED.__v) DB = clone(SEED);
let saveT = null;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (_) {} }, 150); };
export const resetDemo = () => { try { localStorage.removeItem(KEY); localStorage.removeItem('hq-demo-session'); } catch (_) {} location.reload(); };
window.__hqDemoReset = resetDemo;

const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36));
const now = () => new Date().toISOString();
const tbl = (t) => (DB[t] = DB[t] || []);
let SEQ = 100000;

// ---------- realtime ----------
const channels = new Set();
function emit(table, eventType, nw, old) {
  for (const ch of channels) for (const l of ch.ls) {
    if (l.table && l.table !== table) continue;
    try { l.cb({ eventType, new: nw ? clone(nw) : {}, old: old ? clone(old) : {}, table, schema: 'public' }); } catch (e) { console.warn(e); }
  }
}

// ---------- value helpers ----------
function getPath(row, col) {
  // supports plain columns and json paths like data->>title / data->title
  const m = String(col).trim().match(/^([\w]+)((?:->>?[\w]+)*)$/);
  if (!m) return row[col];
  let v = row[m[1]];
  const parts = m[2] ? m[2].match(/->>?[\w]+/g) : [];
  for (const p of parts) { const k = p.replace(/^->>?/, ''); v = v == null ? undefined : v[k]; if (p.startsWith('->>') && v != null && typeof v === 'object') v = JSON.stringify(v); }
  return v;
}
const cmp = (a, b) => (a == null && b == null ? 0 : a == null ? -1 : b == null ? 1 : a < b ? -1 : a > b ? 1 : 0);
const norm = (v) => (typeof v === 'number' || typeof v === 'boolean' || v == null ? v : String(v));
function contains(hay, needle) {
  if (Array.isArray(needle)) return Array.isArray(hay) && needle.every((n) => hay.some((h) => JSON.stringify(h) === JSON.stringify(n) || (typeof n === 'object' && contains(h, n))));
  if (needle && typeof needle === 'object') return hay && typeof hay === 'object' && Object.entries(needle).every(([k, v]) => (v && typeof v === 'object') ? contains(hay[k], v) : hay[k] === v);
  return hay === needle;
}
const likeRx = (p, ci) => new RegExp('^' + String(p).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$', ci ? 'i' : '');
function test(row, f) {
  const v = getPath(row, f.col);
  switch (f.op) {
    case 'eq': return norm(v) == norm(f.val);
    case 'neq': return norm(v) != norm(f.val);
    case 'gt': return cmp(v, f.val) > 0;
    case 'gte': return cmp(v, f.val) >= 0;
    case 'lt': return cmp(v, f.val) < 0;
    case 'lte': return cmp(v, f.val) <= 0;
    case 'is': return f.val === null ? v == null : v === f.val;
    case 'in': return (f.val || []).map(norm).includes(norm(v));
    case 'like': return v != null && likeRx(f.val, false).test(String(v));
    case 'ilike': return v != null && likeRx(f.val, true).test(String(v));
    case 'contains': return contains(v, f.val);
    case 'not': return !test(row, { col: f.col, op: f.val.op, val: f.val.val });
    case 'or': return f.val.some((g) => test(row, g));
    case 'fn': return f.val(row);
    default: return true;
  }
}
function parseOr(s) {
  // "a.eq.1,b.is.null" -> filters
  return String(s).split(/,(?![^(]*\))/).map((part) => {
    const m = part.match(/^([\w>\-]+)\.(\w+)\.(.*)$/); if (!m) return { op: 'fn', val: () => true };
    let [, col, op, val] = m; if (val === 'null') val = null; else if (val === 'true') val = true; else if (val === 'false') val = false;
    if (op === 'in') val = val.replace(/^\(|\)$/g, '').split(',');
    return { col, op, val };
  });
}

// ---------- query builder ----------
class Q {
  constructor(table) { this.t = table; this.kind = 'select'; this.f = []; this.ord = []; this.lim = null; this.rng = null; this.one = null; this.wantRows = false; this.countMode = null; this.head = false; }
  select(cols, o) { if (this.kind === 'select') { this.cols = cols; if (o && o.count) this.countMode = o.count; if (o && o.head) this.head = true; } else this.wantRows = true; return this; }
  insert(rows, o) { this.kind = 'insert'; this.payload = rows; this.opts = o || {}; return this; }
  upsert(rows, o) { this.kind = 'upsert'; this.payload = rows; this.opts = o || {}; return this; }
  update(patch) { this.kind = 'update'; this.payload = patch; return this; }
  delete() { this.kind = 'delete'; return this; }
  eq(c, v) { this.f.push({ col: c, op: 'eq', val: v }); return this; }
  neq(c, v) { this.f.push({ col: c, op: 'neq', val: v }); return this; }
  gt(c, v) { this.f.push({ col: c, op: 'gt', val: v }); return this; }
  gte(c, v) { this.f.push({ col: c, op: 'gte', val: v }); return this; }
  lt(c, v) { this.f.push({ col: c, op: 'lt', val: v }); return this; }
  lte(c, v) { this.f.push({ col: c, op: 'lte', val: v }); return this; }
  is(c, v) { this.f.push({ col: c, op: 'is', val: v }); return this; }
  in(c, v) { this.f.push({ col: c, op: 'in', val: v }); return this; }
  like(c, v) { this.f.push({ col: c, op: 'like', val: v }); return this; }
  ilike(c, v) { this.f.push({ col: c, op: 'ilike', val: v }); return this; }
  contains(c, v) { this.f.push({ col: c, op: 'contains', val: v }); return this; }
  match(o) { Object.entries(o || {}).forEach(([c, v]) => this.eq(c, v)); return this; }
  not(c, op, v) { this.f.push({ col: c, op: 'not', val: { op, val: v === 'null' ? null : v } }); return this; }
  or(s) { this.f.push({ op: 'or', val: parseOr(s) }); return this; }
  filter(c, op, v) { if (op === 'in' && typeof v === 'string') v = v.replace(/^\(|\)$/g, '').split(','); this.f.push({ col: c, op, val: v }); return this; }
  textSearch(c, v) { this.f.push({ col: c, op: 'ilike', val: '%' + v + '%' }); return this; }
  order(c, o) { this.ord.push({ col: c, asc: !(o && o.ascending === false), nf: o && o.nullsFirst }); return this; }
  limit(n) { this.lim = n; return this; }
  range(a, b) { this.rng = [a, b]; return this; }
  single() { this.one = 'single'; return this; }
  maybeSingle() { this.one = 'maybe'; return this; }
  abortSignal() { return this; }
  throwOnError() { return this; }
  returns() { return this; }
  then(res, rej) { return Promise.resolve().then(() => this.run()).then(res, rej); }
  catch(rej) { return this.then(undefined, rej); }
  finally(fn) { return this.then((v) => { fn(); return v; }, (e) => { fn(); throw e; }); }
  match_(row) { return this.f.every((f) => test(row, f)); }
  shape(rows) {
    for (const o of [...this.ord].reverse()) rows.sort((a, b) => { const r = cmp(getPath(a, o.col), getPath(b, o.col)); return o.asc ? r : -r; });
    if (this.rng) rows = rows.slice(this.rng[0], this.rng[1] + 1);
    if (this.lim != null) rows = rows.slice(0, this.lim);
    return rows;
  }
  out(rows, count) {
    const data = clone(rows);
    if (this.one === 'single') { if (data.length !== 1) return { data: null, error: { message: data.length ? 'More than one row' : 'No rows found', code: 'PGRST116' }, status: 406 }; return { data: data[0], error: null, status: 200 }; }
    if (this.one === 'maybe') return { data: data[0] || null, error: null, status: 200 };
    return { data: this.head ? null : data, error: null, count: count ?? null, status: 200 };
  }
  run() {
    const T = tbl(this.t);
    if (this.kind === 'select') { let all = T.filter((r) => this.match_(r)); const emb = String(this.cols || '').match(/(\w+)\(\*\)/g); if (emb) { all = all.map((r) => { const o = { ...r }; emb.forEach((e) => { const t2 = e.replace('(*)', ''); const fk = this.t.replace(/s$/, '').replace(/^monitor_/, '') + '_id'; o[t2] = tbl(t2).filter((x) => x[fk] === r.id || x[this.t.replace(/s$/, '') + '_id'] === r.id); }); return o; }); } return this.out(this.shape(all.slice()), this.countMode ? all.length : null); }
    if (this.kind === 'insert' || this.kind === 'upsert') {
      const rows = (Array.isArray(this.payload) ? this.payload : [this.payload]).map((r) => clone(r)); const done = [];
      const keys = this.kind === 'upsert' ? String(this.opts.onConflict || (this.t === 'board_docs' ? 'owner_id,collection,doc_id' : 'id')).split(',').map((s) => s.trim()) : null;
      for (const r of rows) {
        let ex = null;
        if (this.t === 'board_docs') ex = T.find((x) => (x.owner_id || null) === (r.owner_id || null) && x.collection === r.collection && x.doc_id === r.doc_id);
        else if (keys) ex = T.find((x) => keys.every((k) => x[k] === r[k]));
        if (ex && this.kind === 'insert' && this.t === 'board_docs') return { data: null, error: { message: 'duplicate key value violates unique constraint', code: '23505' } };
        if (ex) { const old = clone(ex); Object.assign(ex, r, { updated_at: now() }); if (this.t === 'board_docs') ex.version = (old.version || 1) + 1; done.push(ex); emit(this.t, 'UPDATE', ex, old); }
        else { const nr = { id: this.t === 'board_docs' || this.t === 'change_log' ? ++SEQ : uuid(), created_at: now(), updated_at: now(), ...r }; if (this.t === 'board_docs') nr.version = 1; T.push(nr); done.push(nr); emit(this.t, 'INSERT', nr, null); }
      }
      save(); return this.wantRows || this.one ? this.out(done) : { data: null, error: null, status: 201 };
    }
    if (this.kind === 'update') {
      const hit = T.filter((r) => this.match_(r));
      for (const r of hit) { const old = clone(r); Object.assign(r, clone(this.payload)); if ('updated_at' in r && !('updated_at' in this.payload)) r.updated_at = now(); if (this.t === 'board_docs') r.version = (r.version || 1) + 1; emit(this.t, 'UPDATE', r, old); }
      save(); return this.wantRows || this.one ? this.out(hit) : { data: null, error: null, status: 204 };
    }
    if (this.kind === 'delete') {
      const hit = T.filter((r) => this.match_(r)); DB[this.t] = T.filter((r) => !hit.includes(r)); hit.forEach((r) => emit(this.t, 'DELETE', null, r));
      save(); return this.wantRows ? this.out(hit) : { data: null, error: null, status: 204 };
    }
  }
}

// ---------- rpc ----------
const ok = (data) => ({ data, error: null });
const fail = (m) => ({ data: null, error: { message: m } });
function boardRow(owner, c, id) { return tbl('board_docs').find((x) => (x.owner_id || null) === (owner || null) && x.collection === c && x.doc_id === id); }
function touch(row, data) { const old = clone(row); row.data = data; row.version = (row.version || 1) + 1; row.updated_at = now(); emit('board_docs', 'UPDATE', row, old); }
const RPC = {
  board_merge({ p_owner, p_collection, p_doc, p_patch }) {
    let r = boardRow(p_owner, p_collection, p_doc);
    if (!r) { r = { id: ++SEQ, owner_id: p_owner || null, collection: p_collection, doc_id: p_doc, data: {}, version: 1, created_at: now(), updated_at: now() }; tbl('board_docs').push(r); emit('board_docs', 'INSERT', r, null); }
    const d = { ...(r.data || {}) }; Object.entries(p_patch || {}).forEach(([k, v]) => { if (v === null) delete d[k]; else d[k] = v; }); touch(r, d); save();
    // DEMO: stand in for Claude's hourly board check - a reply to Claude gets an answer a few seconds later
    const last = Array.isArray(d.msgs) && d.msgs[d.msgs.length - 1];
    if (p_collection === 'cards' && last && !last.peer && last.from !== 'claude' && d.needsClaude && !/^Marked (in)?complete/i.test(String(last.text || ''))) {
      setTimeout(() => { const rr = boardRow(p_owner, p_collection, p_doc); if (!rr) return; const dd = { ...rr.data }; const lm = (dd.msgs || [])[dd.msgs.length - 1]; if (!lm || lm.from === 'claude' || !dd.needsClaude) return;
        dd.msgs = [...dd.msgs, { from: 'claude', text: 'Example HQ: got it. In the real HQ, Claude picks this up on its next check (within the hour), does the work - drafts, Housecall Pro, supplier carts, notes - and answers here. Verified 1/1.', at: now() }]; dd.needsClaude = false; dd.updated = now(); touch(rr, dd); save(); }, 2500);
    }
    return ok(null);
  },
  board_give({ p_to, p_doc, p_data }) {
    const r = { id: ++SEQ, owner_id: p_to, collection: 'cards', doc_id: p_doc, data: { ...p_data, column: 'todo', needsClaude: false, givenBy: SESSION && SESSION.user.id }, version: 1, created_at: now(), updated_at: now() };
    tbl('board_docs').push(r); emit('board_docs', 'INSERT', r, null); save(); return ok(p_doc);
  },
  board_peer_msg({ p_card, p_text }) {
    const me = SESSION.user.id; const mine = boardRow(me, 'cards', p_card); if (!mine) return fail('card not found');
    let po, pd; const d = mine.data || {};
    if (d.originOwner && d.originCard) { po = d.originOwner; pd = d.originCard; }
    else if (d.givenToId) { po = d.givenToId; const c = tbl('board_docs').filter((x) => x.owner_id === po && x.collection === 'cards' && x.data && x.data.originCard === p_card); pd = c.length ? c[c.length - 1].doc_id : null; }
    else return fail('this card is not shared - use Give to first');
    const peer = boardRow(po, 'cards', pd); if (!peer) return fail('the other copy of this card is gone');
    const P = tbl('people'); const mn = ((P.find((p) => p.id === me) || {}).name || 'Me').split(' ')[0], pn = ((P.find((p) => p.id === po) || {}).name || '').split(' ')[0];
    const m = { from: 'person', peer: true, by: mn, to: pn, text: String(p_text).trim(), at: now() };
    touch(mine, { ...d, msgs: [...(d.msgs || []), m], updated: m.at, peerUnread: false });
    touch(peer, { ...peer.data, msgs: [...(peer.data.msgs || []), m], updated: m.at, peerUnread: true, peerFrom: mn });
    save(); demoToast(`Demo: in the real HQ, ${pn}'s phone gets a notification now.`); return ok({ ok: true, to: pn, peer_doc: pd });
  },
  complete_registration() { return ok(null); },
  search_chunks({ q, n }) { return ok(searchChunks(DB, q, n)); },
  undo_change() { demoToast('Demo: the change would be undone in the real HQ.'); return ok({ ok: true }); },
  undo_batch() { demoToast('Demo: the batch would be undone in the real HQ.'); return ok({ ok: true }); },
  monitor_series(args) { return ok(monitorSeries(DB, args)); },
  ts_send() { demoToast('Demo: the timesheet would be filed and sent to the bookkeeper.'); return ok({ ok: true }); },
  ts_mark_filed() { return ok({ ok: true }); },
  ts_bank_adjust() { return ok({ ok: true }); },
  ts_sick_adjust() { return ok({ ok: true }); },
};

// ---------- edge functions ----------
const FN = {
  ask(body) { const a = demoAnswer(DB, body || {}); return ok(a); },
  push(body) { if (body && body.test) demoToast('Demo: a test notification would go to your phone.'); return ok({ ok: true, sent: 0 }); },
  invite() { demoToast('Demo: invites are switched off in the example HQ.'); return ok({ ok: true }); },
  'ghl-action'(b) {
    if (b && b.ping) return ok({ configured: true });
    const r = b && b.id && tbl('board_docs').find((x) => x.collection === 'pipeactions' && x.doc_id === b.id);
    if (r) { setTimeout(() => { touch(r, { ...r.data, status: 'done', doneAt: now(), result: 'Demo - not sent to Go High Level' }); save(); }, 900); demoToast('Demo: in the real HQ this updates Go High Level right away.'); }
    return ok({ ok: true });
  },
  'hvac-poll'() { return ok({ ok: true, readings: 0 }); },
  'hvac-read'() { return ok({ ok: true }); },
  'ts-file'(b) {
    if (b && b.ping) return ok({ configured: true });
    if (b && b.id) { const t = tbl('timesheets').find((x) => x.id === b.id); if (t) { Object.assign(t, { status: 'filed', filed_at: now(), file_name: 'Timesheet (example).xlsx' }); save(); } demoToast('Demo: in the real HQ the Excel timesheet is saved to the bookkeeper\'s OneDrive folder.'); }
    return ok({ ok: true });
  },
};

// ---------- auth ----------
const SKEY = 'hq-demo-session';
let SESSION = null;
try { const s = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (s && s.user) SESSION = s; } catch (_) {}
if (!SESSION && !localStorage.getItem(SKEY + '-out')) SESSION = { user: { id: PEOPLE_IDS.owner, email: 'calvin@demo-hvac.example' }, access_token: 'demo', expires_at: 9999999999 };
const authL = new Set();
const setS = (s, ev) => { SESSION = s; try { if (s) { localStorage.setItem(SKEY, JSON.stringify(s)); localStorage.removeItem(SKEY + '-out'); } else { localStorage.removeItem(SKEY); localStorage.setItem(SKEY + '-out', '1'); } } catch (_) {} authL.forEach((f) => f(ev, s)); };
const userFor = (email) => { const p = tbl('people').find((x) => String(x.email).toLowerCase() === String(email || '').toLowerCase().trim()); return p ? { id: p.id, email: p.email } : null; };
const auth = {
  async getSession() { return ok({ session: SESSION }); },
  async getUser() { return ok({ user: SESSION ? SESSION.user : null }); },
  onAuthStateChange(fn) { authL.add(fn); setTimeout(() => fn('INITIAL_SESSION', SESSION), 0); return { data: { subscription: { unsubscribe: () => authL.delete(fn) } } }; },
  async signInWithPassword({ email }) { const u = userFor(email); if (!u) return fail('Demo: sign in as calvin@demo-hvac.example or jacob@demo-hvac.example (any password).'); setS({ user: u, access_token: 'demo', expires_at: 9999999999 }, 'SIGNED_IN'); return ok({ session: SESSION }); },
  async signOut() { setS(null, 'SIGNED_OUT'); return { error: null }; },
  async signUp() { return fail('Demo: sign-ups are switched off in the example HQ.'); },
  async resetPasswordForEmail() { return fail('Demo: no emails are sent from the example HQ.'); },
  async verifyOtp() { return fail('Demo: codes are switched off in the example HQ.'); },
  async updateUser() { return ok({ user: SESSION && SESSION.user }); },
};

// ---------- storage ----------
const PLACE = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="100%" height="100%" fill="#dbe4f5"/><text x="50%" y="50%" font-family="Arial" font-size="28" fill="#174fd0" text-anchor="middle">Example photo</text></svg>');
const storage = { from: () => ({
  async createSignedUrl() { return ok({ signedUrl: PLACE }); },
  async upload() { demoToast('Demo: files are not uploaded in the example HQ.'); return ok({ path: 'demo' }); },
  async download() { return fail('Demo: files are not stored in the example HQ.'); },
  getPublicUrl() { return { data: { publicUrl: PLACE } }; },
}) };

// ---------- toast ----------
export function demoToast(t) {
  let e = document.getElementById('hq-demo-toast');
  if (!e) { e = document.createElement('div'); e.id = 'hq-demo-toast'; e.style.cssText = 'position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);max-width:92vw;background:#141c2b;color:#fff;font:500 14px/1.35 Barlow,system-ui,sans-serif;padding:10px 14px;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);z-index:2147483646'; document.body.appendChild(e); }
  e.textContent = t; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => { e.hidden = true; }, 4200);
}
window.__hqDemoToast = demoToast;

export function createClient() {
  return {
    from: (t) => new Q(t),
    rpc: (n, args) => { const f = RPC[n]; let rg = null; const p = Promise.resolve().then(() => { const r = f ? f(args || {}) : ok(null); if (rg && Array.isArray(r.data)) return { ...r, data: r.data.slice(rg[0], rg[1] + 1) }; return r; }); const o = Object.assign(p, { single: () => o, maybeSingle: () => o, select: () => o, range: (a, b) => { rg = [a, b]; return o; }, limit: (k) => { rg = [0, k - 1]; return o; } }); return o; },
    functions: { invoke: async (n, o) => { const f = FN[n]; return f ? f((o && o.body) || {}) : ok({ ok: true }); } },
    auth, storage,
    channel(name) { const ch = { name, ls: [], on(type, filter, cb) { ch.ls.push({ table: filter && filter.table, cb }); return ch; }, subscribe(cb) { channels.add(ch); if (cb) setTimeout(() => cb('SUBSCRIBED'), 0); return ch; }, unsubscribe() { channels.delete(ch); return Promise.resolve('ok'); } }; return ch; },
    removeChannel(ch) { channels.delete(ch); return Promise.resolve('ok'); },
    removeAllChannels() { channels.clear(); return Promise.resolve([]); },
  };
}
