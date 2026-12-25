@AGENTS.md

# Mint Kitchen website

New website for **Mint Kitchen**, replacing the old Webador site at https://www.mint-kitchen.com/.
Every agent working in this repo should read this file first.

## The business (source of truth until the owner says otherwise)

- Takeout-only **South Indian and Sri Lankan** restaurant in Charlottesville, VA.
- Address: 221 Carlton Road, Suite 1, Charlottesville, VA 22902
- Phone: (434) 229-6121
- Email: mintkitchen25@gmail.com
- Hours (takeout):
  - Thursday 5:30 pm – 8:30 pm
  - Friday 5:00 pm – 8:00 pm (**Dosa Night**)
  - Saturday 12:00 pm – 7:30 pm
  - Closed Sunday – Wednesday
- Online ordering (keep these, we do not build our own ordering):
  - Pickup (Square): https://mint-kitchen.square.site
  - Delivery (DoorDash): https://www.doordash.com/store/mint-kitchen-charlottesville-charlottesville-35277102/75080747/
  - Pickup on DoorDash: same DoorDash store link (the old site has it as a third button)
- Instagram: https://instagram.com/mint_kitchen_25
- Catering: offered; 34 dishes, no prices and no request form yet. The list lives in `src/data/catering.ts`.
- Tone: warm, welcoming, proud of tradition ("every dish crafted with care").

Business facts live in `src/data/` as typed data, never hard-coded in components.
Do not invent prices, dishes, hours, reviews or awards. If something is unknown, leave a clear `TODO(owner)` comment.

## Stack

- Next.js (App Router, TypeScript, Tailwind CSS v4), npm.
- Hosted on **Cloudflare Workers** via `@opennextjs/cloudflare` (config: `wrangler.jsonc`, `open-next.config.ts`).
- Do **not** use `export const runtime = "edge"`; it is not supported by the adapter.
- Commands:
  - `npm run dev` – local dev
  - `npm run build` – Next.js build (also used by the Cloudflare build)
  - `npm run preview` – build and run in the Cloudflare Workers runtime locally
  - `npm run deploy` – build and deploy to Cloudflare (only at launch; see below)
  - `npm run deploy:preview` – build and upload a Cloudflare preview (not used until launch)
  - `npm run lint`

## Goals for the new site

1. Mobile-first; most visitors are on phones looking for hours and "Order now".
2. Order Pickup / Order Delivery buttons visible on every page.
3. No menu page (removed Dec 2026 at the user's request): the live menu and prices are on the Square ordering page. A catering page with an inquiry form.
4. Hours, address, map link and tap-to-call everywhere it helps.
5. Fast (Lighthouse 95+), accessible (WCAG AA), good local SEO (Restaurant JSON-LD, sitemap, Open Graph).

Design references (other restaurant sites to borrow ideas from, not copy): `docs/design-references.md`.

## How we work (agents)

- **The site is not public yet.** The only deployed copy is a private preview for the owner at
  https://mint-kitchen.mintkitchen-preview.workers.dev, behind Cloudflare Access (sign-in by emailed code; only
  mintkitchen25@gmail.com and members of the Cloudflare account get in). `workers_dev` is `true` for that preview;
  `preview_urls` stays `false`. Never remove Access, turn on preview URLs, or connect hosting unless the user asks.
  Update the preview with `npm run deploy` only when the user asks. Review work locally: `npm run dev` (http://localhost:3000), and `npm run preview` (http://localhost:8787)
  to check it in the Cloudflare runtime.
- Code lives on GitHub (`KaiDove1/mint-kitchen`). Every change goes on a branch and a pull request into `main`.
- Launch (later, when the user says so): connect mint-kitchen.com as a custom domain, reconnect Workers Builds so pushes to
  `main` deploy, then switch DNS away from Webador.
- One agent per area, each on its own branch, avoiding overlapping files:
  - design system & layout (`src/app/layout.tsx`, `src/components/ui/*`, `globals.css`)
  - content & data (`src/data/*`, menu/catering pages)
  - forms (`src/app/contact/*`, `src/app/catering/*` form, server actions)
  - SEO (`src/app/sitemap.ts`, `robots.ts`, metadata, JSON-LD)
- Run `npm run lint` and `npm run build` before opening a PR.
- Secrets go in Cloudflare (dashboard or `wrangler secret put`) and `.dev.vars` locally, never in git.
