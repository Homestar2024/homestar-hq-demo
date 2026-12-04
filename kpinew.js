const CSS = `
:host{display:block}
.k{--page:#F4F6F9;--panel:#FFFFFF;--card:#FFFFFF;--raised:#F5F7FA;--border:#E5E7EB;--text:#111827;--text2:#4B5563;--muted:#64748B;
 --accent:#2596BE;--btntext:#FFFFFF;--green:#3f9e62;--red:#d9534f;--amber:#c7930f;--tint:.12;--s1:#2596BE;--s2:#D9772E;--s3:#cbd5e1;
 font-family:Lato,system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--text);font-size:14px}
.k.dark{--page:#0f1722;--panel:#172131;--card:#1e2a3c;--raised:#26354a;--border:#2c3b52;--text:#e8eef4;--text2:#a9b8c9;--muted:#7c8ba1;
 --accent:#38b6e0;--btntext:#0f1722;--green:#6abf8a;--red:#f9a8a8;--amber:#e5b130;--tint:.15;--s1:#38b6e0;--s2:#E0884A;--s3:#475569}

.k.brand{--accent:#1048D0;--btn:#1048D0;--btntext:#FFFFFF;--s1:#1048D0;--s2:#F08010}
.k.brand.dark{--accent:#4f7ff0;--btn:#4f7ff0;--btntext:#FFFFFF;--s1:#4f7ff0;--s2:#F59A3C}
.k.brand .tic,.k.brand .pays{background:linear-gradient(135deg,#0C379E,#1048D0)}

*{box-sizing:border-box}
.top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px}
.top h1{margin:0;font-size:22px;font-weight:900}
.top .sub{color:var(--muted);font-size:13px}
.panel{background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:16px;margin-bottom:16px;min-width:0}
.ph{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.ph h2{margin:0;font-size:15px;font-weight:900}
.ph .meta{color:var(--muted);font-size:12px;margin-left:auto;text-align:right}
.filters{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.pwrap{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.seg{display:flex;gap:4px;background:var(--raised);border:1px solid var(--border);border-radius:999px;padding:4px}
.seg button{border:0;background:transparent;color:var(--text2);font-family:inherit;font-weight:700;font-size:13px;padding:7px 14px;border-radius:999px;cursor:pointer;white-space:nowrap}
.seg button.on{background:var(--accent);color:var(--btntext)}
.sh{display:none}
.psel{background:var(--panel);color:var(--text);border:1px solid var(--border);border-radius:8px;padding:7px 10px;font-family:inherit;font-weight:700;font-size:13px}
.stats{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-bottom:16px}
.stat{background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:14px;min-width:0}
.sl{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.sv{font-size:26px;font-weight:900;margin:6px 0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ss{font-size:12px;color:var(--text2);display:flex;align-items:center;gap:6px}
.dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.stat.good .dot{background:var(--green)}.stat.warn .dot{background:var(--amber)}.stat.bad .dot{background:var(--red)}
.grid2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;margin-bottom:16px}
.grid2 .panel{margin-bottom:0}
.tbl{margin-left:8px;border:1px solid var(--border);background:transparent;color:var(--text2);border-radius:8px;padding:4px 10px;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer}
.svg{width:100%;height:auto;display:block;overflow:visible}
.svg .grid{stroke:var(--border);stroke-width:1}
.svg .ax{fill:var(--muted);font-size:12px;font-family:Lato,sans-serif}
.svg .lb{fill:var(--text2);font-size:14px;font-weight:700;font-family:Lato,sans-serif}
.svg .val{fill:var(--text);font-size:14px;font-weight:700;font-family:Lato,sans-serif}
.svg .target{stroke:var(--text2);stroke-width:2;stroke-dasharray:4 4}
.dt{display:none;width:100%;border-collapse:collapse;font-size:13px}
.dt th,.dt td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--border)}
.dt th{color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.06em}
.astable .dt{display:table}.astable .svg,.astable .dn,.astable .dlegend,.astable .legend2{display:none!important}
.legend2{display:flex;gap:14px;font-size:12px;color:var(--text2);margin:-4px 0 6px}
.legend2 i,.dlegend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.donutwrap{display:flex;align-items:center;gap:24px;flex-wrap:wrap}
.astable .donutwrap{display:block}
.dn{width:190px;height:190px;flex-shrink:0}
.dn path{stroke:var(--panel);stroke-width:2}
.dn .big{fill:var(--text);font-size:26px;font-weight:900;font-family:Lato,sans-serif}
.dn .ax{fill:var(--muted);font-size:11px;font-family:Lato,sans-serif}
.dlegend{flex:1;min-width:160px}
.dlegend div{display:flex;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);color:var(--text2);font-size:13px}
.dlegend b{margin-left:auto;color:var(--text)}
.empty{color:var(--muted);font-size:13px;padding:30px 8px;text-align:center}
.tip{position:fixed;display:none;pointer-events:none;background:var(--text);color:var(--page);padding:7px 10px;border-radius:8px;font-size:12px;z-index:40;line-height:1.4}
.acc details{border:1px solid var(--border);border-radius:10px;margin-top:8px;background:var(--card)}
.acc summary{cursor:pointer;padding:12px 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;list-style:none}
.acc summary::-webkit-details-marker{display:none}
.acc summary span{color:var(--muted);font-size:12px;margin-left:auto}
.acc summary::after{content:'›';font-size:18px;color:var(--muted);transition:.15s}
.acc details[open] summary::after{transform:rotate(90deg)}
.accb{padding:0 14px 14px;color:var(--text2);font-size:13px;overflow-x:auto}
.accb table{width:100%;border-collapse:collapse;font-size:13px;color:var(--text)}
.accb th,.accb td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--border);white-space:nowrap}
.accb th{color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.06em}
.accb td.n,.accb th.n{text-align:right}
.accb tr.click{cursor:pointer}.accb tr.click:hover td{background:var(--raised)}
.accb .flag{color:var(--amber);font-weight:700}
.accb .lead{margin:0 0 8px;color:var(--text2)}
.st{display:inline-block;font-size:11px;font-weight:700;padding:2px 8px;border-radius:10px;color:var(--c);background:color-mix(in srgb,var(--c) calc(var(--tint)*100%),transparent)}
.note{font-size:12px;color:var(--muted);margin-top:24px;text-align:center;line-height:1.5}
.note a{color:var(--accent);font-weight:700}
.scrim{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.35);display:none}
.drawer{position:fixed;top:0;right:0;height:100%;width:min(460px,100%);background:var(--panel);border-left:1px solid var(--border);color:var(--text);
 transform:translateX(100%);transition:transform .2s,visibility 0s .2s;visibility:hidden;padding:20px;overflow-y:auto;z-index:51}
.open .scrim{display:block}.open .drawer{transform:none;visibility:visible;transition:transform .2s}
.drawer h2{margin:0 0 4px;font-size:18px}
.drawer .x{float:right;cursor:pointer;font-size:20px;color:var(--muted);background:none;border:0}
.handle{display:none;width:40px;height:4px;border-radius:4px;background:var(--border);margin:-8px auto 12px}
.dl{display:grid;grid-template-columns:150px 1fr;gap:6px 10px;font-size:13px;margin:14px 0}
.dl dt{color:var(--muted)}.dl dd{margin:0}

.jc{margin-top:4px}
.jbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
.chip{border:1px solid var(--border);background:var(--card);color:var(--text2);border-radius:999px;padding:6px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
.chip.on{background:var(--accent);border-color:var(--accent);color:var(--btntext)}
.chip b{font-weight:900;margin-left:4px}
.jsort{margin-left:auto;background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:8px;padding:6px 8px;font:inherit;font-size:12px;font-weight:700}
.jt{max-height:68vh;overflow:auto;border:1px solid var(--border);border-radius:10px}
.jt table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}
.jt th{position:sticky;top:0;z-index:2;background:var(--raised);color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.06em;text-align:right;padding:9px 10px;border-bottom:1px solid var(--border);white-space:nowrap}
.jt td{padding:9px 10px;border-bottom:1px solid var(--border);text-align:right;white-space:nowrap;background:var(--card)}
.jt th:first-child,.jt td:first-child{position:sticky;left:0;text-align:left;z-index:1;border-right:1px solid var(--border);min-width:190px;max-width:240px;white-space:normal}
.jt th:first-child{z-index:3}
.jt tr.click{cursor:pointer}.jt tr.click:hover td{background:var(--raised)}
.jt .cn{font-weight:800;color:var(--text);line-height:1.25}
.jt .cm{font-size:11px;color:var(--muted);margin-top:2px}
.cc{display:inline-block;min-width:18px;text-align:center;font-size:10px;font-weight:900;border-radius:5px;padding:1px 4px;margin-right:4px;color:var(--btntext);background:var(--muted)}
.cc.I{background:var(--s1)}.cc.S{background:var(--s2)}.cc.M{background:var(--green)}
.mp{display:inline-block;min-width:58px;text-align:center;font-weight:900;font-size:12px;padding:3px 8px;border-radius:999px;color:var(--c);background:color-mix(in srgb,var(--c) 16%,transparent)}
.neg{color:var(--red)}
.jcards{display:none}
.jcard{border:1px solid var(--border);border-radius:12px;background:var(--card);padding:12px 14px;margin-bottom:8px;cursor:pointer}
.jcard .r1{display:flex;align-items:flex-start;gap:10px}
.jcard .r1 .cn{font-weight:800;font-size:15px;flex:1;min-width:0}
.jcard .cm{font-size:12px;color:var(--muted);margin:2px 0 10px}
.jcard .r3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.jcard .r3 div{background:var(--raised);border-radius:8px;padding:6px 8px}
.jcard .r3 span{display:block;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.jcard .r3 b{font-size:14px}
.jempty{color:var(--muted);text-align:center;padding:24px 8px}
.dh .sub2{color:var(--muted);font-size:13px;margin:2px 0 10px}
.hero{border:1px solid var(--border);border-radius:12px;padding:14px;margin:12px 0;background:var(--card)}
.hero .big{font-size:34px;font-weight:900;color:var(--c);line-height:1}
.hero .hl{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
.hero .ht{color:var(--text2);font-size:13px}
.track{position:relative;height:10px;border-radius:6px;background:var(--raised);margin-top:12px;overflow:visible}
.track .fill{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:var(--c)}
.track .tg{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--text)}
.track .tgl{position:absolute;top:14px;font-size:11px;color:var(--muted);transform:translateX(-50%);white-space:nowrap}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:22px 0 14px}
.tile{border:1px solid var(--border);border-radius:10px;padding:10px;background:var(--card);min-width:0}
.tile span{display:block;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.tile b{display:block;font-size:17px;font-weight:900;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile i{display:block;font-style:normal;font-size:11px;color:var(--text2);margin-top:2px}
.sec{font-size:11px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:18px 0 8px}
.stack{display:flex;height:16px;border-radius:8px;overflow:hidden;background:var(--raised)}
.stack div{height:100%}
.lgd{margin-top:8px}
.lgd div{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border);font-size:13px;color:var(--text2)}
.lgd i{width:10px;height:10px;border-radius:3px;flex-shrink:0}
.lgd b{margin-left:auto;color:var(--text)}
.lgd em{font-style:normal;color:var(--muted);width:48px;text-align:right}
.who{display:grid;grid-template-columns:70px 1fr 64px 72px;gap:8px;align-items:center;font-size:13px;padding:6px 0}
.who .bar{height:8px;border-radius:4px;background:var(--raised);overflow:hidden}.who .bar div{height:100%;background:var(--s1)}
.who b{text-align:right}.who em{font-style:normal;text-align:right;color:var(--text2)}
.chips2{display:flex;gap:6px;flex-wrap:wrap}
.chips2 span{font-size:12px;border:1px solid var(--border);border-radius:999px;padding:3px 10px;color:var(--text2)}
@media(max-width:820px){.jt{display:none}.jcards{display:block}.jsort{margin-left:0;width:100%}.tiles{gap:6px}.tile b{font-size:15px}}
@media(max-width:1100px){.stats{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:820px){
 .grid2{grid-template-columns:minmax(0,1fr)}
 .stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .sv{font-size:22px}
 .filters{flex-direction:column}
 .pwrap{width:100%}
 .seg{width:100%;overflow-x:auto;scrollbar-width:none}
 .dept{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
 .dept button{padding:7px 2px;font-size:12px}
 .seg .lg{display:none}.seg .sh{display:inline}
 .per{display:grid;grid-template-columns:repeat(3,1fr);flex:1}
 .psel{width:100%}
 .dn{width:150px;height:150px}
 .drawer{top:auto;bottom:0;left:0;right:0;width:100%;height:auto;max-height:88vh;border-left:0;border-top:1px solid var(--border);border-radius:18px 18px 0 0;transform:translateY(100%)}
 .open .drawer{transform:none}
 .handle{display:block}
 .dl{grid-template-columns:130px 1fr}
}`;
function mountKpiNew(host, db) {
  const R = host.shadowRoot || host.attachShadow({ mode: "open" });
  R.innerHTML = `<style>${CSS}</style><div class="k" id="k">
 <div class="top"><div><h1>KPIs</h1><div class="sub" id="sub">Loading KPIs…</div></div></div>
 <div class="filters"><div class="seg dept" id="dept"></div><div class="pwrap"><div class="seg per" id="per"></div><select class="psel" id="psel" hidden aria-label="Pick the month or quarter"></select></div></div>
 <section class="stats" id="stats"></section>
 <div class="grid2">
  <section class="panel chart"><div class="ph"><h2>Revenue by month</h2><span class="meta">Fiscal year to date</span><button class="tbl">Table</button></div><div class="cv" id="c-rev"></div></section>
  <section class="panel chart"><div class="ph"><h2>Gross margin by department</h2><span class="meta" id="gm-meta">Dashed line = target</span><button class="tbl">Table</button></div><div class="cv" id="c-gm"></div></section>
  <section class="panel chart"><div class="ph"><h2>Job activity</h2><span class="meta">By month, fiscal year</span><button class="tbl">Table</button></div>
   <div class="legend2"><span><i style="background:var(--s1)"></i>Estimates opened</span><span><i style="background:var(--s2)"></i>Jobs completed</span></div><div class="cv" id="c-act"></div></section>
  <section class="panel chart"><div class="ph"><h2>Job status</h2><span class="meta" id="st-meta">At the last close</span><button class="tbl">Table</button></div><div class="cv donutwrap" id="c-status"></div></section>
 </div>
 <section class="panel"><div class="ph"><h2>Details</h2><span class="meta">tap to open</span></div><div class="acc" id="acc"></div></section>
 <div class="note" id="note"></div>
 <div class="tip" id="tip"></div>
 <div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-label="Job costing detail"><div class="handle"></div><button class="x" id="dx" aria-label="Close">×</button><div id="dbody"></div></aside>
</div>`;
  const $ = (s) => R.querySelector(s);
  const K_ = $("#k");
  const offs = [];
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const syncTheme = () => {
    const t = document.documentElement.dataset.theme;
    K_.classList.toggle("dark", t ? t === "dark" : mq.matches);
    K_.classList.toggle("brand", document.documentElement.dataset.accent === "brand");
  };
  syncTheme();
  const tObs = new MutationObserver(syncTheme);
  tObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-accent"] });
  mq.addEventListener("change", syncTheme);
  offs.push(() => {
    tObs.disconnect();
    mq.removeEventListener("change", syncTheme);
  });
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const fmtTime = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d)) return "";
    return d.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  };
  const KPI_DASH = "https://claude.ai/";
  const K = { projects: null, estimates: null, financials: null, wip: null };
  const TABS = [["all", "Overall", "Overall"], ["installation", "Installation", "Install"], ["service", "Service", "Service"], ["maintenance", "Maintenance", "Maint."], ["costing", "Job costing", "Costing"]];
  let kTab = "all", kPeriod = "ytd", kSel = null;
  let jFilt = "all", jSort = "new";
  try {
    jFilt = localStorage.getItem("hb-jfilt") || "all";
    jSort = localStorage.getItem("hb-jsort") || "new";
  } catch (e) {
  }
  try {
    kTab = localStorage.getItem("hb-ktab") || "all";
    kPeriod = localStorage.getItem("hb-kper") || "ytd";
  } catch (e) {
  }
  if (!TABS.some((t) => t[0] === kTab)) kTab = "all";
  const TARGETS = { all: { net: 0.18, close: 0.45 }, installation: { gross: 0.42, net: 0.12, close: 0.45 }, service: { gross: 0.55, net: 0.18, close: 0.45 }, maintenance: { gross: 0.65, net: 0.25 } };
  const FY_MONTHS = ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12", "2027-01", "2027-02", "2027-03", "2027-04", "2027-05"];
  const QUARTERS = [["q1", "Q1", "Jun–Aug", 0], ["q2", "Q2", "Sep–Nov", 3], ["q3", "Q3", "Dec–Feb", 6], ["q4", "Q4", "Mar–May", 9]];
  const monthName = (ym, short) => (new Date(ym + "-01T00:00:00Z")).toLocaleDateString("en-CA", short ? { month: "short", timeZone: "UTC" } : { month: "long", year: "numeric", timeZone: "UTC" });
  const modeOf = (p) => /^\d{4}-\d{2}$/.test(p) ? "month" : /^q[1-4]$/.test(p) ? "quarter" : "ytd";
  const F_ = () => K.financials && K.financials.rows || [];
  const kAvail = () => {
    const s = {};
    F_().forEach((f) => {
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
      const r = F_().find((f) => f.period === p && f.dept === "all");
      const partial = r && r.date_to && r.date_to.slice(0, 7) !== FY_MONTHS[q[3] + 2];
      return q[1] + " (" + q[2] + ")" + (partial ? " through " + monthName(r.date_to.slice(0, 7), true) : "");
    }
    return "fiscal year to date";
  }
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
  const rag = (v, t) => v == null || t == null ? "" : v >= t ? "good" : v >= t * 0.9 ? "warn" : "bad";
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
        out.push({
          key: dept + "/" + period,
          dept,
          period,
          revenue: f.income,
          gross_pct: (() => {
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
          })(),
          books_gross_pct: f.income ? (f.gross_adj != null ? f.gross_adj : f.gross) / f.income : null,
          net_pct: (() => {
            const nf = (x) => x == null || x.net == null && x.net_adj == null ? null : Number(x.net_adj != null ? x.net_adj : x.net);
            if (!f.income) return null;
            if (dept === "all") return nf(f) / f.income;
            const adm = financials.find((x) => x.period === period && x.dept === "administration"), ns = financials.find((x) => x.period === period && x.dept === "not_specified");
            const zero = financials.filter((x) => x.period === period && ["installation", "service", "maintenance"].includes(x.dept) && !x.income).reduce((s, x) => s + (nf(x) || 0), 0);
            const pool = (nf(adm) || 0) + (nf(ns) || 0) + zero;
            return (nf(f) + pool * f.income / all.income) / f.income;
          })(),
          avg_ticket: pj.length ? gross / pj.length : null,
          jobs: pj.length,
          won,
          opps: won + lost,
          pending: es.filter((e) => e.result === "pending").length,
          close_pct: won + lost ? won / (won + lost) : null,
          agreements: 0,
          annual_pace: period === "ytd" && f.income != null ? f.income / days * 365 : null,
          start,
          end
        });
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
  const tip = $("#tip");
  R.addEventListener("mousemove", (e) => {
    const t = e.target.closest && e.target.closest("[data-tip]");
    if (!t) {
      tip.style.display = "none";
      return;
    }
    tip.innerHTML = t.dataset.tip;
    tip.style.display = "block";
    const r = tip.getBoundingClientRect();
    let x = e.clientX + 12, y = e.clientY - r.height - 10;
    if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 12;
    if (y < 8) y = e.clientY + 14;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  });
  R.addEventListener("mouseleave", () => {
    tip.style.display = "none";
  }, true);
  const tipA = (h) => esc(h);
  const table = (rows, head) => `<table class="dt"><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`;
  const empty = (t) => `<div class="empty">${esc(t)}</div>`;
  function bars(el, labels, vals, fmt, unit, dim) {
    if (!vals.length) {
      el.innerHTML = empty("No closed months yet.");
      return;
    }
    const W = Math.max(280, el.clientWidth), H = 240, P = { l: 52, r: 8, t: 12, b: 26 }, top = Math.max(...vals, 0), step = top > 0 ? Math.pow(10, Math.floor(Math.log10(top))) / 2 : 1, max = Math.ceil(top / step) * step || 1;
    const bw = (W - P.l - P.r) / labels.length, iw = Math.min(36, bw * 0.6);
    let g = "";
    for (let i = 0; i <= 4; i++) {
      const v = max * i / 4, y = H - P.b - (H - P.t - P.b) * i / 4;
      g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}" class="grid"/><text x="${P.l - 6}" y="${y + 4}" class="ax" text-anchor="end">${fmt(v)}</text>`;
    }
    const b = vals.map((v, i) => {
      const h = Math.max(0, (H - P.t - P.b) * v / max), x = P.l + bw * i + (bw - iw) / 2, y = H - P.b - h, rr = Math.min(4, h);
      return `${h > 0 ? `<path d="M${x},${H - P.b} V${y + rr} q0,-${rr} ${rr},-${rr} h${iw - 2 * rr} q${rr},0 ${rr},${rr} V${H - P.b}Z" fill="var(--s1)"${dim && dim[i] ? ' opacity=".35"' : ""}/>` : ""}
  <rect x="${P.l + bw * i}" y="${P.t}" width="${bw}" height="${H - P.t - P.b}" fill="transparent" data-tip="${tipA(`<b>${labels[i]}</b><br>${fmt(v, 1)}`)}"/>
  <text x="${P.l + bw * i + bw / 2}" y="${H - 8}" class="ax" text-anchor="middle">${labels[i]}</text>`;
    }).join("");
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="svg">${g}${b}</svg>` + table(labels.map((l, i) => [l, fmt(vals[i], 1)]), ["Month", unit]);
  }
  function grouped(el, L, A, B, an, bn) {
    if (!L.length) {
      el.innerHTML = empty("No closed months yet.");
      return;
    }
    const W = Math.max(280, el.clientWidth), H = 220, P = { l: 30, r: 8, t: 12, b: 26 }, top = Math.max(...A, ...B, 1), st = top > 20 ? Math.ceil(top / 40) * 10 : 2, max = Math.ceil((top + 1) / st) * st;
    const bw = (W - P.l - P.r) / L.length, iw = Math.min(18, bw * 0.3);
    let g = "";
    for (let i = 0; i <= max; i += st) {
      const y = H - P.b - (H - P.t - P.b) * i / max;
      g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}" class="grid"/><text x="${P.l - 6}" y="${y + 4}" class="ax" text-anchor="end">${i}</text>`;
    }
    const one = (v, x, c) => {
      const h = (H - P.t - P.b) * v / max, y = H - P.b - h, rr = Math.min(3, h);
      return v ? `<path d="M${x},${H - P.b} V${y + rr} q0,-${rr} ${rr},-${rr} h${iw - 2 * rr} q${rr},0 ${rr},${rr} V${H - P.b}Z" fill="${c}"/>` : "";
    };
    const b = L.map((d, i) => {
      const cx = P.l + bw * i + bw / 2;
      return one(A[i], cx - iw - 1, "var(--s1)") + one(B[i], cx + 1, "var(--s2)") + `<rect x="${P.l + bw * i}" y="${P.t}" width="${bw}" height="${H - P.t - P.b}" fill="transparent" data-tip="${tipA(`<b>${d}</b><br>${an} ${A[i]} · ${bn} ${B[i]}`)}"/>
  <text x="${cx}" y="${H - 8}" class="ax" text-anchor="middle">${d}</text>`;
    }).join("");
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="svg">${g}${b}</svg>` + table(L.map((d, i) => [d, A[i], B[i]]), ["Month", an, bn]);
  }
  function hbars(el, rows) {
    const ok = rows.filter((r) => r[1] != null);
    if (!ok.length) {
      el.innerHTML = empty("No job costing for this period yet.");
      return;
    }
    const W = Math.max(280, el.clientWidth), rh = 44, H = rows.length * rh + 30, P = { l: W < 420 ? 92 : 110, r: 56 };
    const hi = Math.max(0.6, ...rows.map((r) => Math.max(r[1] || 0, r[2] || 0))), max = Math.ceil(hi * 10) / 10, sx = (v) => P.l + (W - P.l - P.r) * Math.max(0, v) / max;
    const b = rows.map(([n, v, t], i) => {
      const y = 10 + i * rh, w = v == null ? 0 : Math.max(0, sx(v) - P.l), rr = Math.min(4, w);
      return `<text x="${P.l - 10}" y="${y + 18}" class="lb" text-anchor="end">${n}</text>
  ${w > 0 ? `<path d="M${P.l},${y + 6} h${w - rr} q${rr},0 ${rr},${rr} v${16 - 2 * rr} q0,${rr} -${rr},${rr} h-${w - rr}Z" fill="var(--s1)"/>` : ""}
  ${t != null ? `<line x1="${sx(t)}" x2="${sx(t)}" y1="${y + 1}" y2="${y + 31}" class="target"/>` : ""}
  <text x="${(v == null ? P.l : sx(v)) + 8}" y="${y + 21}" class="val">${v == null ? "—" : (v * 100).toFixed(1) + "%"}</text>
  <rect x="0" y="${y}" width="${W}" height="${rh}" fill="transparent" data-tip="${tipA(`<b>${n}</b><br>${v == null ? "no data" : (v * 100).toFixed(1) + "% gross"}${t != null ? " · target " + Math.round(t * 100) + "%" : ""}`)}"/>`;
    }).join("");
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="svg">${b}<text x="${P.l}" y="${H - 6}" class="ax">Dashed line = department target</text></svg>` + table(rows.map(([n, v, t]) => [n, v == null ? "—" : (v * 100).toFixed(1) + "%", t == null ? "" : Math.round(t * 100) + "%"]), ["Department", "Gross margin", "Target"]);
  }
  function donut(el, S, unit) {
    const tot = S.reduce((a, b) => a + b[1], 0);
    if (!tot) {
      el.innerHTML = empty("No jobs in this period.");
      return;
    }
    const R0 = 70, r = 48, C = 90;
    let a0 = -Math.PI / 2;
    const arcs = S.map(([n, v, c]) => {
      if (!v) return "";
      if (v === tot) return `<circle cx="${C}" cy="${C}" r="${(R0 + r) / 2}" fill="none" stroke="${c}" stroke-width="${R0 - r}" data-tip="${tipA(`<b>${n}</b><br>${v} ${unit} · 100%`)}"/>`;
      const a1 = a0 + 2 * Math.PI * v / tot, gap = 0.02, s = a0 + gap, e = a1 - gap, big = e - s > Math.PI ? 1 : 0;
      const p = (rad, ang) => [C + rad * Math.cos(ang), C + rad * Math.sin(ang)];
      const [x1, y1] = p(R0, s), [x2, y2] = p(R0, e), [x3, y3] = p(r, e), [x4, y4] = p(r, s);
      a0 = a1;
      return e > s ? `<path d="M${x1},${y1} A${R0},${R0} 0 ${big} 1 ${x2},${y2} L${x3},${y3} A${r},${r} 0 ${big} 0 ${x4},${y4}Z" fill="${c}" data-tip="${tipA(`<b>${n}</b><br>${v} ${unit} · ${(v / tot * 100).toFixed(0)}%`)}"/>` : "";
    }).join("");
    el.innerHTML = `<svg viewBox="0 0 180 180" class="dn">${arcs}<text x="90" y="88" text-anchor="middle" class="big">${tot}</text><text x="90" y="106" text-anchor="middle" class="ax">total ${unit}</text></svg>
 <div class="dlegend">${S.map(([n, v, c]) => `<div><i style="background:${c}"></i>${esc(n)}<b>${v}</b></div>`).join("")}</div>` + table(S.map(([n, v]) => [n, v]), ["Status", "Jobs"]);
  }
  const openAcc = new Set(["costing"]);
  R.addEventListener("click", (e) => {
    const d = e.target.closest("#dept button");
    if (d) {
      kTab = d.dataset.v;
      try {
        localStorage.setItem("hb-ktab", kTab);
      } catch (_) {
      }
      draw();
      return;
    }
    const p = e.target.closest("#per button");
    if (p) {
      const m = p.dataset.v;
      if (m === "ytd") setPeriod("ytd");
      else if (modeOf(kPeriod) !== m) {
        const lp = kLatest(m);
        if (lp) setPeriod(lp);
      }
      return;
    }
    const tb = e.target.closest(".tbl");
    if (tb) {
      const c = tb.closest(".chart");
      c.classList.toggle("astable");
      tb.textContent = c.classList.contains("astable") ? "Chart" : "Table";
      return;
    }
    const jf = e.target.closest("[data-jf]");
    if (jf) {
      jFilt = jf.dataset.jf;
      try {
        localStorage.setItem("hb-jfilt", jFilt);
      } catch (_) {
      }
      draw();
      return;
    }
    const row = e.target.closest("[data-key]");
    if (row) {
      kSel = row.dataset.key;
      openDrawer();
      return;
    }
    if (e.target.closest("#dx") || e.target.closest("#scrim")) {
      K_.classList.remove("open");
      kSel = null;
    }
  });
  R.addEventListener("change", (e) => {
    if (e.target.id === "jsort") {
      jSort = e.target.value;
      try {
        localStorage.setItem("hb-jsort", jSort);
      } catch (_) {
      }
      draw();
    }
  });
  R.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("[data-key]")) {
      e.preventDefault();
      kSel = e.target.closest("[data-key]").dataset.key;
      openDrawer();
    }
    if (e.key === "Escape") K_.classList.remove("open");
  });
  R.addEventListener("toggle", (e) => {
    const dd = e.target;
    if (dd.tagName === "DETAILS" && dd.dataset.id) {
      if (dd.open) openAcc.add(dd.dataset.id);
      else openAcc.delete(dd.dataset.id);
    }
  }, true);
  $("#psel").addEventListener("change", (e) => {
    if (e.target.value) setPeriod(e.target.value);
  });
  function setPeriod(p) {
    kPeriod = p;
    try {
      localStorage.setItem("hb-kper", kPeriod);
    } catch (_) {
    }
    draw();
  }
  function segs() {
    $("#dept").innerHTML = TABS.map(([v, l, s]) => `<button data-v="${v}" class="${v === kTab ? "on" : ""}"><span class="lg">${l}</span><span class="sh">${s}</span></button>`).join("");
    const mode = modeOf(kPeriod);
    $("#per").innerHTML = [["month", "Month"], ["quarter", "Quarter"], ["ytd", "YTD"]].map(([v, l]) => `<button data-v="${v}" class="${v === mode ? "on" : ""}">${l}</button>`).join("");
    const sel = $("#psel");
    sel.hidden = mode === "ytd";
    if (mode === "ytd") return;
    const a = kAvail();
    const opts = mode === "month" ? FY_MONTHS.map((p) => [p, monthName(p)]) : QUARTERS.map((q) => [q[0], a[q[0]] ? periodLabel(q[0]) : q[1] + " (" + q[2] + ")"]);
    sel.innerHTML = opts.map(([v, l]) => `<option value="${v}"${a[v] ? "" : " disabled"}${v === kPeriod ? " selected" : ""}>${esc(l)}${a[v] ? "" : " — not closed yet"}</option>`).join("");
  }
  const stat = (l, v, s, st) => `<div class="stat ${st || ""}"><div class="sl">${esc(l)}</div><div class="sv" title="${esc(v)}">${esc(v)}</div><div class="ss">${st ? '<span class="dot"></span>' : ""}${esc(s)}</div></div>`;
  const tbl = (head, rows, numCols) => `<table><tr>${head.map((h, i) => `<th${numCols && numCols.includes(i) ? ' class="n"' : ""}>${esc(h)}</th>`).join("")}</tr>${rows.join("")}</table>`;
  const tr = (cells, numCols, attrs) => `<tr${attrs || ""}>${cells.map((c, i) => `<td${numCols && numCols.includes(i) ? ' class="n"' : ""}>${c}</td>`).join("")}</tr>`;
  const acc = (id, t, s, body) => `<details data-id="${id}"${openAcc.has(id) ? " open" : ""}><summary><b>${esc(t)}</b><span>${esc(s)}</span></summary><div class="accb">${body}</div></details>`;
  function mColor(m, dept, flag) {
    if (flag === "costs not logged yet" || flag === "no charge" || m == null) return "var(--muted)";
    const t = (TARGETS[dept] || {}).gross;
    const g = rag(m, t != null ? t : 0.42);
    return g === "good" ? "var(--green)" : g === "warn" ? "var(--amber)" : "var(--red)";
  }
  function mPill(c, dept) {
    const txt = c.flag === "costs not logged yet" ? "no costs" : c.flag === "no charge" ? "no charge" : pct(c.margin);
    return `<span class="mp" style="--c:${mColor(c.margin, dept, c.flag)}">${esc(txt)}</span>`;
  }
  function openDrawer() {
    const P = K.projects && K.projects.rows || [];
    const p = kSel && P.find((x) => String(x.id) === String(kSel));
    if (!p) return;
    const c = costCalc(p);
    const t = (TARGETS[p.dept] || {}).gross, col = mColor(c.margin, p.dept, c.flag), lab = Number(p.labour) || 0, claim = Number(p.rebate_claim) || 0;
    const m = c.margin == null ? 0 : Math.max(0, Math.min(1, c.margin));
    const parts = [["Materials", c.mat, "var(--s1)"], ["Labour", lab, "var(--s2)"], ["Subs and other", c.oth, "var(--amber)"], [c.gp >= 0 ? "Profit" : "Loss", c.gp, c.gp >= 0 ? "var(--green)" : "var(--red)"]];
    const base = Math.max(c.revenue, c.cost, 1);
    const share = (v) => c.revenue > 0 ? Math.round(v / c.revenue * 100) + "%" : "—";
    const ch = Number(p.calvin_hours) || 0, jh = Number(p.jacob_hours) || 0, mh = Math.max(ch, jh, 0.01);
    const who = (n, h, cost) => `<div class="who"><span>${n}</span><div class="bar"><div style="width:${Math.round(h / mh * 100)}%"></div></div><b>${hrs(h)}</b><em>${money(Number(cost) || 0)}</em></div>`;
    const chips = String(p.segments || "").split(/[,;\s]+/).filter(Boolean).map((x) => `<span>HCP ${esc(x)}</span>`).join("") + (p.claim_jobs ? String(p.claim_jobs).split(/[,;\s]+/).filter(Boolean).map((x) => `<span>Claim ${esc(x)}</span>`).join("") : "");
    $("#dbody").innerHTML = `<div class="dh"><h2>${esc(p.customer)}</h2><div class="sub2"><span class="cc ${esc(CLASS_CODE[p.dept] || "")}">${esc(CLASS_CODE[p.dept] || "?")}</span>Job ${esc(p.job)} · ${esc(DEPT_LABEL[p.dept] || p.dept || "")} · completed ${esc(dshort(p.completed))}</div>${c.flag ? `<span class="st" style="--c:var(--amber)">${esc(c.flag)}</span>` : ""}</div>
 <div class="hero" style="--c:${col}"><div class="hl"><span class="big">${c.flag === "costs not logged yet" ? "—" : pct(c.margin)}</span><span class="ht">gross margin${t != null ? " · target " + Math.round(t * 100) + "%" : ""}</span></div>
  <div class="track"><div class="fill" style="width:${Math.round(m * 100)}%"></div>${t != null ? `<div class="tg" style="left:${Math.round(t * 100)}%"></div><div class="tgl" style="left:${Math.round(t * 100)}%">target</div>` : ""}</div></div>
 <div class="tiles"><div class="tile"><span>Revenue</span><b>${money(c.revenue)}</b><i>${claim ? "incl. " + money(claim) + " rebate" : "before GST"}</i></div><div class="tile"><span>Cost</span><b>${money(c.cost)}</b><i>${share(c.cost)} of revenue</i></div><div class="tile"><span>${c.gp >= 0 ? "Profit" : "Loss"}</span><b class="${c.gp < 0 ? "neg" : ""}">${money(c.gp)}</b><i>gross</i></div></div>
 <div class="sec">Where the money went</div>
 <div class="stack">${parts.filter((x) => x[1] > 0 && !(x[0] === "Loss")).map(([n, v, cl]) => `<div style="width:${(v / base * 100).toFixed(1)}%;background:${cl}" data-tip="${esc(n + " " + money(v))}"></div>`).join("")}</div>
 <div class="lgd">${parts.map(([n, v, cl]) => `<div><i style="background:${cl}"></i>${esc(n)}<b class="${v < 0 ? "neg" : ""}">${money(v)}</b><em>${share(Math.abs(v))}</em></div>`).join("")}</div>
 <div class="sec">Labour · ${hrs(p.hours)} at burdened rates</div>
 ${who("Calvin", ch, p.calvin_labour)}${who("Jacob", jh, p.jacob_labour)}
 ${chips ? `<div class="sec">Linked jobs</div><div class="chips2">${chips}</div>` : ""}`;
    K_.classList.add("open");
  }
  function jobList(rows) {
    const items = rows.map((p) => ({ p, c: costCalc(p) }));
    const isBelow = (x) => {
      const t = (TARGETS[x.p.dept] || {}).gross;
      return !x.c.flag && x.c.margin != null && t != null && x.c.margin < t;
    };
    const F = { all: () => true, below: (x) => isBelow(x) || x.c.flag === "below cost", missing: (x) => x.c.flag === "costs not logged yet", I: (x) => x.p.dept === "installation", S: (x) => x.p.dept === "service", M: (x) => x.p.dept === "maintenance" };
    if (!F[jFilt]) jFilt = "all";
    const cnt = (k) => items.filter(F[k]).length;
    const S = { new: (a, b) => a.p.completed < b.p.completed ? 1 : -1, mlow: (a, b) => (a.c.margin ?? 9) - (b.c.margin ?? 9), mhigh: (a, b) => (b.c.margin ?? -9) - (a.c.margin ?? -9), profit: (a, b) => b.c.gp - a.c.gp, rev: (a, b) => b.c.revenue - a.c.revenue, name: (a, b) => String(a.p.customer).localeCompare(String(b.p.customer)) };
    const list = items.filter(F[jFilt]).sort(S[jSort] || S.new);
    const chips = [["all", "All"], ["below", "Below target"], ["missing", "Missing costs"], ["I", "Install"], ["S", "Service"], ["M", "Maint."]].map(([k, l]) => `<button class="chip${jFilt === k ? " on" : ""}" data-jf="${k}">${l}<b>${cnt(k)}</b></button>`).join("");
    const sorts = [["new", "Newest first"], ["mlow", "Lowest margin first"], ["mhigh", "Highest margin first"], ["profit", "Most profit first"], ["rev", "Biggest job first"], ["name", "Customer A–Z"]].map(([k, l]) => `<option value="${k}"${jSort === k ? " selected" : ""}>${l}</option>`).join("");
    const sub = (x) => `<span class="cc ${esc(CLASS_CODE[x.p.dept] || "")}">${esc(CLASS_CODE[x.p.dept] || "?")}</span>${esc(x.p.job)} · ${esc(dshort(x.p.completed))}`;
    const trs = list.map((x) => `<tr class="click" tabindex="0" data-key="${esc(x.p.id)}"><td><div class="cn">${esc(x.p.customer)}</div><div class="cm">${sub(x)}</div></td><td>${mPill(x.c, x.p.dept)}</td><td>${money(x.c.revenue)}</td><td>${money(x.c.cost)}</td><td class="${x.c.gp < 0 ? "neg" : ""}">${money(x.c.gp)}</td></tr>`).join("");
    const cards = list.map((x) => `<div class="jcard" tabindex="0" data-key="${esc(x.p.id)}"><div class="r1"><div class="cn">${esc(x.p.customer)}</div>${mPill(x.c, x.p.dept)}</div><div class="cm">${sub(x)}</div><div class="r3"><div><span>Revenue</span><b>${money(x.c.revenue)}</b></div><div><span>Cost</span><b>${money(x.c.cost)}</b></div><div><span>Profit</span><b class="${x.c.gp < 0 ? "neg" : ""}">${money(x.c.gp)}</b></div></div></div>`).join("");
    const none = `<div class="jempty">No jobs match this filter.</div>`;
    return `<div class="jc"><div class="jbar">${chips}<select class="jsort" id="jsort" aria-label="Sort jobs">${sorts}</select></div>
 <div class="jt">${list.length ? `<table><tr><th>Customer · job</th><th>Margin</th><th>Revenue</th><th>Cost</th><th>Profit</th></tr>${trs}</table>` : none}</div>
 <div class="jcards">${list.length ? cards : none}</div></div>`;
  }
  function draw() {
    if (K.financials) {
      const a = kAvail();
      if (kPeriod === "mtd" || kPeriod === "qtd") kPeriod = kLatest(kPeriod === "mtd" ? "month" : "quarter") || "ytd";
      else if (kPeriod !== "ytd" && !a[kPeriod]) kPeriod = "ytd";
    }
    segs();
    const pr = K.projects, es = K.estimates, fin = K.financials;
    if (!pr || !es || !fin) {
      $("#sub").textContent = loaded ? "The KPI numbers are not available yet." : "Loading KPIs…";
      $("#stats").innerHTML = ["Revenue", "Gross margin", "Net margin", "Average ticket", "Jobs completed", "Close ratio"].map((l) => stat(l, "—", "")).join("");
      return;
    }
    const P = pr.rows || [], E = es.rows || [], F = fin.rows || [], W = K.wip && K.wip.rows || [];
    const asOf = F.length ? F.reduce((m, f) => f.date_to > m ? f.date_to : m, "") : "";
    const upd = [pr, es, fin].map((x) => x.updated && x.updated.at).filter(Boolean).sort().pop();
    const costing = kTab === "costing", dept = costing ? "all" : kTab;
    const calc = kpiCalc(P, E, F);
    const r = calc.find((x) => x.key === dept + "/" + kPeriod) || {};
    const tg = TARGETS[dept] || {};
    $("#sub").textContent = "Through " + closedLabel(asOf) + " · last month closed by the bookkeepers" + (kPeriod !== "ytd" ? " · showing " + periodLabel(kPeriod) : "");
    $("#note").innerHTML = `Refreshed monthly after month-end reporting${upd ? ", last " + esc(fmtTime(upd)) : ""}, by the Finance &amp; KPIs task from Housecall Pro and QuickBooks (read-only). <a href="${KPI_DASH}" target="_blank" rel="noopener">Open the full KPI dashboard</a>`;
    const start = r.start, end = r.end;
    const inPer = (p) => start && p.completed >= start && p.completed <= end;
    if (costing) {
      const jobs = P.filter((p) => inPer(p) && Number(p.gross) > 0).map((p) => ({ p, c: costCalc(p) }));
      const logged = jobs.filter((j) => !j.c.flag || j.c.flag === "below cost");
      const missing = jobs.filter((j) => j.c.flag === "costs not logged yet");
      const below = logged.filter((j) => {
        const t = (TARGETS[j.p.dept] || {}).gross;
        return t != null && j.c.margin != null && j.c.margin < t;
      });
      const rv = logged.reduce((s, j) => s + j.c.revenue, 0), gp = logged.reduce((s, j) => s + j.c.gp, 0), avg = rv ? gp / rv : null;
      const sorted = logged.filter((j) => j.c.margin != null).sort((a, b) => b.c.margin - a.c.margin), best = sorted[0], worst = sorted[sorted.length - 1];
      $("#stats").innerHTML = [
        stat("Jobs costed", String(logged.length), "of " + jobs.length + " completed"),
        stat("Below target", String(below.length), "under the department margin target", below.length ? "bad" : "good"),
        stat("Average margin", pct(avg), "jobs with costs logged", rag(avg, 0.42)),
        stat("Missing costs", String(missing.length), "no materials logged yet", missing.length ? "warn" : "good"),
        stat("Best job", best ? best.p.job : "—", best ? pct(best.c.margin) + " gross" : ""),
        stat("Worst job", worst ? worst.p.job : "—", worst ? pct(worst.c.margin) + " gross" : "", worst && worst.c.margin < 0.2 ? "bad" : "")
      ].join("");
    } else {
      const close = dept === "maintenance" ? stat("Agreements", String(r.agreements || 0), "no agreements yet") : stat("Close ratio", pct(r.close_pct), r.opps ? r.won + " won of " + r.opps + " · target 45%" : "target 45%", rag(r.close_pct, tg.close || 0.45));
      $("#stats").innerHTML = [
        stat("Revenue", compact(r.revenue), r.revenue == null ? "QuickBooks figures pending" : kPeriod === "ytd" && dept === "all" ? "annual pace " + compact(r.annual_pace) + " vs $3M goal" : periodLabel(kPeriod)),
        stat("Gross margin", pct(r.gross_pct), tg.gross ? "target " + Math.round(tg.gross * 100) + "% · books " + pct(r.books_gross_pct) : "books " + pct(r.books_gross_pct), tg.gross ? rag(r.gross_pct, tg.gross) : ""),
        r.net_pct != null ? stat("Net margin", pct(r.net_pct), "target " + Math.round(tg.net * 100) + "%", rag(r.net_pct, tg.net)) : stat("Net margin", "—", "needs payroll by department"),
        stat("Average ticket", money(r.avg_ticket), "one consultation = one ticket"),
        stat("Jobs completed", r.jobs == null ? "—" : String(r.jobs), periodLabel(kPeriod)),
        close
      ].join("");
    }
    const months = FY_MONTHS.filter((m) => F.some((f) => f.period === m && f.dept === dept));
    const mrev = months.map((m) => Number((F.find((f) => f.period === m && f.dept === dept) || {}).income) || 0);
    const dim = months.map((m) => start && !(m + "-01" >= start.slice(0, 7) + "-01" && m <= end.slice(0, 7)));
    bars($("#c-rev"), months.map((m) => monthName(m, true)), mrev, (v, full) => full ? money(v) : "$" + Math.round(v / 1e3) + "K", "Revenue", dim);
    const gm = ["installation", "service", "maintenance"].map((d) => [DEPT_LABEL[d], (calc.find((x) => x.key === d + "/" + kPeriod) || {}).gross_pct ?? null, TARGETS[d].gross]);
    $("#gm-meta").textContent = periodLabel(kPeriod);
    hbars($("#c-gm"), gm);
    const inDept = (x) => dept === "all" || x.dept === dept;
    grouped($("#c-act"), months.map((m) => monthName(m, true)), months.map((m) => E.filter((e) => inDept(e) && String(e.created).slice(0, 7) === m).length), months.map((m) => P.filter((p) => inDept(p) && Number(p.gross) > 0 && String(p.completed).slice(0, 7) === m).length), "Estimates", "Jobs completed");
    const done = P.filter((p) => inPer(p) && inDept(p)).map(costCalc);
    const wipN = W.filter(inDept).length, need = done.filter((c) => c.flag === "costs not logged yet" || c.flag === "below cost").length;
    $("#st-meta").textContent = "At " + (closedLabel(asOf) || "the last close");
    donut($("#c-status"), [["Open", wipN, "var(--s1)"], ["Needs action", need, "var(--s2)"], ["Finished", done.length - need, "var(--s3)"]], "jobs");
    const parts = [];
    if (costing) {
      const rows = P.filter((p) => inPer(p)).sort((a, b) => a.completed < b.completed ? 1 : -1);
      parts.push(`<div class="ph" style="margin-top:4px"><h2>Every job</h2><span class="meta">${rows.length} jobs · tap a job for the breakdown</span></div>` + jobList(rows));
    }
    const wr = W.filter(inDept).sort((a, b) => a.wip - b.wip);
    const wsum = (f) => Math.round(wr.reduce((s, w) => s + Number(w[f]), 0) * 100) / 100;
    const wip = wsum("wip");
    const wasof = wr[0] && wr[0].as_of || W[0] && W[0].as_of || asOf;
    if (K.wip) parts.push(acc(
      "wip",
      "Work in progress at " + closedLabel(wasof),
      wr.length ? wr.length + " job" + (wr.length === 1 ? "" : "s") + " · " + compact(Math.abs(wip)) + (wip < 0 ? " billed ahead" : " open") : "no open jobs at the close",
      wr.length ? `<p class="lead">${money(wsum("cost_to_date"))} spent, ${money(wsum("billed_to_date"))} billed.</p>` + tbl(["Job", "Spent", "Billed", "WIP", "Status at close"], wr.map((w) => tr([esc(String(w.key).replace("-", ", ") + " " + String(w.customer).split(" ").pop()), money(Number(w.cost_to_date)), money(Number(w.billed_to_date)), money(Number(w.wip)), esc(w.status_at_close)], [1, 2, 3])), [1, 2, 3]) : '<p class="lead">No open jobs at the close.</p>'
    ));
    if (start) {
      const jr = P.filter((p) => inPer(p) && Number(p.gross) > 0 && inDept(p)).sort((a, b) => a.completed < b.completed ? 1 : -1);
      parts.push(acc("jobs", "Jobs behind the average ticket", jr.length + " jobs", tbl(["Completed", "Job", "Customer", "Revenue", "Rebate claim", "Lead source"], jr.map((p) => tr([esc(dshort(p.completed)), esc(p.job), esc(p.customer), money(Number(p.gross)), Number(p.rebate_claim) ? money(Number(p.rebate_claim)) : "", esc(p.lead_source || "")], [3, 4])), [3, 4])));
      const er = E.filter((e) => e.created >= start && e.created <= end && inDept(e)).sort((a, b) => a.created < b.created ? 1 : -1);
      const stc = { won: "var(--green)", pending: "var(--accent)", lost: "var(--red)" };
      parts.push(acc("est", "Estimates behind the close ratio", er.length + " estimates · " + er.filter((e) => e.result === "won").length + " won", tbl(["Estimate", "Created", "Customer", "Value", "Result"], er.map((e) => {
        const k = e.result === "won" ? "won" : e.result === "pending" ? "pending" : "lost";
        return tr([esc(e.estimate), esc(dshort(e.created)), esc(e.customer), money(Number(e.value)), `<span class="st" style="--c:${stc[k]}">${esc(e.result)}</span>`], [3]);
      }), [3])));
      const m = {};
      jr.forEach((p) => {
        const k = p.lead_source || "Unknown";
        m[k] = m[k] || { jobs: 0, gross: 0 };
        m[k].jobs++;
        m[k].gross += Number(p.gross);
      });
      const tot = Object.values(m).reduce((s, x) => s + x.gross, 0), keys = Object.keys(m).sort((a, b) => m[b].gross - m[a].gross);
      const line = keys.slice(0, 3).map((k) => k + " " + (tot ? Math.round(m[k].gross / tot * 100) : 0) + "%").join(" · ") + (keys.length > 3 ? " · other " + (tot ? Math.round(keys.slice(3).reduce((s, k) => s + m[k].gross, 0) / tot * 100) : 0) + "%" : "");
      parts.push(acc("leads", "Lead source performance", line || "no jobs", tbl(["Lead source", "Jobs", "Revenue", "Share"], keys.map((k) => tr([esc(k), String(m[k].jobs), money(m[k].gross), tot ? Math.round(m[k].gross / tot * 100) + "%" : "—"], [1, 2, 3])), [1, 2, 3])));
    }
    $("#acc").innerHTML = parts.join("");
  }
  let loaded = false, rt;
  const onResize = () => {
    clearTimeout(rt);
    rt = setTimeout(draw, 150);
  };
  addEventListener("resize", onResize);
  offs.push(() => removeEventListener("resize", onResize));
  draw();
  if (db) {
    let n = 0;
    const keys = Object.keys(K);
    for (const k of keys) offs.push(db.doc("kpi/" + k).onSnapshot((s) => {
      K[k] = s.exists ? s.data() : null;
      if (++n >= keys.length) loaded = true;
      draw();
    }, () => {
      if (++n >= keys.length) loaded = true;
      draw();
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
  mountKpiNew
};
