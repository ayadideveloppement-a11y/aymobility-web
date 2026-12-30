# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server (http://localhost:5173)
npm run build     # Production build → dist/
npm test          # Tests du mapping formulaires → backend (node --test, Node ≥ 22.18)
```

For the backend API endpoint locally, use `vercel dev` (requires Vercel CLI: `npm i -g vercel`). The `npm run dev` command alone won't execute `api/contact.ts`.

No linting configured. Forms send to the shared Firebase backend (`submitRequest`) when `VITE_SUBMIT_REQUEST_URL` is set, with EmailJS as fallback — see `BACKEND-COMMUN.md`.

## Architecture

**Stack:** React 18 + Vite 6 + TypeScript + Tailwind CSS v4 + react-router v7 (SPA, not Next.js)

**Deployment:** Vercel, configured in `vercel.json`. All non-API routes rewrite to `index.html` for client-side routing. The `api/` directory contains Vercel Serverless Functions (Node.js).

### Source layout

```
src/
  main.tsx              — React entry point
  app/
    App.tsx             — Router, layout shell, SEO meta updates, page transitions
    pages/              — Route-level components (lazy-loaded): Home, Installation, Maintenance, Solaire, Contact, About, NotFound
    components/         — Shared section components (Hero, Navigation, Footer, etc.)
    components/ui/      — shadcn/ui primitives + custom UI atoms (FloatingWhatsApp, ReassuranceBar, WaveUnderline)
  config/
    site.config.ts      — Single source of truth for all site data: contact info, social links, certifications, promises
    tn.config.ts        — Tunisian market variant (TODO — fields empty, extends site.config)
  hooks/
    useSiteConfig.ts    — Hook to consume siteConfig
  styles/               — Global CSS, Tailwind entry, font imports
api/
  contact.ts            — Vercel Serverless Function: POST /api/contact, sends emails via Resend
```

### Key conventions

- **`src/config/site.config.ts` is the single source of truth** for all business data (phone, email, WhatsApp, social URLs, zone, promises). Always read from there, never hardcode contact info in components.
- **Page SEO** (title + meta description) is managed in `App.tsx` via the `PAGE_SEO` map — update it when adding/renaming routes.
- **Lazy loading:** all page components are `lazy()`-imported in `App.tsx` for code splitting.
- **`@` alias** resolves to `src/` (configured in `vite.config.ts`).
- **Brand color:** `#1A5C2A` (dark green) — used throughout inline styles and Tailwind.
- **Fonts:** Bricolage Grotesque (headings) + Plus Jakarta Sans (body), loaded from Google Fonts in `index.html`.

### Backend / email

`api/contact.ts` requires `RESEND_API_KEY` set as an environment variable (Vercel dashboard or `.env.local`). It sends two emails on form submission: an internal notification and a client confirmation.
