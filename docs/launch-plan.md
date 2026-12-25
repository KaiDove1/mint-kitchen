# Launch plan

What it takes to (1) show the owner the new site next to the old one, and (2) put the new site live on
mint-kitchen.com. Checked 2026-12-25.

## Facts we found

| | Old site (Webador) | Notes |
| --- | --- | --- |
| Pages | Home, "0rder online" (spelled with a zero), Contact, Catering menu | No menu page at all |
| Contact | Form (name, email, message) sent through Webador | New site has phone/email only so far |
| Domain registrar | Registrar.eu / Openprovider, bought through Webador | Registered 2025-07-07, paid until **2027-07-07**, transfer-locked |
| DNS | Webador / Openprovider nameservers | `www` is a CNAME to Webador |
| Email on the domain | MX → `mail.webador.com`, SPF for Webador | Unknown whether anyone uses an @mint-kitchen.com address |

Old URLs that need redirects so links and Google results keep working:

- `/0rder-online` → `/` (order buttons are on every page now)
- `/catering-menu` → `/catering`
- `/contact` stays `/contact`

## Part 1: the comparison Google Doc (for the owner)

The new site is private, so the owner cannot click a link yet. The doc uses **screenshots** instead: nothing goes
public.

Contents:

1. Short intro: what the new site is and why.
2. A table of old vs new: ordering, hours and "open now", phones, catering menu, contact, speed, Google search.
3. Side-by-side screenshots for Home, Order/Menu, Catering, Contact, on a computer and on a phone.
4. Questions for the owner (see "Needed from the owner" below).
5. Next steps and what happens on launch day.

Decisions for us before it is sent:

- Who receives it (owner's email), and whether it is shared from our Google account or sent by email.
- Optional later: a private live preview the owner can click, behind a Cloudflare email login (Cloudflare Access).
  That needs preview URLs turned on, so only if we decide to.

## Part 2: getting the site live

### Needed from the owner

- [ ] Approval of the design (via the comparison doc).
- [ ] OK that the menu lives only on the Square ordering page (the site has no menu page).
- [ ] OK to use the photos (shot by Chime Studio) and the logo; full-size originals and a vector logo if they have them.
- [ ] Confirm hours, holiday closures, and Dosa Night details.
- [ ] Catering: portion sizes / pricing (or "ask for a quote"), vegetarian and spice markers.
- [ ] Do they use any @mint-kitchen.com email address? (The domain's email points to Webador.)
- [ ] Do they want a contact form like the old site, and which inbox should it go to?
- [ ] Access to the Webador account (or they do the domain steps with us), to unlock the domain and get the transfer code.
- [ ] Whose accounts the site should live in long-term (Cloudflare, GitHub). Today it is in our accounts.

### Work left on the site

- [x] Menu page removed (Dec 2026); "Browse the menu" links go to the Square ordering page.
- [ ] Contact form to replace Webador's (needs an email-sending service and spam protection, with keys stored in
      Cloudflare), or decide phone/email is enough.
- [ ] Redirects for the old URLs above.
- [ ] SEO: `sitemap.ts`, `robots.ts`, Restaurant structured data (JSON-LD), Open Graph image for link previews,
      `metadataBase`, page descriptions.
- [ ] Favicon from the logo (current one is the Next.js default), and a friendly 404 page.
- [ ] Holiday-hours notice (announcement bar driven by `src/data/`).
- [ ] Lighthouse (95+) and accessibility check on phone and desktop.
- [ ] Optional: Cloudflare Web Analytics (free, no cookie banner needed).

### Repo

- [ ] Merge PR #1 into `main`.
- [ ] Fix the failing "Workers Builds" check: disconnect builds until launch, then reconnect.

### Domain and hosting

Cloudflare Workers can only serve a custom domain whose DNS is on Cloudflare. Pointing Webador's DNS records at
Cloudflare will not work, so the domain's DNS has to move.

Recommended: **transfer the domain to Cloudflare Registrar** (at-cost renewal, DNS and hosting in one place).

1. In Cloudflare: add `mint-kitchen.com` as a site (free plan). Review the DNS records it imports.
2. If they use @mint-kitchen.com email: set up the replacement first (for example Cloudflare Email Routing to Gmail).
3. In Webador: unlock the domain and request the transfer (auth) code.
4. Change the nameservers to Cloudflare's (or start the transfer; Cloudflare needs its nameservers in place first).
5. Add the custom domains in `wrangler.jsonc` (`routes` with `custom_domain: true` for `mint-kitchen.com` and
   `www.mint-kitchen.com`), with `www` redirecting to the bare domain (or the other way round).
6. Deploy (`npm run deploy`) or reconnect Workers Builds so pushes to `main` deploy.
7. Check HTTPS, all pages, redirects, order links and phone links on a real phone.
8. Only after the domain has moved: cancel the Webador plan. Cancelling first could lose the domain.

Alternative: keep the domain at Webador but change its nameservers to Cloudflare, if Webador allows that.

### After launch

- [ ] Google Search Console: verify the domain, submit the sitemap.
- [ ] Google Business Profile: check website link, hours and photos match.
- [ ] Instagram bio link and DoorDash/Square profile links point to the site.
