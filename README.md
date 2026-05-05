# RocketOS MVP

Internal full-stack MVP for **RocketRolla** and **Streamfic**.

## Stack
- Next.js + TypeScript + Tailwind CSS
- Supabase (schema + seed included)
- Vercel-ready

## Setup
1. `npm install`
2. Copy `.env.local.example` to `.env.local` and fill Supabase keys.
3. Run SQL in Supabase: `supabase/schema.sql` then `supabase/seed.sql`.
4. `npm run dev`

## Environment
Create `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Modules
- Dashboard
- Artist CRM
- Creator CRM
- Partner CRM
- Contact Finder (manual/compliance-first)
- Catalog Deal Analyzer (CSV with messy column handling)
- Partner Match Engine (rule-based)
- Outreach Generator
- Deal Room

## Folder structure
- `pages/` route modules and UI pages
- `components/` reusable UI blocks
- `lib/` data models, sample data, Supabase client
- `supabase/` SQL schema and seed files

## Deployment (Vercel)
1. Push to GitHub.
2. Import project in Vercel.
3. Set env vars from `.env.local`.
4. Deploy.

## Next feature recommendations
- Supabase Auth + RLS policies by team role
- True CRUD forms with server actions/API routes
- Persist outreach logs + activities to Supabase
- Rich deal room docs and file storage
- Better analytics charts and trend decomposition
