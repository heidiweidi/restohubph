# Restohub Trading Co. — website

Unconventional B2B storefront for a Philippine non-perishable supply house.
The landing page is a conversation, not a catalog: buyers say what they need
the way they would say it to a supplier on the phone, and the desk pulls the
right items, pack sizes and lead times.

**Stack:** Next.js 15 (App Router, static export) · TypeScript · Tailwind CSS v4 ·
daisyUI (emerald theme) · deployed on Cloudflare Pages

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build` (static export to `out/`), `npm run typecheck`,
`npm run preview` (build + serve via Cloudflare's own local runtime — the
truest local preview of production), `npm run deploy` (manual push, see
below — not needed for the Git-connected setup this project uses).

## Decisions baked in

| Area | Choice |
|---|---|
| Sales agent | Scripted, deterministic intent engine — no API key, no per-message cost |
| Onboarding | Apply → `pending` → Restohub approves |
| Pricing | Quote-only (RFQ). No list prices anywhere |
| Data | Typed catalog in `lib/catalog.ts`; session state in `localStorage` |

## Map

```
app/
  page.tsx            The desk — conversation as the landing page
  catalog/            Full catalog, search + category filter
  request/            The quote sheet: quantities, notes, urgency, send
  onboarding/         Four-step corporate application
  portal/             Account status, unlocked capabilities, past requests
components/
  Agent.tsx           Conversation UI (messages, chips, product rails)
  ProductCard.tsx     Quote-only card: pack, MOQ, lead time, origin
  Rail.tsx            Vertical nav rail (desktop) + bottom bar (mobile)
  Shell.tsx           Chrome for the non-conversational pages
lib/
  agent.ts            respond(input, memory) -> (reply, memory)
  catalog.ts          Products, categories, weighted keyword search
  store.tsx           React context: sheet, account, submitted requests
  types.ts            Domain types
```

## The agent

`lib/agent.ts` exports one pure function:

```ts
respond(input: string, memory: AgentMemory): { reply: AgentReply; memory: AgentMemory }
```

It matches on intent first (urgent sourcing, accounts, pricing, terms,
delivery, MOQ, perishables, about, human handoff), then category, then falls
back to weighted keyword search across product names, tags and local names —
`sili`, `toyo`, `harina`, `paminta` all resolve.

An `AgentReply` carries paragraphs, quick-reply chips, product cards, an
optional CTA link and a footnote. **Nothing else in the app knows how the
reply was produced.** To move to a real LLM, keep the signature, call an API
route inside it, and have the model return the same shape — the UI does not
change.

Conversation memory lives in a ref inside `components/Agent.tsx`, so it never
triggers a re-render and survives React Strict Mode's double-invocation.

## Pricing model

Quote-only, deliberately. A hotel group and a single canteen should not read
the same number, and a published price would be wrong for both. Product cards
show what a buyer actually decides on — pack size, MOQ, lead time, origin —
and the request sheet flags lines below MOQ rather than blocking them.

## Onboarding

Four steps: Business → Contact → Verification → Review. TIN and permit
reference are optional at application time (needed before first delivery),
and DTI registration substitutes for SEC for sole proprietors.

Applications land as `pending`. The portal shows which capabilities are live
versus locked, and carries a **Simulate approval** button so the approved
state is walkable without a back office.

## Swapping in a real backend

Everything mocked is isolated to two files:

- `lib/catalog.ts` — replace `PRODUCTS` with a DB read; `searchProducts`
  becomes a query. Keep `Product`.
- `lib/store.tsx` — replace the `localStorage` effects with server actions
  and a real session. Keep the context surface (`addLine`, `submitRequest`,
  `applyForAccount`, …) and no page needs editing.

Delete `simulateApproval` when a real approval queue exists.

**Note for later:** if `store.tsx` moves to server actions or an API route,
the site is no longer 100% static and `output: "export"` in
`next.config.ts` has to come out. Cloudflare Pages can still host that —
either through the `@cloudflare/next-on-pages` adapter (runs Next's server
on Workers) — but that is a different setup than what is here today.

## Not built yet

Auth, admin approval queue, quote pricing back-office, order history beyond
requests, multi-user accounts, product images, custom-print packaging flow.

## Deployment — Cloudflare Pages

The whole site is client-rendered (no API routes, no server actions, no
cookies/dynamic rendering — just React state and `localStorage`), so
`next build` exports it to plain static files in `out/` via `output:
"export"` in `next.config.ts`. Cloudflare Pages serves that directly; there
is no server to run.

**One-time setup:**

1. Push this repo to GitHub (see the repo's own setup notes if this is a
   fresh clone).
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git** → select the repo.
3. Build settings:
   | Setting | Value |
   |---|---|
   | Framework preset | Next.js (Static HTML Export) |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Environment variable | `NODE_VERSION` = `20` (or `22`) |
4. Save and deploy. Every push to the connected branch redeploys
   automatically after this.

**Local preview that matches production** (Cloudflare's own runtime, not
just `next dev`):

```bash
npm run preview
```

**Manual one-off deploy** without waiting on a Git push (rarely needed once
Git-connected deploys are set up):

```bash
npm run deploy
```

`wrangler.toml`'s `name` must match the Cloudflare Pages project name for
`npm run deploy`/`npm run preview` to target the right project — the
Git-connected dashboard flow above does not read this file at all.
