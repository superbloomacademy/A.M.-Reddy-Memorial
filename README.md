# A.M. Reddy Memorial College of Engineering & Technology: website

The redesigned website for AMRN, Narasaraopet. Next.js 16 (App Router, JavaScript/JSX), Tailwind CSS 4, the "Blueprint" design.

## Run it on your computer

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # optional for development: forms work without it
npm run dev                  # http://localhost:3000
npm run build && npm start   # the production build, as Vercel runs it
```

In development, form submissions are saved to `.data/` (git-ignored, contains personal data).

## Deploy on Vercel

1. **Import the repo.** vercel.com → Add New → Project → import `superbloomacademy/A.M.-Reddy-Memorial`.
   Vercel detects Next.js; keep the default build settings. `vercel.json` runs the server code in Mumbai (`bom1`).
2. **Add storage for the forms (required).** Project → Storage → Marketplace → **Upstash for Redis** → create (free plan is enough) → connect to this project.
   This adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Without it, the enquiry and grievance forms show
   "could not save, please call the office", because Vercel's file system is read-only.
3. **Add environment variables.** Project → Settings → Environment Variables. Everything is listed with instructions in
   [`.env.example`](.env.example). Required for production:
   - `DATA_ENCRYPTION_KEY`, `FORM_SIGNING_SECRET`, `IP_HASH_SALT`: generate each with
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
     **Keep a safe copy of `DATA_ENCRYPTION_KEY`**: without it, saved names, phones and emails cannot be read.
   - Recommended: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` (Cloudflare Turnstile spam check).
   - Optional: `RESEND_API_KEY`, `NOTIFY_EMAIL`, `NOTIFY_FROM` (email alert for each new enquiry or grievance).
4. **Deploy.** Every push to `main` then deploys to production; other branches get preview links (never indexed by search engines).
5. **Domain.** Project → Settings → Domains → add `amreddyengineering.ac.in` and `www`, then change the DNS records at the
   domain registrar as Vercel shows. Old `.php` addresses redirect to the new pages automatically (`content/redirects.json`).

### Before switching the domain

The PDFs (about 890, 5.7 GB) are still served from the **old** server (`NEXT_PUBLIC_DOCS_BASE`). Before pointing
`amreddyengineering.ac.in` at Vercel, either move the PDFs to storage and set `NEXT_PUBLIC_DOCS_BASE` to its address,
or keep the old server reachable on a sub-domain (e.g. `docs.amreddyengineering.ac.in`) and set
`NEXT_PUBLIC_DOCS_BASE=https://docs.amreddyengineering.ac.in`. Otherwise every document link breaks.

## Reading form submissions

Enquiries and grievances are stored in Upstash Redis, with names, phones and emails encrypted. To export them to CSV,
put `KV_REST_API_URL`, `KV_REST_API_TOKEN` and `DATA_ENCRYPTION_KEY` in `.env.local` (Vercel → Storage → your database → `.env.local` tab), then:

```bash
npm run export:enquiries  > enquiries.csv
npm run export:grievances > grievances.csv
node --env-file=.env.local scripts/export-submissions.mjs upload <attachment-key> > attachment.pdf
```

The CSV files contain personal data. Keep them on a college computer and delete them when done.

## Where things are

| Path | What |
|---|---|
| `content/pages.js` | Site structure: every page and its sections (single source of truth) |
| `content/site.js` | College facts, contacts, departments, programmes |
| `content/legacy/pages.json` | Content migrated from the old website |
| `content/about.js`, `content/campus.js` | Condensed copy for the About and Campus life pages |
| `lib/department.js`, `lib/campus.js`, `lib/academics.js` | Turn migrated content into structured data for the designed pages |
| `lib/store.js`, `lib/redis.js` | Form storage (Redis on Vercel, files in development) |
| `lib/security.js`, `proxy.js`, `next.config.mjs` | Rate limits, bot checks, security headers, Content-Security-Policy |
| `scripts/remap-redirects.mjs` | Rebuild old-URL redirects after changing `content/pages.js` |

Rules for this site: pages stay one level deep (sub-topics are sections, not sub-pages); no sideways scrolling on phones
(tables become cards, chips wrap); JavaScript `.jsx`, not TypeScript.
