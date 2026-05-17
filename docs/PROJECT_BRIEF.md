# Nexfolio Project Brief

## Product

Nexfolio is a no-code portfolio builder for students, developers, designers, freelancers, and creators.

The core promise:

> Choose a template, add your content, preview instantly, and publish a polished portfolio.

## Name Ideas

- Nexfolio
- FolioFlow
- Portlio
- Craftfolio
- FolioMint
- Caseboard
- Workfolio
- Showstack
- Portico
- FolioForge
- Buildfolio
- Skillfolio
- ProfileDeck
- Launchfolio
- FolioSpace

Recommended name for this repo: **Nexfolio**.

Why it works:

- Short and brandable
- Sounds modern and product-ready
- Connects "next" + "portfolio"
- Flexible enough for AI, resumes, templates, analytics, and custom domains later

## MVP Scope

Build only the essentials first:

- Email and Google auth
- User dashboard
- Create and edit portfolio
- Template selector
- Hero, about, skills, projects, experience, education, contact, social links
- Live preview
- Publish by slug, such as `/masood`
- Image uploads for profile and projects

## Future Features

- Premium templates
- Custom domain support
- Portfolio analytics
- AI writing assistant
- Resume import
- PDF export
- Drag and drop section ordering
- Theme marketplace
- Team or agency portfolios

## Recommended Stack

- Next.js for app, routing, SEO, and published pages
- TypeScript for safer data structures
- Tailwind CSS for fast UI building
- Supabase Auth for login/signup
- Supabase Postgres for portfolio content
- Supabase Storage for images and resume files
- Vercel for deployment

## Data Architecture

The most important product decision is this:

Use one portfolio data shape and render it through many templates.

Example:

```tsx
<StudioTemplate data={portfolioData} />
<SignalTemplate data={portfolioData} />
<CanvasTemplate data={portfolioData} />
```

This lets users switch templates without rewriting their content.

## Folder Notes

- `src/components/builder` contains the editing experience.
- `src/templates` contains the template registry and actual portfolio layouts.
- `src/types/portfolio.ts` defines the shared portfolio data structure.
- `src/lib/supabase` contains client and server Supabase helpers.
- `supabase/schema.sql` contains the starter database model.

## Build Order

1. Finish auth and dashboard.
2. Save editor data into Supabase.
3. Replace the demo `/masood` page with live slug fetching.
4. Add image uploads.
5. Polish 3 templates until they look premium.
6. Deploy to Vercel.
