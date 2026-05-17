# Nexfolio

A no-code portfolio builder inspired by tools like FlowCV, but focused on personal websites and project portfolios.

## Current MVP Foundation

- Next.js app router
- TypeScript
- Tailwind CSS
- Supabase client/server helpers
- Live editor and preview
- Signup and login screens
- Dashboard and template selection flow
- One modern portfolio template, with room to add more later
- Demo published route at `/masood`
- Starter database schema
- Product and API docs

## Getting Started

Install dependencies:

```bash
npm install
```

Create `.env.local`:

```bash
cp .env.example .env.local
```

Add your Supabase values:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Run the app:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Main routes:

- `/signup`
- `/login`
- `/dashboard`
- `/dashboard/new`
- `/dashboard/demo/edit`
- `/masood`

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. Enable Google auth if you want social login.
   - Local callback URL: `http://localhost:3000/auth/callback`
   - Vercel callback URL: `https://your-domain.com/auth/callback`
5. Create storage buckets:
   - `avatars`
   - `project-images`
   - `resumes`

## Next Implementation Steps

1. Add auth pages.
2. Add dashboard route.
3. Persist portfolio edits to Supabase.
4. Fetch published portfolios by slug.
5. Add file uploads.
6. Add billing and premium templates later.
