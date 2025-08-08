
# Agency Client Portal MVP

A minimal starter to get the client portal live on Vercel with Postgres and Prisma.

## Quick start

1. Clone and install
```bash
npm i
cp .env.example .env
```
2. Set `DATABASE_URL` to your Neon or Supabase Postgres URL. Set `NEXTAUTH_SECRET` to any long random string.
3. Init the database
```bash
npx prisma migrate dev --name init
npm run seed
```
4. Run locally
```bash
npm run dev
```
5. Deploy to Vercel
- Push to GitHub
- Import repo in Vercel
- Add env vars from `.env`
- First deploy will build the app

## What is included
- Next.js 14, Tailwind, basic layout and pages
- Prisma schema for orgs, users, clients, tickets, comments, assets, weekly reports, newsletters, PR items
- Seed script to create an org, a client, an admin user, and one sample ticket

## Next steps
- Add NextAuth routes and email login
- Build forms and API routes for tickets and weekly reports
- Wire file uploads to S3 or R2
- Embed Looker Studio for reporting
- Add role based access checks on API routes


## Auth
Go to /login and use the seeded admin, email admin@youragency.com, password admin123. Replace with NextAuth email or OAuth later if needed.

## File uploads
Set STORAGE_ENDPOINT, STORAGE_BUCKET, STORAGE_KEY, STORAGE_SECRET in .env for S3 or Cloudflare R2. The endpoint can be like https://xxxx.r2.cloudflarestorage.com for R2, region auto is fine.

## Weekly report email
Set EMAIL_API_KEY and EMAIL_FROM for Postmark. Open the Weekly Report page, fill in the fields, click Send to Client.
