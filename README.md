# Homestar HQ – Example copy

A working copy of **Homestar HQ**, the in-house operations app for Homestar HVAC Solutions (Comox, BC), filled with **made-up data**. Every customer, job, number, card, message and timesheet here is fake. It is shared so another contractor (and their AI) can click through it and borrow ideas.

**Open it:** the GitHub Pages link for this repo (`index.html`). Nothing to install. Changes you make are saved in your browser only. The **Reset** button (bottom-right) puts the example data back.
Sign out (top-right › Sign out) and sign in as `jacob@demo-hvac.example` (any password) to see the office manager's side. `calvin@demo-hvac.example` is the owner.

## What's in it
| Area | File | What it does |
|---|---|---|
| App shell, Systems/Policies/Training hub, search, people, change log | `app.js` | React (htm, no build step). Routes by `#/hash`. |
| Board (Today tiles, schedule, lanes, card panels, Give to, instant teammate messages, assist choice) | `board.js` | Rendered in a shadow root. Reads `board_docs` (cards, board/today, board/schedule…). |
| Pipeline (Go High Level Leads / Estimates / Jobs, follow-up automations, stale flags, Won/Lost/Move) | `pipeline.js` | Reads `board/pipelines`; actions are queued in `pipeactions`. |
| Customers (maintenance calendar, due/booked/overdue lists, waitlist by zone, warranty, customer records) | `custnew.js` (new layout), `maint.js` (classic) | Company-wide `customers` docs. |
| KPIs (revenue, margins by department, close ratio, job costing) | `kpinew.js` (new), `kpi.js` (classic) | `kpi/projects`, `kpi/estimates`, `kpi/financials`, `kpi/wip`. |
| Tools: pricing calculator, job-cost calculator, timesheets, HVAC monitoring | `toolsnew.js`, `tools.js`, `timesheets.js`, `ts_excel.js`, `hvacmon.js` | Pricing rates in `tools.js` (`RATES`) are **example numbers**. |
| Data layer | `boarddb.js` | Firestore-style `doc()/collection()/onSnapshot()` on top of one table `board_docs (owner_id, collection, doc_id, data jsonb)`. |

## How the example works without a server
- The real HQ runs on **Supabase** (Postgres + auth + realtime + edge functions), hosted on GitHub Pages, with scheduled **Claude** (Cowork) tasks writing to the same tables every hour (Board Check, GHL Sync, Job Closeout, Morning Brief, Install Job Prep…).
- Here, `index.html` maps `@supabase/supabase-js` to **`mock-supabase.js`**, an in-browser stand-in (tables, filters, RPCs, realtime events, auth) seeded from **`demo-data.js`** (all fake, dates relative to today).
- Links to Housecall Pro, Go High Level, Outlook, suppliers, OneDrive and Claude are caught by **`demo.js`** and show a note instead of opening.
- Server pieces that are not here: the Postgres schema/RLS and SQL functions (`board_merge`, `board_give`, `board_peer_msg`, `ts_send`, `monitor_series`…), the edge functions (`ask`, `push`, `ghl-action`, `ts-file`, `hvac-poll`), Web Push, Microsoft Graph filing, and the Claude scheduled tasks. `mock-supabase.js` shows what each one returns.

## Notes for an AI reading this repo
- Code comments were stripped from this copy; behaviour is unchanged from the live app (early December 2026).
- Start with `app.js` (routes and `ModPage` loader), then `board.js` (`nlTilesCalvin`, `nlCardSheetV2`, `nlTileSheet`), then the data shapes in `demo-data.js`.
