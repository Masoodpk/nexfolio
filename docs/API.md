# API and Data Access Plan

This app can start without a custom REST API because Next.js server actions and Supabase client APIs cover the MVP well.

## Main Operations

### Create Portfolio

Input:

```ts
{
  title: string;
  slug: string;
  templateId: string;
}
```

Writes to:

- `portfolios`
- initial rows in `portfolio_sections`

### Update Portfolio Content

Input:

```ts
{
  portfolioId: string;
  sections: PortfolioSection[];
}
```

Writes JSON content to `portfolio_sections.content`.

### Publish Portfolio

Input:

```ts
{
  portfolioId: string;
  published: true;
}
```

Public page lookup:

```ts
GET /[slug]
```

Server fetches the published portfolio by slug and renders the selected template.

## Suggested App Routes

- `/` builder demo or landing entry
- `/dashboard` user portfolios
- `/dashboard/new` create portfolio
- `/dashboard/[portfolioId]/edit` editor
- `/[slug]` published portfolio

## Storage Buckets

- `avatars`
- `project-images`
- `resumes`

Keep buckets private first. Use signed URLs for editor previews and public URLs only for published assets.
