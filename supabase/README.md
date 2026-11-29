# Optional Supabase progress sync

Lagrange Point Explorer works fully without a backend: progress lives in the
browser's `localStorage`. Supabase is only needed if you want learners to be able
to **optionally** sign in with an email link and sync progress across devices.
There is no login wall and no profile table.

## Setup

1. **Create a project** at [supabase.com](https://supabase.com) (the free tier is enough).
2. **Run the migration.** In the dashboard open *SQL Editor*, paste the contents of
   [`migrations/0001_progress.sql`](migrations/0001_progress.sql) and run it.
   (With the Supabase CLI: `supabase link` then `supabase db push`.)
   This creates `learning_progress` and `quiz_attempts` with row-level security so
   each user can only read, insert and delete their own rows.
3. **Enable email auth.** *Authentication → Sign In / Providers → Email*: make sure
   it is enabled. Magic links are used, so no passwords are involved.
4. **Set redirect URLs.** *Authentication → URL Configuration*: set *Site URL* to
   your deployed origin (e.g. your Vercel URL) and add these to *Redirect URLs*:
   - `http://localhost:5173/about` (local development)
   - `https://<your-domain>/about`
5. **Set environment variables.** Copy `.env.example` to `.env.local` and fill in
   values from *Project Settings → API*:

   ```
   VITE_SUPABASE_URL=https://<project-ref>.supabase.co
   VITE_SUPABASE_ANON_KEY=<anon / publishable key>
   ```

   On Vercel, add the same two variables in the project settings and redeploy.

> Only ever use the **anon / publishable** key. It is public by design and safe
> because of the RLS policies. Never put the `service_role` / secret key in any
> frontend env var; the app refuses to start the client if it detects one.

## How sync behaves

- Without the env vars, the sync code does nothing and the About page explains
  that progress is stored on this device.
- After signing in, remote and local progress are merged (lessons: union; quiz
  attempts: deduplicated by quiz id + timestamp), and new local activity is
  mirrored to Supabase.
- If Supabase is unreachable, the app keeps working and shows
  "Sync unavailable — progress saved on this device".
- Deleting a user in *Authentication → Users* deletes all of their progress rows.
