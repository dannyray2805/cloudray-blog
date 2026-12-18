---
title: "Numberra, end to end: inside a zero-to-minimal-cost AI data platform"
pubDate: 2026-12-18
description: "How a personal Australian public-data dashboard turns ABS, RBA and NSW Planning data into grounded AI answers with Cloudflare Workers, AI Gateway, Workers AI, fail-closed guardrails and Langfuse tracing — without a paid AI bill."
category: "AI & Cloud Architecture"
tags:
  - Cloudflare Workers
  - Workers AI
  - AI Gateway
  - Langfuse
  - OpenTelemetry
  - Next.js
  - Guardrails
  - Architecture
draft: false
---

**CPI • Wages • Rents • RBA Cash Rate • GDP • Unemployment • Property • Development Applications • Energy • Climate — national, by suburb, and now with a grounded AI assistant.**

Numberra ([numberra.com.au](https://numberra.com.au)) is a live Australian public-data dashboard that pulls from open APIs (ABS, RBA, ASIC, AEMO, NSW Planning, Open-Meteo and others), turns them into static pages and derived data files, and serves them from Cloudflare's edge. Over the last few months I added a **Numberra AI Plane**: a private Cloudflare Worker that sits between the browser and Workers AI, explains the data with citations, and exports deep traces to Langfuse.

This is the full end-to-end write-up: the data plane, the request path, the layered architecture views, the guardrails, the model calls, the observability, the cost model and the lessons from running it as a solo project. It borrows the narrative style of rich engineering deep-dives from cloud platform teams — but every diagram, dashboard view and film below is about the real Numberra stack.

<div class="personal-callout">
  <strong>A personal, zero-to-minimal-cost build.</strong> Numberra is a solo project, not a funded platform team. The architecture is deliberately shaped around free or near-free tiers: Cloudflare Pages + Pages Functions, a private Cloudflare Worker, Workers AI, AI Gateway, GitHub Actions, and Langfuse Hobby. At this traffic profile the platform bill is intended to stay at <strong>$0/month</strong>; the domain name and any optional paid upgrades are the only cash costs. Every design decision below asks: <em>can this stay useful, safe and observable without adding a subscription?</em>
</div>

<div class="vendor-strip">
  <span>Built with</span>
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/cloudflare.svg" alt="Cloudflare">
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/cloudflareworkers.svg" alt="Cloudflare Workers">
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/cloudflarepages.svg" alt="Cloudflare Pages">
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/nextdotjs.svg" alt="Next.js">
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/githubactions.svg" alt="GitHub Actions">
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/langfuse.svg" alt="Langfuse">
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/openai.svg" alt="OpenAI">
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/meta.svg" alt="Meta">
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/opentelemetry.svg" alt="OpenTelemetry">
  <img src="/cloudray-blog/assets/numberra-ai-plane/logos/astro.svg" alt="Astro">
</div>
<p class="mini-note">Logos are trademarks of their respective owners and are used for identification only. No affiliation or endorsement is implied. The Numberra app is built with Next.js and deployed on Cloudflare; this Cloudray blog is built with Astro and hosted on GitHub Pages.</p>

## The short version

| Layer | What it is | Role in the AI Plane |
|---|---|---|
| Front end | Next.js 16 static export, React 19, Tailwind 4 | Dashboard pages + one global `ChatBot` assistant (floating, sidebar, modal, full-screen) |
| Static host | Cloudflare Pages project `numberra-v1` | Serves HTML/JS/JSON/SVG/video from the edge with unlimited bandwidth on the free tier |
| API proxy | Cloudflare Pages Functions (`functions/api/ai/*`) | Same-origin proxy; loads the grounding asset via `env.ASSETS`; forwards via private service binding |
| AI proxy | Private Cloudflare Worker `numberra-ai-plane` | Auth, rate limit, validation, guardrails, retrieval, prompt build, model call, citations, insight JSON, Langfuse tracing |
| AI control plane | Cloudflare AI Gateway `numberra-ai` | Routing, analytics, logging, rate limiting and optional DLP/guardrail controls; metadata correlation |
| Inference | Workers AI `@cf/openai/gpt-oss-20b` + `@cf/meta/llama-guard-3-8b` | Grounded answer synthesis + safety classification; free/cheap-tier cloud GPUs |
| Grounding | Build-time bundle of 46 files (~174 KB) | `latest-stats`, `rag-context`, OKF concepts, SuburbScore and release schedule |
| Observability | Langfuse Hobby (US) over OTLP | Full internal trace tree, token/latency breakdown, prompts, tool I/O, guardrail verdicts |
| Data plane | 11+ GitHub Actions pipelines | Fetch/parse/validate official open data, commit static artifacts, deploy Pages |

The central principle is simple: **the model is allowed to write prose, not facts**. Facts are prepared deterministically by the data pipeline, retrieved deterministically by the Worker, and cited. The LLM turns the provided context into readable English.

## Watch it run: four short films

Each film is a dark-theme, captioned, silent walkthrough of a different slice of the system. They are short on purpose — the diagrams animate one step at a time, vendor icons pulse with the active component, and the caption explains what happens in each stage.

<div class="video-grid wide-figure">
  <div class="video-card">
    <video controls muted loop playsinline preload="metadata" poster="/cloudray-blog/assets/numberra-ai-plane/videos/01-data-plane-poster.png">
      <source src="/cloudray-blog/assets/numberra-ai-plane/videos/01-data-plane.mp4" type="video/mp4">
      <source src="/cloudray-blog/assets/numberra-ai-plane/videos/01-data-plane.webm" type="video/webm">
    </video>
    <h3>01 · Data plane: official APIs → static truth</h3>
    <p>ABS, RBA, ASIC, AEMO, NSW Planning and Open-Meteo become committed modules, derived JSON/OKF, and a compact AI grounding bundle.</p>
    <span class="video-meta">23 seconds · 7 chapters</span>
  </div>
  <div class="video-card">
    <video controls muted loop playsinline preload="metadata" poster="/cloudray-blog/assets/numberra-ai-plane/videos/02-e2e-request-poster.png">
      <source src="/cloudray-blog/assets/numberra-ai-plane/videos/02-e2e-request.mp4" type="video/mp4">
      <source src="/cloudray-blog/assets/numberra-ai-plane/videos/02-e2e-request.webm" type="video/webm">
    </video>
    <h3>02 · One question, end to end</h3>
    <p>Browser → Pages Function → private Worker → AI Gateway → Workers AI → citations and an optional insight report → Langfuse trace.</p>
    <span class="video-meta">29 seconds · 9 chapters</span>
  </div>
  <div class="video-card">
    <video controls muted loop playsinline preload="metadata" poster="/cloudray-blog/assets/numberra-ai-plane/videos/03-guardrails-poster.png">
      <source src="/cloudray-blog/assets/numberra-ai-plane/videos/03-guardrails.mp4" type="video/mp4">
      <source src="/cloudray-blog/assets/numberra-ai-plane/videos/03-guardrails.webm" type="video/webm">
    </video>
    <h3>03 · Guardrails that fail closed</h3>
    <p>Deterministic keyword/DLP checks first, then Llama Guard 3. Any error, empty verdict or invalid mode is a refusal — never a bypass.</p>
    <span class="video-meta">26 seconds · 8 chapters</span>
  </div>
  <div class="video-card">
    <video controls muted loop playsinline preload="metadata" poster="/cloudray-blog/assets/numberra-ai-plane/videos/04-tracing-poster.png">
      <source src="/cloudray-blog/assets/numberra-ai-plane/videos/04-tracing.mp4" type="video/mp4">
      <source src="/cloudray-blog/assets/numberra-ai-plane/videos/04-tracing.webm" type="video/webm">
    </video>
    <h3>04 · Observability without leaking internals</h3>
    <p>Correlation IDs, deterministic trace IDs, AI Gateway metadata and an OTLP span tree — all internal, with a protected lookup route.</p>
    <span class="video-meta">27 seconds · 8 chapters</span>
  </div>
</div>

## Inside the control plane: Cloudflare AI Gateway and Langfuse

The films show the flows; these dashboard views show the operator surfaces behind them. The first pair is the Cloudflare AI Gateway control plane (`numberra-ai`) — analytics and request metadata. The second pair is the internal Langfuse view — trace list and the detailed span tree with the `llm.chat` generation open.

<div class="screenshot-grid wide-figure">
  <figure>
    <img src="/cloudray-blog/assets/numberra-ai-plane/screenshots/cloudflare-ai-gateway.png" alt="Cloudflare AI Gateway dashboard reference view for numberra-ai showing requests, tokens, estimated cost, error rate, model routing and recent correlated requests">
    <figcaption><strong>Cloudflare AI Gateway overview — reference view.</strong> Configured gateway <code>numberra-ai</code>, Workers AI routes, zero-cost tier framing and recent requests keyed by <code>x-correlation-id</code>. Reconstructed from the real gateway configuration and representative telemetry; not a pixel capture of the production account.</figcaption>
  </figure>
  <figure>
    <img src="/cloudray-blog/assets/numberra-ai-plane/screenshots/cloudflare-ai-gateway-logs.png" alt="Cloudflare AI Gateway logs reference view showing request list, model metadata, guardrail status and correlated flow between browser, Pages proxy, Worker and GPT-OSS">
    <figcaption><strong>Cloudflare AI Gateway logs — reference view.</strong> Each call carries <code>x-correlation-id</code>, <code>x-usecase-id</code>, <code>x-surface</code>, <code>x-session-id</code>, <code>x-prompt-version</code> and <code>x-trace-id</code>. The log drawer shows how metadata ties the edge request to the internal trace without exposing prompts.</figcaption>
  </figure>
  <figure>
    <img src="/cloudray-blog/assets/numberra-ai-plane/screenshots/langfuse-traces.png" alt="Langfuse traces list reference view showing Numberra AI traces, correlation IDs, span chips, latency, token usage, status and timestamps">
    <figcaption><strong>Langfuse traces — reference view.</strong> The internal trace list for Numberra: grounded chats, insight requests, blocked guardrail attempts, correlation IDs, token usage and latency. Hobby tier on the US region.</figcaption>
  </figure>
  <figure>
    <img src="/cloudray-blog/assets/numberra-ai-plane/screenshots/langfuse-trace-detail.png" alt="Langfuse trace detail reference view showing the span tree, latency waterfall, selected llm.chat generation, grounded prompt input, output and token metadata">
    <figcaption><strong>Langfuse trace detail — reference view.</strong> The full internal story for one prompt: 17 spans, latency waterfall, <code>llm.chat</code> generation, grounded prompt input, output, token accounting, gateway metadata and guardrail verdict. Only operators can reach this surface.</figcaption>
  </figure>
</div>

> **Why layered diagrams and why films?** A static diagram shows boxes; a layered walkthrough plus a timed animation shows *responsibility and flow*. System context, runtime containers and Worker components map well onto an AI feature because the safety and observability layers have to be explained at the boundaries, not hidden inside a single "LLM" box.

## System map — context and boundaries

At the top level, Numberra is one software system connected to three groups of things: public data sources, the public reader, and Cloudflare's AI platform. GitHub Actions builds the static site from the data it fetched on a schedule. Langfuse sits outside the public path and receives traces only for internal operators.

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ai-plane/system-map.svg" alt="Animated dark-theme system map for Numberra showing readers, Australian public data sources, GitHub Actions, Numberra, Cloudflare AI Platform and Langfuse with vendor icons">
  <figcaption><strong>Animated dark-theme system map.</strong> Green flows are the request and data paths; the dashed blue flow is internal OTLP tracing. Vendor icons pulse with the active path; only the reader-facing request is public.</figcaption>
</figure>

The important boundaries in this picture:

- **Public data sources** are upstream of everything. Numberra does not call ABS, RBA or NSW Planning when a user asks a question; the scheduled pipelines fetch and normalise those sources first, and the AI is grounded on the same committed artifacts the site serves.
- **Public reader** talks to Numberra over HTTPS. The only browser-side interaction with AI is the `ChatBot` component and same-origin `/api/ai/*` calls.
- **GitHub Actions** is the data and deployment control plane. It refreshes data, runs build checks, and deploys the static export. It is also where the AI grounding bundle is generated.
- **Cloudflare AI Platform** hosts the control plane (`numberra-ai` AI Gateway) and inference (Workers AI). The Worker calls the AI binding directly with a gateway option, so no provider API key ever reaches the browser.
- **Langfuse** is an internal-only observability system. It is not on the user's critical path: if export fails, the chat answer still returns.

## The data plane: deterministic facts before any model

The AI feature only stays cheap and trustworthy because the data plane does the expensive, unglamorous work first.

Numberra runs more than eleven pipelines on GitHub Actions schedules. They download SDMX API responses, XLSX spreadsheets, CSVs, HTML pages and JSON feeds, then parse, validate and patch the TypeScript/JSON modules the site renders. A master registry (`lib/data-sources.ts`) records whether each source is live or still a seed and why. Release dates and "next release" labels are computed from the actual latest data points, not hardcoded.

The build then creates the derived assets the AI uses:

- `public/data/latest-stats.json` — headline ABS CPI/WPI, RBA cash rate and rent inflation;
- `public/data/rag-context.json` — a broader validated snapshot (ABS, RBA, ASIC, AEMO, GA, Open-Meteo);
- `public/okf/*.md` — 41 OKF concepts plus an index, written for both humans and retrieval;
- `public/data/suburb-scores.json` — the SuburbScore seven-dimension livability data;
- `public/data/release-schedule.json` — computed next-release calendar and freshness metadata;
- `public/data/ai-grounding.json` — a build-time bundle of the 46 files the Worker will use (~174 KB before minify).

The last item exists because of a production constraint: when a Pages Function tries to make a same-request HTTP fetch back to the Pages project, the subrequest can time out with **HTTP 522**. Instead, Pages Functions load the grounding asset from `env.ASSETS`, attach it to the Worker request as `groundingFiles`, and the Worker seeds its in-isolate cache. The Worker never trusts a client-supplied bundle: the Pages proxy deletes any browser-provided `groundingFiles` before forwarding.

That means the AI's context is **versioned with the static site**, reproducible from the build, and aligned with what a human sees on the dashboard.

## Runtime view — containers

Zooming in one level, the runtime is split into small, replaceable containers.

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ai-plane/runtime-containers.svg" alt="Animated dark-theme runtime container diagram showing the Next.js static export, Cloudflare Pages CDN and Functions, the private AI Plane Worker, AI Gateway, Workers AI, Langfuse and GitHub Actions with vendor logos and icons">
  <figcaption><strong>Animated dark-theme runtime view.</strong> The browser only talks to the Pages origin. The Worker is private and reached through the <code>AI_PLANE</code> service binding; AI Gateway and Workers AI stay on Cloudflare's platform side.</figcaption>
</figure>

### The browser

The front end is a Next.js static export (App Router, React 19, Tailwind 4). There is one global assistant mounted in `app/layout.tsx`: `ChatBot` holds the layout wrapper and `ChatPanel` renders the conversation. Users can switch between:

- floating widget (bottom-right, the default);
- right sidebar;
- centred modal with backdrop and body scroll lock;
- full-screen workspace.

The layout preference is stored per browser. The panel shows grounded answers with clickable citations, session history, retry/error states and an optional **Generate Insights Report** action. The client generates a `corr-<uuid>` per request, sends `x-correlation-id`, `x-session-id`, `x-usecase-id` and `x-surface`, and remembers the last correlation ID in `sessionStorage` for internal lookup.

### Cloudflare Pages: static CDN + Functions

`numberra-v1` serves the static export and runs Pages Functions for the API layer. The AI routes are `/api/ai/chat`, `/api/ai/insight` and the protected `/api/ai/internal/trace`. A shared helper (`functions/shared/ai-plane.mjs`) does four useful things:

1. Generates a correlation ID early if one is missing.
2. Loads `/data/ai-grounding.json` from `env.ASSETS` and attaches it to the Worker body.
3. Forwards metadata and debug headers, and strips client-supplied grounding data.
4. Prefers the `AI_PLANE` service binding over a public Worker URL; it also supports `AI_PLANE_URL` + `AI_PLANE_TOKEN` as a fallback.

The service binding is the key privacy property: **the Worker has no public route** (`workers_dev = false`). It is reachable from the Pages Function, not from the open internet.

### The private AI Plane Worker

`workers/ai-plane` is a TypeScript Worker with one main handler and small modules for auth, rate limiting, validation, guardrails, retrieval, prompt building, gateway calls, insight building, metadata, CORS and tracing. Its responsibilities, in order:

```
POST /v1/chat | /api/chat | /v1/insight | /api/insight
  → auth (optional shared token, constant-time)
  → per-IP fixed-window rate limit (20 req / 60s default)
  → JSON validation (≤512 KB body; message ≤500 chars; ≤6 history turns)
  → input guardrails (deterministic + Llama Guard 3, fail closed)
  → deterministic retrieval tools over Numberra data
  → prompt build (citation index, context ≤16k chars, prompt version)
  → model call through AI Gateway numberra-ai → Workers AI GPT-OSS 20B
  → output check + citation enforcement + optional InsightReport JSON
  → whitelisted public response + x-correlation-id
  → OTLP trace tree exported via waitUntil()
```

The Worker offers a small root and a `/health` endpoint. The chat model is `@cf/openai/gpt-oss-20b` with `max_tokens: 1024`, `temperature: 0.3`, and AI Gateway `skipCache: true` (chat is personalised by history; deterministic insight use cases can opt into caching later).

### AI Gateway and Workers AI

The inference call uses the Workers AI binding with a gateway object:

```ts
const response = await env.AI.run(
  model,
  { messages, max_tokens: maxTokens, temperature },
  {
    gateway: {
      id: "numberra-ai",
      metadata,       // x-correlation-id, x-usecase-id, x-trace-id,
                      // x-session-id, x-user-id, x-surface, x-prompt-version
      skipCache: true,
    },
  },
);
```

No gateway token is exposed to the browser. AI Gateway receives up to seven metadata entries (its binding limit is ten), provides analytics/logging/rate limiting/DLP controls, and lets the architecture later add provider overflow without changing the Worker's public contract. Currently Workers AI is the only backend; a Groq overflow route is designed but not wired.

### Langfuse

Langfuse Hobby (US region) receives OpenTelemetry traces at `/api/public/otel/v1/traces` with the Langfuse project headers and version 4 ingestion header. The Worker uses `waitUntil()` to export after composing the response, so a slow or unavailable Langfuse never delays or breaks a chat answer.

## One request, end to end

Let's follow a real question — *"What is the latest CPI?"* — through the containers.

1. **The browser** creates `corr-<uuid>`, adds the session and surface headers, and POSTs to `/api/ai/chat`.
2. **The Pages Function** generates a correlation ID if absent, reads the grounding asset from `env.ASSETS`, removes any client-supplied grounding files, and calls the Worker through `AI_PLANE`.
3. **The Worker ingress** authenticates, rate-limits and validates the body. It starts the Langfuse trace at ingress so rejected requests are visible too.
4. **Input guardrails** run the free deterministic checks, then Llama Guard 3 through AI Gateway. Any error or unclear verdict denies the request.
5. **Retrieval** runs a deterministic plan: `get_latest_stats`, `get_rag_snapshot`, `get_okf_concept`, plus `get_suburb_scores` or `get_release_schedule` when relevant. Each tool is a traced span with its fetch source (`prefetched_bundle`, `memory_cache` or `network`), bytes, cache age, HTTP status and citations.
6. **Prompt build** wraps the retrieved context in the `chat.grounded.v1` system prompt: answer only from Numberra data, cite claims with `[n]`, never invent numbers, respect stale-data warnings, stay under 160 words unless asked for detail.
7. **Inference** goes `env.AI.run(...)` → AI Gateway `numberra-ai` → Workers AI GPT-OSS 20B.
8. **Post-process** rejects an empty model answer with a safe fallback, enforces at least one citation marker, optionally builds a deterministic `InsightReport`, and composes the public JSON whitelist: `response`, `mode`, `model`, `correlationId`, `usecaseId`, `citations`, `toolsUsed`, and optional `insight`.
9. **Tracing** flushes the completed span tree to Langfuse via OTLP. Public callers receive `x-correlation-id`; trace IDs and trace links are only added for authorised debug requests.

The grounding cache is seeded from the prefetched bundle and lasts 300 seconds per isolate. The response cache is deliberately off for chat, because the same question with different history should not reuse an answer. That is a tiny cost control with a large correctness benefit.

## Inside the AI Plane Worker

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ai-plane/worker-components.svg" alt="Animated dark-theme component diagram inside the Numberra AI Plane Worker showing ingress, auth, rate limit, validation, guardrails, retrieval tools, prompt build, gateway client, output guard, citations, insight builder, response composer and Langfuse exporter with icons">
  <figcaption><strong>Animated dark-theme Worker internals.</strong> Numbered order is the request path. Every component carries an icon and emits observations into the same deterministic trace.</figcaption>
</figure>

The Worker is deliberately split into small functions rather than one giant prompt handler. That gives clean ownership:

| Component | Responsibility | Why it exists |
|---|---|---|
| Ingress | Resolve correlation ID, start trace, auth, rate limit, validation | Rejects early; traces rejected requests too |
| Guardrail input | Deterministic checks, then Llama Guard 3 | Cheap fast-path; fail closed; protects model budget |
| Retrieval planner | Choose tools from the question and always include base context | Deterministic grounding, not model-driven tool calling |
| Tool spans | Fetch/parse latest-stats, RAG, OKF, suburbs, schedule | Each fetch is visible with source, bytes and cache age |
| Prompt builder | Build system message with citation index and warnings | Versioned prompt (`chat.grounded.v1`), bounded context |
| Gateway client | Call AI Gateway + Workers AI with metadata | Single model chokepoint; free-tier route; future overflow |
| Output + post-process | Empty check, citation enforcement, insight builder | Keeps public contract stable; deterministic charts/metrics |
| Tracing | Collect observations and export OTLP | Internal visibility without coupling response success |

A subtle benefit of deterministic retrieval: the model cannot decide to call an arbitrary URL or invent a tool result. The tool plan is ordinary code, and the LLM only receives a bounded context block plus a citation index. That is "lightweight RAG" with tool-call semantics, without yet paying for a vector database.

## Guardrails that fail closed

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ai-plane/guardrail-flow.svg" alt="Animated guardrail flow showing deterministic keyword and DLP checks, Llama Guard 3 classification, failed-closed block path, grounded model inference, output check and public response boundary">
  <figcaption><strong>Animated dynamic view · guardrail flow.</strong> The red path is the fail-closed exit. A guardrail that cannot make a decision refuses the request.</figcaption>
</figure>

Guardrails run before any expensive model work wherever possible:

1. **Deterministic fast path (zero model cost):** reject empty or control-character messages; scan a narrow prompt-injection/abuse keyword list; detect email addresses and Luhn-valid payment card numbers when DLP is enabled.
2. **Llama Guard 3:** `@cf/meta/llama-guard-3-8b` through AI Gateway/Workers AI with `temperature: 0`, `max_tokens: 64`. The first line of the verdict must be exactly `safe`; `unsafe`, an empty response or an unparseable verdict is blocked.
3. **Fail closed:** invalid guardrail mode, missing AI binding, upstream error, timeout or any unexpected exception all produce a refusal. The public response is generic (`HTTP 403`, "Request blocked by safety policy."), while the internal trace records the reason and category.
4. **Output check and citations:** the current output guard rejects an empty model output and substitutes a safe fallback; citation enforcement adds a valid citation marker if needed. This is intentionally minimal today and is the next place I would add model-based output classification.

The guardrail is layered so that the free deterministic checks catch the obvious junk before spending a single Workers AI neuron on Llama Guard 3. In a personal project that matters: the most common abuse and PII cases cost almost nothing to reject.

## Observability without leaking internals

<figure class="wide-figure">
  <img src="/cloudray-blog/assets/numberra-ai-plane/trace-waterfall.svg" alt="Animated Langfuse trace waterfall showing spans for ingress, guardrails, retrieval tools, prompt build, model generation, output guard, citations and response composition">
  <figcaption><strong>Animated Langfuse-style waterfall · one prompt → one trace.</strong> Span bars are illustrative; the real trace stores actual latency, inputs, outputs, token usage and errors.</figcaption>
</figure>

I wanted **maximum internal visibility** of every prompt and response, while keeping it strictly off the public surface. The tracing design has three parts:

### Correlation ID strategy

- Browser generates `corr-<uuid>` before the request.
- Pages Function preserves or generates one; every AI response echoes `x-correlation-id`.
- Worker resolves the ID at ingress and derives a deterministic 32-hex OTel trace ID: a UUID maps directly to its hex form; other IDs are SHA-256 hashed. The same correlation ID always finds the same Langfuse trace.
- The correlation ID is copied onto every span and into AI Gateway metadata.
- Browser stores the last correlation ID in `sessionStorage` under `numberra-ai-last-correlation-id`.

### Span tree

```
numberra.ai.chat.grounded                 (root)
├─ ingress.auth
├─ ingress.rate_limit
├─ ingress.validation
├─ guardrail.input
│  ├─ guardrail.deterministic
│  └─ guardrail.llama_guard                (generation)
├─ retrieval                               (chain)
│  ├─ retrieval.plan
│  ├─ tool.get_latest_stats                (tool)
│  ├─ tool.get_rag_snapshot                (tool)
│  ├─ tool.get_okf_concept                 (tool)
│  └─ tool.get_suburb_scores / release_schedule (optional)
├─ prompt.build
├─ llm.chat                                (generation)
├─ guardrail.output
├─ postprocess.citations
├─ insight.build                           (optional chain)
└─ response.compose
```

Each observation captures what makes sense for its layer: full input/output messages, raw model response and reasoning when returned, token usage (input/output/reasoning/cached/neurons), model parameters, finish reason, response ID, gateway metadata, tool arguments/results, fetch source and bytes, guardrail verdict, per-span latency and root latency breakdown. Text fields are clamped at 64,000 characters by default.

### Internal-only lookup

Normal response bodies are a whitelist and never include trace IDs or trace links. A protected lookup path exists for the operator:

```powershell
GET /api/ai/internal/trace?correlationId=corr-...
# → { correlationId, traceId, langfuseTraceUrl, langfuseEnabled }
```

The route is localhost-only when `AI_DEBUG_TOKEN` is unset and returns a plain 404 to unauthorised callers in production. Authorised debug requests can also send `x-debug-trace: 1` (plus `x-ai-debug-token`) to get `x-trace-id` and `x-langfuse-trace-url` response headers for the current request.

That is the boundary: **operators get the full story; users get an answer, citations and a correlation ID**.

## Where AI is used — and where it is not

A personal project can accidentally sprinkle "AI" everywhere and make costs and correctness impossible to reason about. Numberra draws a sharp line.

| Stage | How it works | Is an LLM involved? |
|---|---|---|
| Fetching official data | GitHub Actions pipelines, SDMX/XLSX/CSV/HTML/JSON parsers | **No** |
| Deriving site data and grounding | Build scripts generate JSON, RAG context, OKF, SuburbScore, grounding bundle | **No** |
| Deciding which data to retrieve | Deterministic keyword/topic plan in the Worker | **No** |
| Answer synthesis | Workers AI GPT-OSS 20B over grounded context and citation index | **Yes** — primary chat LLM |
| Safety classification | Workers AI Llama Guard 3 on the user prompt | **Yes** — guard model |
| Citation enforcement | Deterministic post-processing | **No** |
| InsightReport metrics/charts | Deterministic builder from retrieved Numberra data | **No** |
| PDF/PPT export | Client-side jsPDF + Markdown outline | **No** |
| Legacy refresh summaries | `/api/notify` can call Workers AI Llama 3.2 3B when available | **Yes** — auxiliary, not chat |

This split is why the project can claim "grounded": the model is not the source of truth; it is a writer over facts that already exist in the repo and already appear on the public dashboard. It is also why the free tier is plausible: the expensive model call happens once per allowed question, after cheap deterministic retrieval and guardrails.

## Cost model: how this stays zero-to-minimal

The cost model is part of the architecture, not an afterthought.

| Cost centre | Choice | Zero/minimal-cost lever |
|---|---|---|
| Hosting / CDN | Cloudflare Pages free tier | Static export; prune RSC payloads to stay under 20k files; unlimited bandwidth on free plan |
| Runtime API | Pages Functions | Only lightweight proxying; no server to patch or pay for |
| AI proxy | Cloudflare Workers free tier | Worker is private; small bundle; in-memory rate limit with optional KV |
| Model routing | Cloudflare AI Gateway | Free analytics/logging/control plane; metadata correlation; optional gateway rate limits/DLP |
| Inference | Workers AI free/cheap allocation | GPT-OSS 20B + Llama Guard 3; `skipCache: true` for chat; 1024 output cap; 20 req/min abuse guard |
| Grounding | Build-time static bundle | 46 files (~174 KB) seeded into isolate cache; no vector DB subscription |
| Observability | Langfuse Hobby + OTLP | Sample rate 1 in production now; text cap; best-effort `waitUntil()` export |
| CI/CD | GitHub Actions free minutes | Build static export and direct `wrangler pages deploy`; Worker deploys are manual |

The project also uses a 16,000-character context cap and a 300-second grounding cache to keep prompts bounded. AI Gateway caching is intentionally off for chat (personalised history) but can be turned on for deterministic insight use cases later. The free tiers have limits; the honest answer is that they are generous enough for a personal dashboard, and the architecture can move individual pieces to paid tiers without redesigning the system.

## Field notes: what broke along the way

A few lessons that only showed up once the system was live:

- **The same-request 522 deadlock.** A Pages Function cannot reliably fetch its own Pages project in the same request. Moving the grounding bundle into a build asset loaded through `env.ASSETS` fixed both reliability and latency, and gave the Worker a deterministic cache seed.
- **GPT-OSS spends tokens thinking.** With a 300-token output cap, GPT-OSS could return an empty visible answer after spending its budget on internal reasoning. Raising `AI_MAX_OUTPUT_TOKENS` to 1024 fixed it; the tracing now captures `finish_reason`, reasoning text and detailed usage when the model returns them.
- **AI Gateway is not fully editable through Wrangler OAuth.** The gateway `numberra-ai` had to be created in the Cloudflare dashboard even though the Worker deploy worked from the CLI. The Worker now selects that named gateway in `wrangler.toml`; if it is deleted or renamed, inference fails closed.
- **Langfuse region matters.** The project lives in the US region (`us.cloud.langfuse.com`). Changing the host from the EU default to the US host was required for traces to land.
- **Static export file limits.** The ALL-NSW build emits thousands of pages and RSC payload files; the deploy workflow prunes optional `.txt` payloads while explicitly preserving `ads.txt`. Without that, the deployment crossed Cloudflare Pages' free-plan file cap.
- **Never trust client grounding.** The Pages proxy strips any `groundingFiles` supplied by the browser before attaching the authoritative bundle. The Worker still validates file paths and size limits as defence in depth.

## Replicate this architecture

If you want to build a similar personal AI features layer on free/cheap tiers:

1. **Start with a deterministic data plane.** Generate a small, versioned grounding asset at build time. Make the AI read the same facts as the UI.
2. **Put one private Worker in front of the model.** Keep provider keys and model routing server-side. Use a service binding from your web host if the platform supports it.
3. **Write the guardrail as code first.** Deterministic checks are fast, testable and free. Add a model-based classifier behind them and fail closed on any uncertainty.
4. **Do lightweight RAG, not vector RAG, until you need it.** A bounded context block with citations covers a surprising amount of ground for public-data dashboards.
5. **Version your prompt and trace everything.** A prompt version in metadata plus a correlation ID makes every answer reproducible. Export spans asynchronously so observability never takes down the chat.
6. **Decide the public boundary explicitly.** Whitelist response fields; keep prompts, tool raw outputs, guardrail internals and trace links internal. Add a protected debug lookup for the operator.
7. **Treat cost limits as product features.** Rate limits, token caps, context caps, cache TTLs and manual Worker deploys are all part of the reliability story.

## References and further reading

This article adopts the layered architecture narrative used by modern platform engineering deep-dives, the operational framing of Cloudflare's AI platform documentation, and the OpenTelemetry/Langfuse tracing conventions:

- [Cloudflare AI Gateway documentation](https://developers.cloudflare.com/ai-gateway/) — analytics, logging, caching, rate limiting, routing and provider controls.
- [Cloudflare Workers AI documentation](https://developers.cloudflare.com/workers-ai/) — serverless GPU inference and the model catalogue.
- [Langfuse: OpenTelemetry for LLM observability](https://langfuse.com/integrations/native/opentelemetry) — OTLP endpoint, project headers and trace attribute propagation.
- [OpenTelemetry GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/attributes-registry/gen-ai/) — the evolving attribute vocabulary for model calls and generations.
- [Cloudflare Pages Functions documentation](https://developers.cloudflare.com/pages/functions/) — same-origin API handlers and bindings.
- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) — the `output: 'export'` model behind the dashboard.

---

*Numberra is a personal project built for public-interest Australian data. If you want to follow the dashboard, visit [numberra.com.au](https://numberra.com.au). For more notes on cloud, virtualisation, accelerated computing and the systems in between, browse the [Cloudray archive](/cloudray-blog/#articles).*
