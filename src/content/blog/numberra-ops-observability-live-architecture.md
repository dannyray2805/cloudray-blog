---
title: "Numberra Ops: how a solo-built public-data platform watches itself"
pubDate: 2026-12-24
updatedDate: 2026-12-25
description: "Inside Numberra Ops: a private, server-rendered observability Worker that checks external data sources, Cloudflare services, GitHub workflows and AI traces — plus how the ten-tool Ask Numberra assistant shows up in Ops."
category: "AI & Cloud Architecture"
tags:
  - Cloudflare Workers
  - Cloudflare D1
  - Observability
  - SRE
  - Architecture
  - Langfuse
  - Server-Side Rendering
draft: false
---

~15 min read · Who this is for: anyone running a small public-interest service on serverless free tiers who needs to know when data — or the AI on top of it — stops being trustworthy.

Numberra ([numberra.com.au](https://numberra.com.au)) publishes Australian public data: CPI, the RBA cash rate, energy, rents, suburb statistics. Its AI assistant answers from committed, cited data. Both promises — **accurate data** and **answers you can trust** — depend on a lot of things quietly working: ABS and RBA endpoints, Cloudflare Pages and Workers, KV and D1, GitHub Actions, AI Gateway, Workers AI and Langfuse.

When something breaks, "the site is up" is not enough. A page can render perfectly while CPI is 54 days stale, while a scheduled data refresh has silently stopped committing, or while an expired token has frozen Cloudflare discovery. Numberra Ops exists to make those failures visible in one place, colour them honestly, and explain what feeds what.

This is the current state, what was fixed along the way, and a realistic roadmap from here to a self-healing platform.

> **Update — 25 December 2026.** Ask Numberra now runs ten read-only tools, returns structured facts and checks each figure against its metric, region and period. In Ops, `numberra-ai-plane` is still the AI path node, and `/ai` needed no new allowlist: new `tool.*` spans appear automatically under the updated request → guardrails / agent / tool → gateway → model label. Details are in **What changed in Ask Numberra** below.

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ops/screenshots/overview.png" alt="Numberra Ops Overview dashboard showing KPI cards, per-source latency and data age rows, and availability by layer">
  <figcaption><strong>Overview.</strong> The snapshot used for this post was captured while ABS was returning HTTP 503 — the red row is a real upstream outage, not a styling demo. Every other check is green and the last-good ABS data age (54 days) stays visible.</figcaption>
</figure>

## What is running today

Numberra is three small pieces, deliberately separated:

| Piece | What it does | Where it runs |
| --- | --- | --- |
| **numberra-v1** | Static Next.js export plus Pages Functions (geocode proxy, DA proxy, subscribe, AI proxy pass-through) | Cloudflare Pages, `numberra.com.au` |
| **numberra-ai-plane** | Guardrails, ten typed tools (indicators, snapshots, OKF knowledge, calculations, series, SuburbScore ranking), prompt build, Workers AI inference, metric/region/period answer checks, OTLP traces to Langfuse | Private Cloudflare Worker |
| **numberra-ops** | Rotating checks, discovery snapshots, traffic and trace rollups, server-rendered status pages | Cloudflare Worker + D1, behind Cloudflare Access |

`numberra-ops` is intentionally boring infrastructure. One Cron Trigger (`*/5 * * * *`) is the only scheduled job in the account. Every five minutes it:

1. **Checks two rotating data sources** from a list of nine (site, health, freshness gate, source status registry, AEMO energy, headline snapshot, release schedule, ABS monthly CPI, RBA cash rate). Two per slot means every source is sampled roughly every 20–40 minutes; slower sources such as RBA cash rate carry a freshness threshold so they can be up but stale.
2. **Runs infrastructure checks** — AI Plane health, Langfuse reachability, KV and D1 read probes, GitHub workflow results, plus liveness probes for external services.
3. **Refreshes a discovery snapshot** (at most every 10 minutes) from the Cloudflare API and GitHub API, and derives `cloudflare_api` / `github_api` health from whether that snapshot is fresh and error-free.
4. **Pulls measured traffic** from Cloudflare zone analytics and recent AI trace summaries from Langfuse when keys are present.
5. **Prunes** checks, runs and traffic buckets older than 30 days in the same D1 database.

The whole read surface is **server-rendered HTML, CSS and inline SVG with no client-side framework**. That keeps the ops page fast on a phone, readable behind Access, and cheap on the free plan. A few details matter: the SVG flows are generated from `services.yaml` connections plus discovery, nodes are coloured from the latest D1 check, traffic numbers appear on arrows only where a matching measured bucket exists (otherwise the label is simply absent), and a reduced-motion media query disables the flowing dash animation and all transitions.

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ops/screenshots/architecture.png" alt="Request path flow showing End user, Cloudflare edge, numberra-v1 Pages and seven downstream targets arranged in four steps, with measured request labels on some arrows and no lines crossing node cards">
  <figcaption><strong>Architecture · Request path.</strong> Instead of one hairball of 29 nodes, the map opens on a single traceable flow laid out left to right in numbered steps. Arrows leave dedicated ports on the source card, stay strictly inside the gutter between columns — never under a node card — and enter a port on the destination, so each line can be followed by eye. Traffic rates appear only on measured connections.</figcaption>
</figure>

The Architecture tabs split declared connections into five views: **Request path**, **AI path**, **Delivery &amp; refresh**, **Monitoring**, and **All components** (a status map with no arrows). Column order is chosen to minimise crossings — exhaustively for small flows — and edge colours identify the flow (blue request, violet AI, amber delivery, green monitoring); a line turns red only when an endpoint is down. Under every diagram, **Trace this flow** lists each arrow with its verified method, live check and evidence file, so a support reader can both follow the picture and check the source of truth.

Clicking a node opens a detail panel below the map (on a phone the map scrolls horizontally inside its own card so the page never widens). The panel uses history already in D1: 24h and 7d uptime with sample counts, latency history sparkline, last good data age, last error, dependencies and the latest deploy.

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ops/screenshots/architecture-node.png" alt="AI path flow with the numberra-ai-plane node selected and its detail panel showing uptime, latency history, dependencies, latest deploy, last error and recent checks">
  <figcaption><strong>Node detail.</strong> The <code>numberra-ai-plane</code> node selected from the AI path tab; the node panel sits directly below the diagram, followed by the flow's connection table. Latency history, sample counts and recent checks are computed from stored rows rather than recomputed in the browser.</figcaption>
</figure>

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ops/screenshots/architecture-monitoring.png" alt="Monitoring flow with numberra-ops fanning out to twelve monitored components in a single gutter, with only ABS Monthly CPI in red and a trace table below">
  <figcaption><strong>Monitoring flow.</strong> One fan-out from <code>numberra-ops</code> to every component it checks, ordered to avoid crossings. Only the ABS Monthly CPI branch is red (a genuine upstream HTTP 503); the trace table below lists each check, method and evidence file.</figcaption>
</figure>

## Overview, availability and the honesty rules

The Overview answers three questions in order: *is anything down*, *how fresh is the data*, and *which layer owns the problem*.

- **KPI cards** show overall verdict, healthy check count, slowest current check and how many sources are still on seed data.
- **Source latency and data age** lists every check with a proportional bar (slower = longer) and the data age where one applies.
- **Availability by layer** groups services into Edge and app, Workers, Storage, AI plane, Tracing, Data refresh, Delivery and Data sources. Each row shows current status, 24h and 7d uptime with the number of stored samples in brackets, and a link to the most specific place to look. With fewer samples it shows what exists; with none it says **Collecting** or **Not monitored** instead of pretending 100%.

Every source name, value, data age, status and map node links to the most specific verified URL — a public dataset page (`source_url`) or a console page (`console_url`, Cloudflare/GitHub/Langfuse) — or to an internal History view. Nothing is guessed; where no URL is known the UI shows plain text. External links open in a new tab.

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ops/screenshots/history-abs-cpi.png" alt="History page for ABS Monthly CPI showing 24 hour and 7 day uptime, last good data age, latency sparkline, last error and recent checks">
  <figcaption><strong>History · ABS Monthly CPI.</strong> A real outage rendered from D1: HTTP 503 checks, the earlier successful fallback checks via the ABS release page, and 54 days since the newest stored observation.</figcaption>
</figure>

## Integrations, verified rather than assumed

The Integrations page is generated from a `connections:` block in `services.yaml`. Each connection records `from`, `to`, `method`, an `evidence` file in the repo, a group and optionally a check id. Before any connection was added I checked the repo, Wrangler config and workflow files, then recorded anything that differed from the original mock-up.

Links are coloured by live status where a check exists and grey where we do not check them. Each link also opens the evidence file inside the protected ops Worker (`/evidence?path=…`). Because the repository is private, a raw GitHub blob link returns 404 for anyone not signed in; the in-ops viewer reads the allowlisted file through the GitHub API using the Worker's token and also offers a `GitHub ↗` link for signed-in users.

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ops/screenshots/integrations.png" alt="Integrations page grouped into Runtime, AI, Delivery and data refresh, and Monitoring, with each connection showing method, live status colour and evidence links">
  <figcaption><strong>Integrations.</strong> Runtime, AI, Delivery and data refresh, and Monitoring groups. Method and evidence come from files such as <code>workers/ai-plane/wrangler.toml</code>, <code>functions/api/geocode.js</code> and <code>.github/workflows/deploy.yml</code>.</figcaption>
</figure>

## Monitoring the cloud, not just the datasets

A status page that only pings public URLs misses the most likely failures in a serverless stack. The current check set is 27 checks:

| Category | Checks | How it works |
| --- | --- | --- |
| Public surfaces | `site`, `health` | HTTPS status and body checks against Numberra |
| Data sources | `abs_cpi`, `rba_cash_rate`, `energy`, `ga_gazetteer`, `latest_stats`, `release_schedule`, `freshness_gate`, `source_status` | HTTP + payload validation where the payload is small; age thresholds where a build timestamp exists |
| AI plane | `ai_plane`, `langfuse` | Pages `/api/ai/health` route; Langfuse v2 observations through the AI Plane proxy, reporting the age of the newest trace |
| Storage | `kv_geocode`, `kv_subscribers`, `d1` | Read-only probes through real bindings |
| Cloud control plane | `cloudflare_api`, `github_api` | Freshness and error count of the cached discovery snapshot |
| External services | `google_geocoding`, `nsw_eplanning`, `resend`, `grafana_cloud`, `cloudflare_ai_gateway`, `workers_ai` | Liveness probes; a 400/401/404 still proves the API is answering, so `okOn4xx` treats reachable services as up while noting the HTTP code |
| CI/CD | `workflow_deploy`, `workflow_update_data`, `workflow_freshness_check`, `workflow_ops` | Latest GitHub Actions run per workflow: conclusion and age, with per-workflow staleness limits |

Two design choices keep this honest:

- **No model calls just to test a model.** AI Plane health is a route check; the AI Gateway and Workers AI probes are unauthenticated liveness requests expected to return 401/400, not billable inference. Langfuse is checked by reading its newest observations through the AI Plane proxy (no inference, no new traces).
- **Reachable is not the same as usable.** ABS SDMX returning 503 makes `abs_cpi` down, but the checker first tries the public ABS latest-release page and only fails when both are unavailable. The data pipeline has the same fallback and marks a zero-region quarterly result as a warning during an upstream outage rather than a critical data error.

### A note on what is *not* shown

- **Traffic labels** appear only where measured. Cloudflare zone analytics fills `traffic_bucket` for the site, and the Pages Functions `fetch` wrapper records upstream calls into `upstream_calls`. Edges without data show nothing rather than an invented request rate.
- **Langfuse trace view** is live. Only the AI Plane Worker holds `LANGFUSE_SECRET_KEY` + `LANGFUSE_PROJECT_ID`, so ops reaches Langfuse through the `AI_PLANE` service binding and a shared `OPS_TRACES_TOKEN`, never a second copy of the keys. Langfuse's public API now authenticates with the secret key as a Bearer token plus the project ID header, and its live read path is `/api/public/v2/observations` — the legacy `GET /api/public/traces` returns HTTP 410 Gone. Ops groups observations by trace into request → guardrail / agent / tool → gateway → model steps with time and tokens, caches them in `ai_traces` and renders them at `/ai`. Tool observations render as `tool.*` spans without an allowlist, so new tools such as `tool.calculate`, `tool.search_knowledge`, `tool.get_snapshot`, `tool.get_series` and `tool.rank_suburbs` appear automatically. The Langfuse check reports the age of the newest trace (13 minutes at the time of writing).
- **Grafana Cloud** is a synthetic reachability check of `grafana.com`; the account itself is not queried, so its connection row is grey.

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ops/screenshots/ai-traces.png" alt="Numberra Ops AI traces page showing Langfuse traces with request, guardrail, agent loop, tool, AI Gateway and model steps, durations and token counts">
  <figcaption><strong>AI traces.</strong> Real traces cached from Langfuse's v2 observations API: request → guardrails / agent / tool → gateway → model, with duration and token counts at each step. Tool spans (for example <code>tool.get_place_report</code> in the captured trace, and <code>tool.calculate</code> or <code>tool.search_knowledge</code> in newer traces) are read directly from Langfuse without an Ops allowlist, so adding a tool to Ask Numberra needs no Ops change. Traces that actually call the chat model are surfaced ahead of guardrail-only probes.</figcaption>
</figure>

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ops/screenshots/overview-mobile.png" alt="Numberra Ops Overview at phone width showing stacked navigation, two-column KPI cards, incident banner and source list with bars">
  <figcaption><strong>Phone layout.</strong> The same server-rendered page at 500px CSS width: navigation wraps into pills, KPI cards become two columns, each source row drops its bar to a second line, and reduced-motion users get a static page.</figcaption>
</figure>

## What changed in Ask Numberra (25 December 2026)

`numberra-ai-plane` is the component Ops shows on the AI path; these changes stayed inside the Worker and the shared `lib/` modules, with no new services, databases or checks.

- **Ten read-only tools, fixed operations.** The five retrieval tools (`get_indicator`, `get_place_report`, `search_das`, `compare_suburbs`, `get_release_schedule`) are joined by `get_snapshot(section)` for eight raw RAG sections, `search_knowledge(query)` for existing OKF methodology concepts (including SuburbScore), `calculate(operation, ...)` for real wage growth, purchasing power, salary comparison and loan repayments, `get_series(metric, region, from, to)` for bounded CPI/WPI/cash-rate/rent history, and `rank_suburbs(dimension, order, limit)` for SuburbScore rankings. Arithmetic stays in code: calculation tools use the shared `lib/` helpers rather than copying formulas, and `get_series` drops oldest points first and reports truncation instead of silently losing the newest observations.
- **Facts and answer checks.** Tools return structured facts (`metric`, `value`, `unit`, `period`, `region`, source/as-of) including calculated figures. The quality checker attributes each percentage and dollar figure to the metric, region and period named in the same sentence (treating "fell 1.4%" as -1.4), and lists unattributed figures while lowering confidence rather than blocking the answer.
- **Standard tool messages and longer memory.** Assistant turns use Chat Completions `tool_calls`, tool replies carry matching `tool_call_id`s, and skipped over-limit calls leave no unmatched IDs. History is raised to 2,000 characters per turn; the new message limit stays 500.
- **Methodology and data corrections.** SuburbScore methodology is generated from `lib/suburb-score.ts` into `public/okf/economy/suburb-score.md` (58 OKF concepts total), and `search_knowledge` matches the MCP `search_okf` behaviour. Rent inflation now reports its own period without borrowing CPI's as-of date.
- **Suggestions and evaluation.** Page suggestions now only offer questions a tool can answer, and ask for a suburb instead of "near me" where location is needed. A 30-question manual bank and local runner (`npm run ai:questions`) cover single lookups, calculations, two-dataset comparisons, methodology and should-refuse cases; it is not part of `npm test`.
- **Ops visibility.** `numberra-ai-plane` remains the AI path node (`services.yaml`, `ai_plane` check), and Ops needs no new allowlist for the tools: Langfuse observations such as `tool.calculate`, `tool.search_knowledge`, `tool.get_snapshot`, `tool.get_series` and `tool.rank_suburbs` render as `tool.*` steps in `/ai`. The refreshed trace screenshot above shows the new request → guardrails / agent / tool → gateway → model label.

## Defects fixed before the new paint

The design would have looked right while showing wrong numbers if the collector had not been fixed first. The changes included:

| Defect | Fix |
| --- | --- |
| Overview header counts drifted from the latest checks | Header counts derive from the latest check per source in D1 |
| Cron rotation used wall-clock time, so delayed runs repeated or skipped slots | Rotation keys off `controller.scheduledTime` |
| Non-2xx error pages could be parsed as data | Non-2xx bodies are never parsed for freshness |
| A single last-workflow result hid other workflows | One latest run per workflow, each with its own age limit |
| Deploy metadata showed the wrong time | Worker `modified_on` and per-workflow `createdAt` are stored as deploy evidence |
| GitHub links returned 404 (private repo) | Access-protected `/evidence` file viewer plus GitHub link for authenticated users |
| Architecture map clipped; arrowheads larger than flow lines | Compact two-band 1138×776 layout, 8×6 `markerUnits="userSpaceOnUse"` markers, short KPI labels (`11.3k/24h`) |
| ABS API returned 503 while the site was current | Release-page fallback in the checker and data pipeline; freshness gate treats upstream 5xx as a warning |
| Cloudflare discovery and traffic stopped silently | Expired OAuth tokens refreshed in Worker secrets; discovery snapshot staleness is itself now a check |
| `suburb-search` treated `?q=` as an info request | Explicit `has('q')` branch; regression test added |

The token issue deserves a longer-term fix rather than a manual refresh: the Worker currently uses OAuth tokens copied from the Wrangler CLI config. They expire. Scoped Cloudflare API tokens — one read-only for discovery, one read-only Analytics for the zone — are on the short-term list below.

## Short-term enhancements (next 4–8 weeks)

1. **Durable credentials.** Replace OAuth-derived Worker secrets with dedicated least-privilege Cloudflare API tokens (Workers Scripts Read, Pages Read, D1/KV Read, Zone Analytics Read) and a fine-grained GitHub token. Add a credentials-age row to the AI/ops page so expiry is visible before a check fails.
2. **Deepen the AI trace view.** Traces and automatic `tool.*` spans now flow through the AI Plane's read-only Langfuse proxy (v2 observations API, secret key + project ID) into `ai_traces`, and `/ai` renders request → guardrails / agent / tool → gateway → model. Next: add token/cost rollups, answer-quality and unattributed-figure indicators, error and guardrail filters, and a 24-hour backfill so `/ai` doubles as an evaluation surface.
3. **Alerting with an escalation path.** Today the page tells you after you look. Add threshold alerts (source down for 2 consecutive samples, freshness gate stale, 7d uptime below 99%) delivered through Resend or Cloudflare Notifications, with a quiet-hours rule and one reminder instead of a storm.
4. **Real device checks.** Add a scheduled Playwright smoke test on the public site (home, a data page, chat open/close) from GitHub Actions or a small Browser Rendering Worker so JavaScript regressions are caught, not just HTML 200s.
5. **Per-route traffic and request-rate coverage.** Extend the Pages `fetch` wrapper to the remaining outbound calls and add Cloudflare zone analytics by path. Then more architecture edges can carry measured labels without guessing.
6. **Data-quality assertions.** Beyond freshness: row counts, expected latest period, month-over-month change bounds and duplicate-key checks for each dataset. A pipeline that commits an empty CSV should fail loudly even if its timestamp is new.
7. **SLOs and error budget.** Define per-layer objectives (public availability 99.9%, data freshness per source, AI health 99%) and show remaining budget for 7d/30d, with a weekly digest posted to a private channel.

## Long-term enhancements (potential, 3–12 months)

- **Closed-loop auto-remediation.** The collector already holds structured `checks.meta` and per-workflow evidence. The next step is a playbook table: expired token → open issue with the exact refresh command; stale data workflow → dispatch a re-run; ABS 5xx → keep fallback, extend grace window, annotate the site; failed deploy → roll back to the last good deployment. Low-risk actions run automatically; anything that writes data or deploys needs a human click.
- **Independent eyes.** A status page hosted in the same account cannot report that the account is down. Add an external synthetic monitor (Cloudflare Health Checks, Better Stack free tier or a second provider) that pings `numberra.com.au` and `ops-health.numberra.com.au/health` from outside, and have that monitor feed its result back into Ops.
- **Time-series history beyond 30 days.** Keep 30 days in D1 for fast pages and roll up daily aggregates (uptime, p50/p95 latency, traffic, tokens) into a compact long-term table or R2 Parquet. That enables quarter-over-quarter reliability reports without growing D1 indefinitely.
- **AI quality observability, not just uptime.** Ask Numberra tools now return structured facts and the answer checker flags unattributed figures; the next step is to store those evaluation outcomes per trace in Langfuse and track groundedness, citation integrity, refusal rate and cost per answered question alongside latency. Link them from the ops AI page and alert when a prompt or model change moves quality — the same discipline the data pages get.
- **OpenTelemetry end to end.** Propagate a trace id from Pages Functions through the AI proxy, AI Plane, AI Gateway, Workers AI and back, and export spans to Langfuse. The ops trace view then becomes a filtered Jaeger-style waterfall instead of reconstructed summaries.
- **An ops copilot with receipts.** A small AI endpoint that answers "why was CPI down at 2am?" from D1 history, deploy metadata, workflow logs and trace summaries, with every claim linked to the underlying check row. It should propose actions, never execute them without approval.
- **Cost observability.** Track free-tier consumption (Workers requests, D1 reads/writes, KV operations, Pages builds, AI Gateway and Workers AI tokens) per day and flag approaching limits before the platform hits a wall.

## Future state

The target is not a prettier dashboard; it is a platform where **availability and data accuracy are continuously verified, and routine failures repair themselves**.

In the future state:

- Every external dataset, cloud service, workflow, deployment and AI model hop is monitored by an independent check with an explicit freshness contract.
- Incidents become short-lived: the collector detects, attaches evidence, classifies root cause, runs a safe remediation playbook, and tells the owner what changed. Repeated incidents turn into automated fixes or new checks.
- The public site and the AI answer can both state how fresh their data is and where it came from, because the same freshness contract gates publication and retrieval.
- The ops assistant is aligned with the product assistant: it only cites stored evidence, knows when it does not know, and is evaluated on real incidents.
- Observability stays inside free or near-free tiers by sampling intelligently, rolling up history and pruning aggressively — as it does now.

None of this needs a large platform team. It needs an honest collector, a small amount of history, and the discipline to show downtime as downtime.

## Lessons so far

- **Fix collection before styling.** A beautiful map coloured by stale status is worse than a plain table, because it looks trustworthy.
- **Every "unknown" should have words.** "Not monitored", "Collecting" and "Open" are better than a fake 100%.
- **Latency is a feature, not a bug.** Showing data age next to every source caught stale data that a simple HTTP 200 check would miss.
- **Free-tier is a design constraint, not an excuse.** One cron, one D1 database, zero client-side JS and a handful of probes go a long way.

Numberra Ops is private (Cloudflare Access), with only `ops-health.numberra.com.au/health` exposed for liveness. The public site is at [numberra.com.au](https://numberra.com.au); the earlier deep dive on the AI plane is [Numberra: cited Australian public data, with an AI assistant that only writes the prose](/cloudray-blog/articles/numberra-end-to-end-ai-architecture-zero-to-minimal-cost/).
