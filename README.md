# Club Forza — Dwarka Sector 17

A responsive React, TypeScript and Vite website for Club Forza's Dwarka Sector 17 branch. The visual system follows the supplied Instagram references: electric blue, near-black surfaces, angular accents and condensed athletic display type. Campaign imagery is local; it is explicitly identified as illustrative and does not claim to show the branch.

## Routes

- `/` — Home
- `/about` — Club philosophy
- `/programs` — Training interests and current-availability caveat
- `/membership` — Enquiry options and membership form
- `/gallery` — Filterable campaign gallery with keyboard-accessible lightbox
- `/contact` — Verified address and phone, directions and contact form
- `/privacy` and `/terms` — Basic site notices
- Any unmatched path — custom 404

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
```

Create a local `.env` from `.env.example` when configuring a deployment. `npm run build` type-checks, builds the static site to `dist/`, and writes `sitemap.xml` when `VITE_SITE_URL` is set. `npm run preview` serves the production build locally.

Run `npm test` for component interaction checks and `npm run typecheck` for a standalone TypeScript check.

## Enquiries

Without a deployed `/api/leads` endpoint, the form never reports a successful save. It offers a prefilled WhatsApp message instead. WhatsApp, phone and Instagram links work without backend credentials.

To persist leads on Vercel:

1. Create a Supabase project and run `supabase/migrations/202610260001_create_leads.sql`.
2. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel's server environment. Keep the service role key server-only; never add it to a `VITE_` variable.
3. Deploy to Vercel. The function at `api/leads.ts` validates input with Zod, applies a small per-runtime IP rate limit, rejects oversized requests and honeypot submissions, and inserts through the Supabase REST API.
4. The in-memory rate limit is a basic first layer, not a distributed limit. For higher traffic, add a shared rate-limit service and review retention/access procedures with the business.

The SQL enables row-level security and grants no public access. Only the server's service role can write leads. There is no public admin UI.

## Site details

`src/data/siteConfig.ts` is the source of truth for the branch address, phone, Instagram profile, launch announcement switch, and analytics configuration. It intentionally leaves hours, prices, active offers and facilities unconfirmed. Training categories are presented as enquiry interests, not guaranteed services.

Optional analytics identifiers are listed in `.env.example`, but no non-essential tracking code loads until a consent-aware integration is added. `trackEvent` provides event hooks for future GA4, GTM or Meta integrations.

Set `VITE_SITE_URL` to the approved production origin to generate route-specific canonical links and a sitemap. No domain has been assumed.

## Deploy

The static frontend can be deployed to any static host that supports SPA rewrites; `vercel.json` includes a fallback for client routes while leaving `/api/*` available to Vercel Functions. Configure `VITE_SITE_URL` at build time. Configure Supabase secrets only in the server environment when lead storage is ready.

## Asset note

The hero and campaign images are generated visual concepts. They are not photographs of Club Forza Dwarka Sector 17. Replace them with approved branch photography before presenting them as venue imagery.
