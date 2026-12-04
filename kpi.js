const TPL = `<style>

:root{
  
  --bg:#f4f6fa; --surface:#ffffff; --sunk:#eaeef6; --ink:#141c2b; --muted:#56637a; --line:#c8d1e2; --l-todo:#174fd0; --l-emails:#0f766e; --l-waiting:#c2680c; --l-doing:#6b4fc4; --l-done:#2b7a52;
  --accent:#174fd0; --accent-ink:#ffffff; --brand:#174fd0; --brand2:#f88312; --hot:#bf3b28; --warn:#b5660a; --ok:#2b7a52;
  --display:"Barlow Semi Condensed","Arial Narrow",Arial,sans-serif;
  --body:"Barlow",system-ui,-apple-system,"Segoe UI",sans-serif;
  --mono:"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace;
  --r:10px;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --bg:#0b1020; --surface:#161e33; --sunk:#1f2941; --ink:#e9eef8; --muted:#a3aec6; --line:#394666; --l-todo:#92abe8; --l-emails:#5eead4; --l-waiting:#fbbf85; --l-doing:#a68cff; --l-done:#63c493;
  --accent:#92abe8; --accent-ink:#0b1020; --brand:#92abe8; --brand2:#fbbf85; --hot:#f07360; --warn:#fbbf85; --ok:#63c493; color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#0b1020; --surface:#161e33; --sunk:#1f2941; --ink:#e9eef8; --muted:#a3aec6; --line:#394666; --l-todo:#92abe8; --l-emails:#5eead4; --l-waiting:#fbbf85; --l-doing:#a68cff; --l-done:#63c493;
  --accent:#92abe8; --accent-ink:#0b1020; --brand:#92abe8; --brand2:#fbbf85; --hot:#f07360; --warn:#fbbf85; --ok:#63c493; color-scheme:dark}
html,body{background:var(--bg);color:var(--ink)}
body{font-family:var(--body);font-size:15px;line-height:1.45;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:12px 40px}
.wrap{max-width:1480px;margin:0 auto;display:grid;gap:16px}

.top{display:grid;gap:16px;grid-template-columns:1fr}
@media (min-width:980px){.top{grid-template-columns:1.35fr 1fr;align-items:start}body{font-size:16px}.wrap{gap:20px}.today-grid{grid-template-columns:1.2fr 1fr}}
@media (min-width:1300px){body{padding-inline:28px}}

.brand{display:flex;align-items:center;gap:12px;min-width:0}
.brand img{display:block;height:44px;width:auto}
.brand .word-dark{display:none}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .brand .word{display:none}:root:not([data-theme="light"]) .brand .word-dark{display:block}}
:root[data-theme="dark"] .brand .word{display:none} :root[data-theme="dark"] .brand .word-dark{display:block}
@media (min-width:980px){.brand img{height:54px}}
.hdr-r{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:flex-end}
.views{display:inline-flex;background:var(--sunk);border:1px solid var(--line);border-radius:999px;padding:3px;gap:2px}
.view{border:0;background:transparent;border-radius:999px;padding:7px 16px;font-weight:700;font-family:var(--display);font-size:1rem;letter-spacing:.02em;cursor:pointer;color:var(--muted)}
.view[aria-selected="true"]{background:var(--brand);color:var(--accent-ink)}
.view .n{font-family:var(--mono);font-size:.75rem;margin-left:5px;opacity:.85}
.stripe{height:4px;border-radius:999px;background:linear-gradient(90deg,var(--brand) 0 70%,var(--brand2) 70% 100%)}
[hidden]{display:none!important}

.kpi-head{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between}
.kper-wrap{display:inline-flex;flex-wrap:wrap;gap:8px;align-items:center}
#kPerSel{max-width:100%}
#kPerSel option:disabled{color:var(--muted)}
.seg{display:inline-flex;flex-wrap:wrap;gap:2px;background:var(--sunk);border:1px solid var(--line);border-radius:999px;padding:3px}
.seg button{border:0;background:transparent;border-radius:999px;padding:6px 12px;font-weight:600;cursor:pointer;color:var(--muted);white-space:nowrap}
.seg button[aria-selected="true"]{background:var(--surface);color:var(--brand);box-shadow:0 1px 2px rgb(0 0 0 / .15)}
.takeaway{color:var(--muted);font-size:.95rem;margin:0}
.kpis{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}
@media (min-width:700px){.kpis{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (min-width:1100px){.kpis{grid-template-columns:repeat(6,minmax(0,1fr))}}
.kpi{background:var(--surface);border:1px solid var(--line);border-top:3px solid var(--brand);border-radius:var(--r);padding:12px 14px;display:grid;gap:4px;min-width:0}
.kpi.ok{border-top-color:var(--ok)} .kpi.warn{border-top-color:var(--warn)} .kpi.bad{border-top-color:var(--hot)}
.kpi .num{font-family:var(--display);font-weight:700;font-size:1.7rem;line-height:1.1;font-variant-numeric:tabular-nums;letter-spacing:.01em}
.kpi .sub{font-size:.78rem;color:var(--muted);overflow-wrap:anywhere}
.kgrid{display:grid;gap:14px;grid-template-columns:1fr}
@media (min-width:980px){.kgrid{grid-template-columns:1fr 1fr}}
.tblwrap{overflow:auto;max-height:26rem;border:1px solid var(--line);border-radius:8px}
table.kt{width:100%;border-collapse:collapse;font-size:.9rem;font-variant-numeric:tabular-nums}
.kt th,.kt td{text-align:left;padding:7px 10px;border-top:1px solid var(--line);white-space:nowrap}
.kt thead th{position:sticky;top:0;background:var(--sunk);border-top:0;font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.kt .num{text-align:right}
@media (max-width:600px){table.kt{font-size:.82rem}.kt th,.kt td{padding:6px 7px}.brand img{height:40px}}
.kt tr.click{cursor:pointer} .kt tr.sel td{background:color-mix(in srgb,var(--brand) 10%,transparent)}
.kt .flag{color:var(--warn);font-size:.8rem}
.st{font-size:.72rem;padding:1px 8px;border-radius:999px;border:1px solid currentColor}
.st-won{color:var(--ok)} .st-pending{color:var(--warn)} .st-lost{color:var(--hot)}
.kdetail dl{display:grid;grid-template-columns:max-content 1fr;gap:4px 16px;margin:0;font-variant-numeric:tabular-nums}
.kdetail dt{color:var(--muted);font-size:.82rem} .kdetail dd{margin:0}
.src{font-size:.78rem;color:var(--muted)}
.src a{color:var(--accent)}
h1,h2,h3{font-family:var(--display);font-weight:700;margin:0;text-wrap:balance;letter-spacing:.01em}
h1{font-size:1.6rem} h2{font-size:1.15rem} h3{font-size:1.02rem;font-weight:600}
.label{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:600}
.mono{font-family:var(--mono);font-variant-numeric:tabular-nums}
header{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:baseline;justify-content:space-between}
.sync{font-size:.8rem;color:var(--muted)}
.sync b{color:var(--ink);font-weight:600}
.panel{background:var(--surface);border:1px solid var(--line);border-top:3px solid var(--pc,var(--accent));border-radius:var(--r);padding:14px 16px;display:grid;gap:10px;min-width:0}
.today-grid{display:grid;gap:14px;grid-template-columns:1fr}
@media (min-width:820px){.today-grid{grid-template-columns:1.2fr 1fr}}
.lines{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.lines li{display:grid;grid-template-columns:auto 1fr;gap:8px;align-items:start;min-width:0}
.pill{font-size:.68rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;padding:2px 7px;border-radius:999px;border:1px solid currentColor;white-space:nowrap;line-height:1.5}
.lv-urgent{color:var(--hot)} .lv-warn{color:var(--warn)} .lv-ok{color:var(--ok)} .lv-info{color:var(--accent)}
.sched li{grid-template-columns:4.6em 1fr}
.sched .t{color:var(--muted)}
.sched li.empty{grid-template-columns:1fr}
.empty{color:var(--muted);font-size:.9rem}
textarea,input,select,button{font:inherit;color:inherit}
textarea{width:100%;min-height:68px;resize:vertical;background:var(--sunk);border:1px solid var(--line);border-radius:8px;padding:10px 12px;box-sizing:border-box}
textarea:focus-visible,button:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.btn{text-decoration:none;display:inline-block;border:1px solid var(--line);background:var(--surface);border-radius:8px;padding:8px 14px;cursor:pointer;font-weight:600}
.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.btn:disabled{opacity:.5;cursor:default}
.hint{font-size:.8rem;color:var(--muted)}
.answer{background:var(--sunk);border-radius:8px;padding:10px 12px;white-space:pre-wrap;min-width:0;overflow-wrap:anywhere}
.tabs{display:flex;gap:6px;overflow-x:auto}
.tab{flex:1 0 auto;border:1px solid var(--line);background:var(--surface);border-radius:999px;padding:7px 12px;font-weight:600;cursor:pointer;white-space:nowrap}
.tab{--lc:var(--l-todo)} .tab-emails{--lc:var(--l-emails)} .tab-waiting{--lc:var(--l-waiting)} .tab-doing{--lc:var(--l-doing)} .tab-done{--lc:var(--l-done)}
.tab{border-color:color-mix(in srgb,var(--lc) 45%,var(--line));color:var(--lc)}
.tab[aria-selected="true"]{background:var(--lc);color:var(--bg);border-color:var(--lc)}
.tab .n{font-family:var(--mono);font-size:.8rem;opacity:.8;margin-left:4px}
.lanes{display:grid;gap:14px;grid-template-columns:1fr}
@media (min-width:980px){.tabs{display:none}.lanes{grid-template-columns:repeat(5,minmax(0,1fr))}.lane[hidden]{display:grid!important}}
.lane{display:grid;gap:10px;align-content:start;min-width:0;--lc:var(--l-todo);background:color-mix(in srgb,var(--lc) 9%,var(--bg));border:1px solid color-mix(in srgb,var(--lc) 35%,var(--line));border-top:4px solid var(--lc);border-radius:var(--r);padding:10px}
.lane-emails{--lc:var(--l-emails)} .lane-waiting{--lc:var(--l-waiting)} .lane-doing{--lc:var(--l-doing)} .lane-done{--lc:var(--l-done)}
.lane-h h2{color:var(--lc)}
.lane-h .hint{background:color-mix(in srgb,var(--lc) 18%,transparent);color:var(--lc);border-radius:999px;padding:1px 9px;font-weight:600}
.lane-h{display:flex;justify-content:space-between;align-items:baseline}
.card{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--lc,var(--accent));border-radius:var(--r);padding:12px 14px;box-shadow:0 1px 2px rgb(0 0 0 / .18);display:grid;gap:8px;min-width:0}
.card.urgent{border-left-color:var(--hot)}
.card.done{opacity:.75}
.card.flash{box-shadow:0 0 0 2px var(--accent)}
.card-top{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}
.card-top{flex-wrap:wrap}
.card h3{min-width:0;flex:1 1 14ch;overflow-wrap:break-word}
.card-top .chip{white-space:normal;overflow-wrap:anywhere;max-width:100%;flex:0 1 auto}
.chip{font-family:var(--mono);font-size:.72rem;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:1px 6px;white-space:nowrap}
.detail{color:var(--muted);font-size:.92rem;white-space:pre-wrap;overflow-wrap:anywhere}
.thread{display:grid;gap:6px;border-top:1px dashed var(--line);padding-top:8px}
.msg{font-size:.9rem;overflow-wrap:anywhere}
.msg .who{font-weight:600;margin-right:6px}
.msg.claude .who{color:var(--accent)}
.msg .when{font-family:var(--mono);font-size:.7rem;color:var(--muted);margin-left:6px}
.waiting{font-size:.78rem;color:var(--warn);font-weight:600}
details>summary{cursor:pointer;font-weight:600;font-size:.88rem;color:var(--accent);list-style:none}
details>summary::-webkit-details-marker{display:none}
.mini{display:grid;gap:8px;margin-top:8px}
select{background:var(--sunk);border:1px solid var(--line);border-radius:8px;padding:7px 10px}
.convo{display:grid;gap:8px;max-height:46vh;overflow-y:auto;background:var(--sunk);border-radius:8px;padding:10px 12px}
.convo .msg{font-size:.95rem;white-space:pre-wrap}
.talk{font-size:1.15rem;padding:16px;width:100%;font-family:var(--display);letter-spacing:.02em}
.talk.on{background:var(--hot);border-color:var(--hot)}
.colh{cursor:pointer;user-select:none}
.colbtn{background:none;border:1px solid var(--line);border-radius:8px;width:34px;height:30px;display:inline-grid;place-items:center;cursor:pointer;color:var(--muted);padding:0}
.chev{width:9px;height:9px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translate(-2px,-2px);transition:transform .15s}
.colbtn[aria-expanded="false"] .chev{transform:rotate(-45deg)}
.talkb,.lanecards{display:grid;gap:10px}
.notice{border:1px solid var(--warn);color:var(--warn);border-radius:8px;padding:8px 12px;font-size:.88rem}
.sum{font-size:.95rem;overflow-wrap:anywhere;white-space:pre-wrap}
.sum.auto{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;color:var(--muted)}
.next{border:1px solid color-mix(in srgb,var(--warn) 55%,var(--line));background:color-mix(in srgb,var(--warn) 10%,transparent);border-radius:8px;padding:7px 10px;font-size:.92rem;overflow-wrap:anywhere}
.next .label{color:var(--warn);margin-right:6px}
.draft{border:1px solid color-mix(in srgb,var(--l-emails) 55%,var(--line));background:color-mix(in srgb,var(--l-emails) 10%,transparent);border-radius:8px;padding:8px 10px;font-size:.9rem;white-space:pre-wrap;overflow-wrap:anywhere;max-height:30vh;overflow-y:auto}
.btn.send{background:var(--l-emails);border-color:var(--l-emails);color:#fff}
.btn.olk{border-color:var(--brand);color:var(--brand)}
.btn.done-btn{border-color:var(--l-done);color:var(--l-done)}
.sent{font-size:.78rem;color:var(--ok);font-weight:600}
.more{display:grid;gap:8px;margin-top:8px}
@media (prefers-reduced-motion:no-preference){.card{transition:box-shadow .3s}}
#pane-maint,#maintHost{min-width:0;max-width:100%}
</style><style>#pane-kpi,#kMain,#kCost,#pane-kpi .panel,.kc-body{min-width:0;max-width:100%}.kc-body[hidden]{display:none!important}</style><style>:host{display:block;min-width:0;max-width:100%}#pane-kpi{display:block}</style>
<div id="pane-kpi">
    <div class="wrap" style="padding:0">
      <div class="kpi-head">
        <div class="seg" role="tablist" aria-label="Department" id="kTabs">
          <button role="tab" data-tab="all" aria-selected="true">Overall</button><button role="tab" data-tab="installation">Installation</button><button role="tab" data-tab="service">Service</button><button role="tab" data-tab="maintenance">Maintenance</button><button role="tab" data-tab="costing">Job costing</button>
        </div>
        <div class="kper-wrap" id="kPerWrap">
        <div class="seg" role="tablist" aria-label="Period" id="kPer">
          <button role="tab" data-mode="month">Month</button><button role="tab" data-mode="quarter">Quarter</button><button role="tab" data-mode="ytd" aria-selected="true">YTD</button>
        </div>
        <select id="kPerSel" aria-label="Choose month or quarter" hidden></select>
        </div>
      </div>
      <p class="takeaway" id="kTake">Loading KPIs…</p>
      <div id="kMain">
        <section class="kpis" aria-label="Key metrics">
          <div class="kpi" id="k-rev"><div class="label">Revenue (QuickBooks)</div><div class="num">—</div><div class="sub"></div></div>
          <div class="kpi" id="k-gross"><div class="label">Gross margin</div><div class="num">—</div><div class="sub"></div></div>
          <div class="kpi" id="k-net"><div class="label">Net margin</div><div class="num">—</div><div class="sub"></div></div>
          <div class="kpi" id="k-ticket"><div class="label">Average ticket</div><div class="num">—</div><div class="sub"></div></div>
          <div class="kpi" id="k-jobs"><div class="label">Jobs completed</div><div class="num">—</div><div class="sub"></div></div>
          <div class="kpi" id="k-close"><div class="label" id="k-close-l">Close ratio</div><div class="num">—</div><div class="sub"></div></div>
        </section>
        <p class="src">Revenue, gross and net come from the QuickBooks P&amp;L by Class. Field payroll (wages, EI, CPP) is booked in QuickBooks as an expense; until the bookkeepers move it, the dashboard moves each department's field payroll into cost of sales so gross margins include direct labour, and moves owner dividends to Administration. Company net is unchanged by that move. Revenue matches the QuickBooks P&L exactly (Jun-Sep 263,053). Progress invoicing is off, so each Housecall Pro invoice reaches QuickBooks at its own amount and month. The only other change is a 2,000 dividend dated Aug 31 in QuickBooks that was sent Sep 1 (counted in September). Department net = the department's own profit after direct labour, minus its share of overhead (Administration and unclassed costs), shared by each department's revenue; the three departments add up to company net. Ticket, jobs and close ratio come from Housecall Pro; a rebate claim is folded into the homeowner's job, so one consultation is one ticket.</p>
        <section class="panel" style="--pc:var(--brand2)" id="kWipP"><h2 id="kWipT">Work in progress</h2><div class="hint"><b id="kWipNet">—</b> <span id="kWipLine"></span></div><div class="hint">Jobs open at the last close. Costs = Housecall Pro job inputs (before GST) plus labour hours worked up to the close at the burdened rate. Billed = what QuickBooks booked to the customer by the close, rebate claims included. Billed ahead: part of the revenue above pays for work still to come. Costs ahead: profit is understated until the job is invoiced.</div>
          <div class="tblwrap"><table class="kt"><thead><tr><th>Job</th><th class="num">Spent</th><th class="num">Billed</th><th class="num">Difference</th><th>Status</th></tr></thead><tbody id="kWip"></tbody></table></div></section>
        <div class="kgrid">
          <section class="panel" style="--pc:var(--brand)"><h2 id="kJobsT">Jobs behind the average ticket</h2><div class="hint">Completed in the period, rebate claim included.</div>
            <div class="tblwrap"><table class="kt"><thead><tr><th>Completed</th><th>Job</th><th>Customer</th><th class="num">Ticket</th><th class="num">Rebate claim</th><th>Lead source</th></tr></thead><tbody id="kJobs"></tbody></table></div></section>
          <section class="panel" style="--pc:var(--brand2)"><h2 id="kEstT">Estimates behind the close ratio</h2><div class="hint">One estimate = one opportunity (its options count once). Open more than 30 days counts as lost.</div>
            <div class="tblwrap"><table class="kt"><thead><tr><th>Estimate</th><th>Created</th><th>Customer</th><th class="num">Top option</th><th>Result</th></tr></thead><tbody id="kEst"></tbody></table></div></section>
        </div>
        <section class="panel" style="--pc:var(--brand)"><h2>Lead source performance</h2><div class="hint">Jobs and ticket value by the job's lead source. Most jobs have no lead source set yet. Cost per lead stays off until ad spend is tracked.</div>
          <div class="tblwrap"><table class="kt"><thead><tr><th>Lead source</th><th class="num">Jobs</th><th class="num">Ticket value</th></tr></thead><tbody id="kLeads"></tbody></table></div></section>
      </div>
      <div id="kCost" hidden>
        <p class="src" id="kCostNote"></p>
        <section class="panel" style="--pc:var(--brand)"><h2>Job costing</h2><div class="hint">All amounts before GST, same basis as the Master Business Plan JCC: revenue = customer invoices before GST plus any rebate claim; materials and subs = Housecall Pro job inputs divided by 1.05. Costs as logged in Housecall Pro (job-input materials, subs and other; labour = Housecall Pro hours x burdened cost per hour: Calvin $44.47, Jacob $29.87). Tap a row for its breakdown.</div>
          <div class="tblwrap" style="max-height:34rem"><table class="kt"><thead><tr><th>Class</th><th>Job</th><th>Customer</th><th>Completed</th><th class="num">Revenue</th><th class="num">Cost</th><th class="num">Gross profit</th><th class="num">Margin</th><th>Check</th></tr></thead><tbody id="kCostBody"></tbody></table></div></section>
        <section class="panel kdetail" style="--pc:var(--brand2)" id="kDetail" hidden><h2 id="kdT">—</h2><dl id="kdL"></dl></section>
      </div>
      <p class="src" id="kSrc"></p>
    </div>
  </div>`;
