// Homestar HQ DEMO shell: a small "Example HQ" badge with Reset, and a catcher for every link that would
// leave HQ for a real business system (Housecall Pro, Go High Level, Outlook, suppliers, Claude, OneDrive...).
// Instead of opening those, a short note explains what the link does in the real HQ.
const SYSTEMS = [
  [/housecallpro\.com/i, 'Housecall Pro', 'opens this job, estimate, customer or chat in Housecall Pro (the field service software).'],
  [/gohighlevel\.com|leadconnectorhq\.com|msgsndr\.com/i, 'Go High Level', 'opens this contact, opportunity or conversation in Go High Level (the CRM that runs follow-up texts and emails).'],
  [/outlook\.(office|office365|live)\.com|outlook\.cloud\.microsoft/i, 'Outlook', 'opens the email or the Drafts folder in Outlook, so you can read it or press Send.'],
  [/sharepoint\.com|onedrive\.live\.com|1drv\.ms/i, 'OneDrive', 'opens the job folder or file in OneDrive.'],
  [/claude\.ai/i, 'Claude', 'opens the Claude conversation or app linked to this card.'],
  [/master\.ca|sheret\.com|rsl\.ca|senville\.ca|homedepot\.ca/i, 'the supplier site', 'opens the supplier cart that Claude built, so you can check it and place the order.'],
  [/quickbooks|intuit\.com/i, 'QuickBooks', 'opens this record in QuickBooks Online.'],
  [/lookerstudio|datastudio\.google/i, 'Data Studio', 'opens the reporting dashboard.'],
  [/docs\.google\.com/i, 'Google Docs', 'opens the linked document.'],
  [/cal\.com|calendly\.com/i, 'the booking page', 'opens the booking page.'],
  [/yolink|shelly/i, 'the sensor portal', 'opens the sensor maker’s portal.'],
];
const css = `
#hqd-badge{position:fixed;right:12px;bottom:calc(70px + env(safe-area-inset-bottom,0px));z-index:2147483640;font:600 12.5px/1.2 Barlow,system-ui,sans-serif;display:flex;gap:6px;align-items:center;background:#141c2b;color:#fff;border-radius:999px;padding:6px 8px 6px 12px;box-shadow:0 6px 20px rgba(0,0,0,.25)}
#hqd-badge button{font:inherit;border:0;border-radius:999px;padding:5px 10px;cursor:pointer;background:#f88312;color:#141c2b}
#hqd-badge button.g{background:transparent;color:#cbd5e1;padding:5px 6px}
@media(min-width:900px){#hqd-badge{bottom:16px}}
@media(max-width:899px){#hqd-badge{right:8px;bottom:calc(74px + env(safe-area-inset-bottom,0px));padding:4px 5px 4px 9px;font-size:11px;opacity:.92}#hqd-badge .t{display:none}#hqd-badge .s{display:inline}}
#hqd-badge .s{display:none}
#hqd-modal{position:fixed;inset:0;z-index:2147483647;background:rgba(10,16,32,.55);display:flex;align-items:center;justify-content:center;padding:16px}
#hqd-modal .bx{background:#fff;color:#141c2b;max-width:440px;width:100%;border-radius:14px;padding:18px 18px 14px;font:15px/1.45 Barlow,system-ui,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.35)}
#hqd-modal h3{margin:0 0 6px;font:700 19px/1.2 'Barlow Semi Condensed',Barlow,sans-serif}
#hqd-modal .u{font:12px/1.3 'IBM Plex Mono',monospace;color:#56637a;word-break:break-all;margin:8px 0 12px;background:#f1f4fa;border-radius:8px;padding:6px 8px}
#hqd-modal .r{display:flex;justify-content:flex-end;gap:8px}
#hqd-modal button{font:600 14px Barlow,sans-serif;border:0;border-radius:8px;padding:8px 14px;cursor:pointer;background:#174fd0;color:#fff}
#hqd-modal button.g{background:#eef2f9;color:#141c2b}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

function modal(title, body, url, extra) {
  close();
  const m = document.createElement('div'); m.id = 'hqd-modal';
  m.innerHTML = `<div class="bx" role="dialog" aria-modal="true"><h3></h3><div class="b"></div>${url ? '<div class="u"></div>' : ''}<div class="r">${extra || ''}<button data-ok>OK</button></div></div>`;
  m.querySelector('h3').textContent = title; m.querySelector('.b').textContent = body; if (url) m.querySelector('.u').textContent = url;
  m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-ok]')) close(); });
  document.body.appendChild(m); m.querySelector('[data-ok]').focus();
  return m;
}
function close() { const m = document.getElementById('hqd-modal'); if (m) m.remove(); }
addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

// catch links anywhere, including inside the board's shadow DOM
document.addEventListener('click', (e) => {
  const a = e.composedPath().find((n) => n && n.tagName === 'A' && n.getAttribute && n.getAttribute('href'));
  if (!a) return;
  const href = a.getAttribute('href') || '';
  if (/^(tel|sms):/i.test(href)) { e.preventDefault(); modal('Example HQ', 'In the real HQ this calls or texts the customer from your phone. The numbers here are made up.', href); return; }
  if (/^mailto:/i.test(href)) { e.preventDefault(); modal('Example HQ', 'In the real HQ this starts an email to the customer. The addresses here are made up.', href); return; }
  if (!/^https?:/i.test(href)) return;   // HQ's own pages (#/board, #/maint...) work normally
  let u; try { u = new URL(href, location.href); } catch (_) { return; }
  if (u.host === location.host) return;
  if (/google\.[a-z.]+\/maps|maps\.google/i.test(href)) { e.preventDefault(); modal('Directions (example)', 'In the real HQ this opens Google Maps with directions to the customer. The addresses here are made up, so it stays put.', href); return; }
  const hit = SYSTEMS.find(([rx]) => rx.test(u.host + u.pathname));
  e.preventDefault();
  if (hit) modal(`This opens ${hit[1]}`, `Example HQ: in the real HQ this link ${hit[2]} Nothing is connected here, so it stays on this page.`, href);
  else modal('Outside link', 'Example HQ: in the real HQ this opens an outside website. Links are switched off in the example.', href);
}, true);

// catch window.open the same way
const _open = window.open;
window.open = function (url, ...rest) {
  const s = String(url || '');
  if (/^https?:/i.test(s) && !s.startsWith(location.origin)) { const hit = SYSTEMS.find(([rx]) => rx.test(s)); modal(hit ? `This opens ${hit[1]}` : 'Outside link', hit ? `Example HQ: in the real HQ this ${hit[2]}` : 'Example HQ: outside links are switched off in the example.', s); return null; }
  return _open.call(window, url, ...rest);
};

// badge
function badge() {
  if (document.getElementById('hqd-badge')) return;
  const b = document.createElement('div'); b.id = 'hqd-badge';
  b.innerHTML = '<span class="t">Example HQ · made-up data</span><span class="s">Example</span><button data-about class="g" title="About this demo">?</button><button data-reset title="Put all the example data back">Reset</button>';
  b.addEventListener('click', (e) => {
    if (e.target.closest('[data-reset]')) { const m = modal('Reset the example data?', 'Puts every card, customer and number back to the starting example. Anything you clicked or typed is cleared.', '', '<button class="g" data-go>Reset</button>'); m.querySelector('[data-go]').onclick = () => window.__hqDemoReset && window.__hqDemoReset(); }
    if (e.target.closest('[data-about]')) modal('About this example HQ', 'This is a working copy of Homestar HQ with made-up customers, jobs, cards and numbers. Click anything: cards open, buttons work, and changes are saved in this browser only. Links to Housecall Pro, Go High Level, Outlook and suppliers show a note instead of opening. Reset puts everything back. Sign out and sign in as jacob@demo-hvac.example (any password) to see the office side.');
  });
  document.body.appendChild(b);
}
if (document.body) badge(); else addEventListener('DOMContentLoaded', badge);
