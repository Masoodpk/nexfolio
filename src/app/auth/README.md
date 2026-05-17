# Auth Setup

Authentication is wired through Supabase Auth.

Implemented:

- Email/password signup
- Email/password login
- Google OAuth start and callback route
- Logout
- Session refresh middleware
- Protected dashboard, create, and editor routes

Required env values:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3001
```

Supabase dashboard settings:

- Add `http://localhost:3001/auth/callback` to redirect URLs for local development.
- Add your production callback URL after deployment.
- Enable Google provider if you want Google login.
