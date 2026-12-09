# Hamrex Properties — website

A rebuild of hamrexproperties.org on Next.js (App Router) + Tailwind, reading the
same property database that powers the WhatsApp assistant.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where the property data comes from

`src/data/estates.json` is a snapshot of the `properties` table in Supabase.
Before every production build (`prebuild`), `scripts/sync-estates.mjs` refreshes
it from the MCP server's public feed:

```
https://hamrex-mcp.onrender.com/api/properties
```

- If the feed is unreachable, the build keeps the committed snapshot rather than
  failing. Run `npm run sync` to refresh manually.
- Override the source with `ESTATES_FEED_URL` if the MCP server moves.
- Adding, editing or removing a property in Supabase updates the website on the
  next build, and the WhatsApp assistant immediately (it reads the database live).

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, featured estates, how it works, payment plans, locations, services, proof, CTA |
| `/properties` | Full inventory with search, location, type, max-price filters and sorting |
| `/properties/[slug]` | Estate detail: price, documents, facts, map link, related estates |
| `/about` | Mission, how we work, team, office |
| `/contact` | Contact channels, WhatsApp assistant, office map, inspection booking |

## Editing content that is not in the database

Company details, services, testimonials, team and navigation live in
`src/lib/site.ts`. Property copy lives in Supabase (or the snapshot).

## Deploy

1. Push this folder to GitHub.
2. Vercel → **Add New → Project** → import the repo. Framework is detected as
   Next.js; no settings to change.
3. Optional environment variable: `NEXT_PUBLIC_SITE_URL` (the final domain), used
   for canonical metadata and JSON-LD.
4. Point the domain in Vercel → Settings → Domains once you are ready to replace
   the WordPress site.

Every deploy runs the sync step, so the site always tracks the live inventory.

## Design notes

- Palette: the company's own brand colours — primary `#109EDA`, accent `#1141A2`,
  secondary `#54595F`, surface `#F2F8FC` — remapped onto the design tokens in
  `src/app/globals.css`.
- Type: Fraunces (display) + Inter (text), loaded through `next/font`.
- Photography lives in `public/images/estates/` and is mapped to listings by slug
  in `src/lib/estate-media.ts` (kept out of `estates.json`, which is regenerated
  on every build). Estates without a photo fall back to generated SVG plot
  artwork, so the grid never has empty holes.
- WhatsApp links point at the Meta test number while the production business
  number is pending. Change `site.whatsapp` in `src/lib/site.ts` to
  `2348148143267` when the real line goes live.