function mountKpi(host, db) {
  const R = host.shadowRoot || host.attachShadow({ mode: "open" });
  R.innerHTML = TPL;
  const offs = [];
  const $ = (s) => R.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const fmtTime = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d)) return "";
    const old = Math.abs(Date.now() - d) > 6 * 864e5;
    return d.toLocaleString([], old ? { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" } : { weekday: "short", hour: "numeric", minute: "2-digit" });
  };
  const KPI_DASH = "https://claude.ai/";
  const K = { projects: null, estimates: null, financials: null, wip: null };
  let kTab = "all", kPeriod = "ytd", kSel = null;
  try {
    kTab = localStorage.getItem("hb-ktab") || "all";
    kPeriod = localStorage.getItem("hb-kper") || "ytd";
  } catch (e) {
  }
  const TARGETS = { all: { net: 0.18, close: 0.45 }, installation: { gross: 0.42, net: 0.12, close: 0.45 }, service: { gross: 0.55, net: 0.18, close: 0.45 }, maintenance: { gross: 0.65, net: 0.25 } };
  const FY_MONTHS = ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12", "2027-01", "2027-02", "2027-03", "2027-04", "2027-05"];
  const QUARTERS = [["q1", "Q1", "Jun–Aug", 0], ["q2", "Q2", "Sep–Nov", 3], ["q3", "Q3", "Dec–Feb", 6], ["q4", "Q4", "Mar–May", 9]];
  const monthName = (ym, short) => (new Date(ym + "-01T00:00:00Z")).toLocaleDateString("en-CA", short ? { month: "short", timeZone: "UTC" } : { month: "long", year: "numeric", timeZone: "UTC" });
  const modeOf = (p) => /^\d{4}-\d{2}$/.test(p) ? "month" : /^q[1-4]$/.test(p) ? "quarter" : "ytd";
  const kAvail = () => {
    const s = {};
    (K.financials && K.financials.rows || []).forEach((f) => {
      s[f.period] = true;
    });
    return s;
  };
  const kLatest = (mode) => {
    const a = kAvail();
    let last = null;
    (mode === "month" ? FY_MONTHS : QUARTERS.map((q) => q[0])).forEach((p) => {
      if (a[p]) last = p;
    });
    return last;
  };
  function periodLabel(p) {
    const mode = modeOf(p);
    if (mode === "month") return monthName(p);
    if (mode === "quarter") {
      const q = QUARTERS.find((x) => x[0] === p);
      const r = (K.financials && K.financials.rows || []).find((f) => f.period === p && f.dept === "all");
      const partial = r && r.date_to && r.date_to.slice(0, 7) !== FY_MONTHS[q[3] + 2];
      return q[1] + " (" + q[2] + ")" + (partial ? " through " + monthName(r.date_to.slice(0, 7), true) : "");
    }
    return "fiscal year through the closed month";
  }
  function kSetPeriod(p) {
    kPeriod = p;
    try {
      localStorage.setItem("hb-kper", kPeriod);
    } catch (_) {
    }
    kDraw();
  }
  function kPerControls() {
    const mode = modeOf(kPeriod), a = kAvail(), sel = $("#kPerSel");
    R.querySelectorAll("#kPer [data-mode]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.mode === mode)));
    sel.hidden = mode === "ytd";
    if (mode === "ytd") return;
    const opts = mode === "month" ? FY_MONTHS.map((p) => [p, monthName(p)]) : QUARTERS.map((q) => [q[0], a[q[0]] ? periodLabel(q[0]) : q[1] + " (" + q[2] + ")"]);
    sel.replaceChildren(...opts.map((o) => {
      const op = document.createElement("option");
      op.value = o[0];
      op.textContent = o[1] + (a[o[0]] ? "" : " — not closed yet");
      op.disabled = !a[o[0]];
      op.selected = o[0] === kPeriod;
      return op;
    }));
  }
  R.addEventListener("change", (e) => {
    if (e.target && e.target.id === "kPerSel" && e.target.value) kSetPeriod(e.target.value);
  });
  const closedLabel = (d) => d ? (new Date(d + "T00:00:00Z")).toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : "";
  const DEPT_LABEL = { all: "All departments", installation: "Installation", service: "Service", maintenance: "Maintenance" };
  const CLASS_CODE = { installation: "I", service: "S", maintenance: "M" };
  const money = (v) => v == null || isNaN(v) ? "—" : new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(v);
  const compact = (v) => v == null || isNaN(v) ? "—" : "$" + new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(v);
  const pct = (v) => v == null || isNaN(v) ? "—" : (v * 100).toFixed(1) + "%";
  const hrs = (v) => (Number(v) || 0).toFixed(1) + " h";
  const dshort = (s) => {
    if (!s) return "";
    const d = new Date(s + "T00:00:00Z");
    return isNaN(d) ? s : d.toLocaleDateString("en-CA", { month: "short", day: "numeric", timeZone: "UTC" });
  };
  const rag = (v, t) => v == null || t == null ? null : v >= t ? "ok" : v >= t * 0.9 ? "warn" : "bad";
  R.addEventListener("click", (e) => {
    const t = e.target.closest("#kTabs [data-tab]");
    if (t) {
      kTab = t.dataset.tab;
      try {
        localStorage.setItem("hb-ktab", kTab);
      } catch (_) {
      }
      kDraw();
      return;
    }
    const p = e.target.closest("#kPer [data-mode]");
    if (p) {
      const mode = p.dataset.mode;
      if (mode === "ytd") {
        kSetPeriod("ytd");
        return;
      }
      if (modeOf(kPeriod) === mode) return;
      const lp = kLatest(mode);
      if (lp) kSetPeriod(lp);
      return;
    }
    const r = e.target.closest("#kCostBody tr[data-key]");
    if (r) {
      kSel = r.dataset.key;
      kDraw();
    }
  });
  R.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const r = e.target.closest && e.target.closest("#kCostBody tr[data-key]");
    if (r) {
      e.preventDefault();
      kSel = r.dataset.key;
      kDraw();
    }
  });
  function kpiCalc(projects, estimates, financials) {
    const out = [];
    for (const period of [...new Set(financials.map((f) => f.period))]) {
      const all = financials.find((f) => f.period === period && f.dept === "all");
      if (!all) continue;
      const start = all.date_from, end = all.date_to;
      for (const dept of ["all", "installation", "service", "maintenance"]) {
        const f = financials.find((x) => x.period === period && x.dept === dept) || {};
        const pj = projects.filter((p) => p.completed >= start && p.completed <= end && Number(p.gross) > 0 && (dept === "all" || p.dept === dept));
        const gross = pj.reduce((s, p) => s + Number(p.gross), 0);
        const es = estimates.filter((e) => e.created >= start && e.created <= end && (dept === "all" || e.dept === dept));
        const won = es.filter((e) => e.result === "won").length, lost = es.filter((e) => String(e.result).startsWith("lost")).length;
        const days = (Date.parse(end) - Date.parse(start)) / 864e5 + 1;
        out.push({ key: dept + "/" + period, dept, period, revenue: f.income, gross_pct: (() => {
          const jp = projects.filter((p) => p.completed >= start && p.completed <= end && (dept === "all" || p.dept === dept));
          const ww = (K.wip && K.wip.rows || []).filter((w) => w.as_of >= start && w.as_of <= end && (dept === "all" || w.dept === dept));
          let rv = 0, cs = 0;
          jp.forEach((p) => {
            rv += Number(p.gross);
            cs += Math.round(Number(p.materials) / 1.05 * 100) / 100 + Math.round(Number(p.other_cost) / 1.05 * 100) / 100 + Number(p.labour);
          });
          ww.forEach((w) => {
            rv += Number(w.billed_to_date);
            cs += Number(w.cost_to_date);
          });
          return rv ? (rv - cs) / rv : null;
        })(), books_gross_pct: f.income ? (f.gross_adj != null ? f.gross_adj : f.gross) / f.income : null, labour_in: f.labour != null, net_pct: (() => {
          const nf = (x) => x == null || x.net == null && x.net_adj == null ? null : Number(x.net_adj != null ? x.net_adj : x.net);
          if (!f.income) return null;
          if (dept === "all") return nf(f) / f.income;
          const adm = financials.find((x) => x.period === period && x.dept === "administration"), ns = financials.find((x) => x.period === period && x.dept === "not_specified");
          const zero = financials.filter((x) => x.period === period && ["installation", "service", "maintenance"].includes(x.dept) && !x.income).reduce((s, x) => s + (nf(x) || 0), 0);
          const pool = (nf(adm) || 0) + (nf(ns) || 0) + zero;
          return (nf(f) + pool * f.income / all.income) / f.income;
        })(), avg_ticket: pj.length ? gross / pj.length : null, jobs: pj.length, won, opps: won + lost, pending: es.filter((e) => e.result === "pending").length, close_pct: won + lost ? won / (won + lost) : null, agreements: 0, annual_pace: period === "ytd" && f.income != null ? f.income / days * 365 : null, start, end });
      }
    }
    return out;
  }
  function costCalc(p) {
    const gross = Number(p.gross), mat = Math.round(Number(p.materials) / 1.05 * 100) / 100, oth = Math.round(Number(p.other_cost) / 1.05 * 100) / 100, cost = mat + Number(p.labour) + oth;
    const gp = gross - cost, margin = gross > 0 ? gp / gross : null;
    let flag = "";
    if (p.dept === "installation" && gross > 1e3 && Number(p.materials) === 0 && Number(p.other_cost) === 0) flag = "costs not logged yet";
    else if (margin != null && margin > 0.8 && gross > 1e3) flag = "costs not logged yet";
    else if (gross <= 0) flag = "no charge";
    else if (margin != null && margin < 0) flag = "below cost";
    return { revenue: gross, mat, oth, cost, gp, margin, flag };
  }
  const td = (t, cls) => {
    const d = document.createElement("td");
    d.textContent = t;
    if (cls) d.className = cls;
    return d;
  };
  function setK(id, num, sub, cls) {
    const el = R.getElementById(id);
    el.classList.remove("ok", "warn", "bad");
    if (cls) el.classList.add(cls);
    el.querySelector(".num").textContent = num;
    el.querySelector(".sub").textContent = sub;
  }
  function kWipDraw(dept, asOf) {
    const W = K.wip && K.wip.rows || [];
    const rows = W.filter((w) => dept === "all" || w.dept === dept).sort((a, b) => a.wip - b.wip);
    const sum = (f) => Math.round(rows.reduce((s, w) => s + Number(w[f]), 0) * 100) / 100;
    const wip = sum("wip"), asof = rows[0] && rows[0].as_of || W[0] && W[0].as_of || asOf;
    $("#kWipP").hidden = !K.wip;
    $("#kWipT").textContent = "Work in progress at " + (asof ? closedLabel(asof) : "the last close") + (dept !== "all" ? " — " + DEPT_LABEL[dept] : "");
    if (!rows.length) {
      $("#kWipNet").textContent = "None";
      $("#kWipLine").textContent = "no open jobs at the close";
    } else {
      $("#kWipNet").textContent = (Math.abs(wip) >= 1e4 ? compact(Math.abs(wip)) : money(Math.abs(wip))) + (wip < 0 ? " billed ahead of costs" : " of costs not yet billed");
      $("#kWipLine").textContent = "· " + rows.length + " open job" + (rows.length === 1 ? "" : "s") + ": " + money(sum("cost_to_date")) + " spent, " + money(sum("billed_to_date")) + " billed";
    }
    $("#kWip").replaceChildren(...rows.map((w) => {
      const tr = document.createElement("tr");
      tr.append(td(w.key.replace("-", ", ") + " " + String(w.customer).split(" ").pop()), td(money(Number(w.cost_to_date)), "num"), td(money(Number(w.billed_to_date)), "num"), td(money(Number(w.wip)), "num"), td(w.status_at_close));
      return tr;
    }));
  }
  function kDraw() {
    R.querySelectorAll("#kTabs [data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === kTab)));
    if (K.financials) {
      const a = kAvail();
      if (kPeriod === "mtd" || kPeriod === "qtd") kPeriod = kLatest(kPeriod === "mtd" ? "month" : "quarter") || "ytd";
      else if (kPeriod !== "ytd" && !a[kPeriod]) kPeriod = "ytd";
    }
    kPerControls();
    const costing = kTab === "costing";
    $("#kMain").hidden = costing;
    $("#kCost").hidden = !costing;
    $("#kPerWrap").hidden = costing;
    const pr = K.projects, es = K.estimates, fin = K.financials;
    if (!pr || !es || !fin) {
      $("#kTake").textContent = db || !dbTried ? "Loading KPIs…" : "KPIs need the board's data. Open it from the Claude app while signed in.";
      return;
    }
    const P = pr.rows || [], E = es.rows || [], F = fin.rows || [];
    const asOf = F.length ? F.reduce((m, f) => f.date_to > m ? f.date_to : m, "") : "";
    const upd = [pr, es, fin].map((x) => x.updated && x.updated.at).filter(Boolean).sort().pop();
    $("#kSrc").innerHTML = `Through <b>${esc(closedLabel(asOf))}</b> (last closed month); refreshed monthly after month-end reporting, last ${esc(fmtTime(upd))}, by the Finance &amp; KPIs task from Housecall Pro and QuickBooks (read-only). <a href="${KPI_DASH}" target="_blank" rel="noopener">Open the full KPI dashboard</a> for every number's source rows.`;
    if (costing) {
      const cut = asOf;
      $("#kTake").textContent = "Job costing for jobs completed through " + closedLabel(cut) + ", the last closed month.";
      $("#kCostNote").textContent = "The KPIs refresh only after the bookkeepers close a month and send the monthly reports, so every number here is final. Jobs flagged 'costs not logged yet' have no materials or an unlikely margin, so their profit is not real yet.";
      const fyStart = (F.find((f) => f.period === "ytd" && f.dept === "all") || {}).date_from || "2026-06-01";
      const rows = P.filter((p2) => p2.completed >= fyStart && p2.completed <= cut).sort((a, b) => a.completed < b.completed ? 1 : -1);
      const body = $("#kCostBody");
      body.replaceChildren(...rows.map((p2) => {
        const c = costCalc(p2);
        const tr = document.createElement("tr");
        tr.dataset.key = p2.id;
        tr.tabIndex = 0;
        tr.className = "click" + (kSel === p2.id ? " sel" : "");
        tr.append(td(CLASS_CODE[p2.dept] || "?"), td(p2.job), td(p2.customer), td(dshort(p2.completed)), td(money(c.revenue), "num"), td(money(c.cost), "num"), td(money(c.gp), "num"), td(pct(c.margin), "num"));
        const f = td(c.flag);
        if (c.flag) f.className = "flag";
        tr.append(f);
        return tr;
      }));
      const p = kSel && P.find((x) => x.id === kSel);
      $("#kDetail").hidden = !p;
      if (p) {
        const c = costCalc(p);
        $("#kdT").textContent = p.job + " – " + p.customer;
        const dl = $("#kdL");
        dl.replaceChildren();
        [["Revenue before GST + rebate claim", money(c.revenue)], ["Rebate claim", money(Number(p.rebate_claim))], ["Materials", money(c.mat)], ["Labour (burdened rate)", money(Number(p.labour))], ["Subs and other", money(c.oth)], ["Gross profit", money(c.gp)], ["Margin", pct(c.margin)], ["Labour hours, total", hrs(p.hours)], ["Calvin hours", hrs(p.calvin_hours)], ["Calvin labour cost", money(Number(p.calvin_labour))], ["Jacob hours", hrs(p.jacob_hours)], ["Jacob labour cost", money(Number(p.jacob_labour))], ["HCP jobs", p.segments || ""], ["Claim jobs", p.claim_jobs || "none"]].forEach(([a, b]) => {
          const dt = document.createElement("dt");
          dt.textContent = a;
          const dd = document.createElement("dd");
          dd.textContent = b;
          dl.append(dt, dd);
        });
      }
      return;
    }
    const dept = kTab, r = kpiCalc(P, E, F).find((x) => x.key === dept + "/" + kPeriod) || {}, tg = TARGETS[dept] || {};
    setK("k-rev", compact(r.revenue), r.revenue == null ? "QuickBooks month figures pending" : kPeriod === "ytd" && dept === "all" ? "annual pace " + compact(r.annual_pace) + " vs $3M" : periodLabel(kPeriod));
    setK("k-gross", pct(r.gross_pct), "job costing (= MBP JCC, incl. jobs in progress) · books " + pct(r.books_gross_pct) + (tg.gross ? " · target " + pct(tg.gross) : ""));
    if (r.net_pct != null) setK("k-net", pct(r.net_pct), (dept === "all" ? "after all overhead" : "after its share of overhead") + " · target " + pct(tg.net), rag(r.net_pct, tg.net));
    else setK("k-net", "—", "needs payroll by department");
    setK("k-ticket", money(r.avg_ticket), "one consultation = one ticket");
    setK("k-jobs", r.jobs == null ? "—" : String(r.jobs), periodLabel(kPeriod));
    if (dept === "maintenance") {
      $("#k-close-l").textContent = "Maintenance agreements";
      setK("k-close", String(r.agreements || 0), "no agreements yet");
    } else {
      $("#k-close-l").textContent = "Close ratio";
      setK("k-close", pct(r.close_pct), (r.opps ? r.won + " won of " + r.opps + " opportunities" : "no decided opportunities") + (r.pending ? " · " + r.pending + " pending" : "") + " · target 45%", rag(r.close_pct, tg.close || 0.45));
    }
    $("#kTake").textContent = "Through " + closedLabel(asOf) + " (last month closed by the bookkeepers). " + DEPT_LABEL[dept] + ", " + periodLabel(kPeriod) + ": " + (r.jobs || 0) + " jobs at " + money(r.avg_ticket) + " average ticket" + (r.close_pct != null && dept !== "maintenance" ? ", closing " + pct(r.close_pct) + " of opportunities." : ".");
    kWipDraw(dept, asOf);
    const start = r.start;
    if (start) {
      const end = r.end;
      const rows = P.filter((p) => p.completed >= start && p.completed <= end && Number(p.gross) > 0 && (dept === "all" || p.dept === dept)).sort((a, b) => a.completed < b.completed ? 1 : -1);
      $("#kJobsT").textContent = "Jobs behind the average ticket" + (dept !== "all" ? " — " + DEPT_LABEL[dept] : "");
      $("#kJobs").replaceChildren(...rows.map((p) => {
        const tr = document.createElement("tr");
        tr.append(td(dshort(p.completed)), td(p.job), td(p.customer), td(money(Number(p.gross)), "num"), td(Number(p.rebate_claim) ? money(Number(p.rebate_claim)) : "", "num"), td(p.lead_source || ""));
        return tr;
      }));
      const er = E.filter((e) => e.created >= start && e.created <= end && (dept === "all" || e.dept === dept)).sort((a, b) => a.created < b.created ? 1 : -1);
      $("#kEstT").textContent = "Estimates behind the close ratio" + (dept !== "all" ? " — " + DEPT_LABEL[dept] : "");
      $("#kEst").replaceChildren(...er.map((e) => {
        const tr = document.createElement("tr");
        tr.append(td(e.estimate), td(dshort(e.created)), td(e.customer), td(money(Number(e.value)), "num"));
        const c = td("");
        const s = document.createElement("span");
        const k = e.result === "won" ? "won" : e.result === "pending" ? "pending" : "lost";
        s.className = "st st-" + k;
        s.textContent = e.result;
        c.append(s);
        tr.append(c);
        return tr;
      }));
      const m = {};
      rows.forEach((p) => {
        const k = p.lead_source || "Unknown";
        m[k] = m[k] || { jobs: 0, gross: 0 };
        m[k].jobs++;
        m[k].gross += Number(p.gross);
      });
      $("#kLeads").replaceChildren(...Object.keys(m).sort((a, b) => m[b].gross - m[a].gross).map((k) => {
        const tr = document.createElement("tr");
        tr.append(td(k), td(String(m[k].jobs), "num"), td(money(m[k].gross), "num"));
        return tr;
      }));
    }
  }
  R.querySelectorAll("#pane-kpi section.panel").forEach(function(sec, i) {
    if (sec.id === "kDetail" || sec.dataset.kc) return;
    var h = sec.querySelector(":scope > h2");
    if (!h) return;
    sec.dataset.kc = "1";
    var body = document.createElement("div");
    body.className = "kc-body";
    body.style.minWidth = "0";
    body.style.maxWidth = "100%";
    body.style.display = "grid";
    body.style.gap = "8px";
    body.id = "kc-" + i;
    body.hidden = true;
    while (h.nextSibling) body.appendChild(h.nextSibling);
    sec.appendChild(body);
    var row = document.createElement("div");
    row.className = "row kc-head";
    row.style.cursor = "pointer";
    row.style.userSelect = "none";
    row.style.justifyContent = "space-between";
    sec.insertBefore(row, h);
    row.appendChild(h);
    var b = document.createElement("button");
    b.className = "colbtn";
    b.type = "button";
    b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-controls", body.id);
    b.setAttribute("aria-label", "Show or hide " + h.textContent);
    b.innerHTML = '<span class="chev" aria-hidden="true"></span>';
    row.appendChild(b);
    h.style.margin = "0";
    row.addEventListener("click", function(e) {
      if (e.target.closest("a")) return;
      body.hidden = !body.hidden;
      b.setAttribute("aria-expanded", String(!body.hidden));
    });
  });
  kDraw();
  if (db) {
    for (const k of Object.keys(K)) offs.push(db.doc("kpi/" + k).onSnapshot((s) => {
      K[k] = s.exists ? s.data() : null;
      kDraw();
    }, () => {
    }));
  }
  return () => {
    offs.forEach((f) => {
      try {
        f();
      } catch (e) {
      }
    });
    R.innerHTML = "";
  };
}
export {
  mountKpi
};
