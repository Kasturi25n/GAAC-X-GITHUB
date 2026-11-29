# Deployment

Lagrange Point Explorer builds to static files (`dist/`) and is deployed on **Vercel**. Supabase is optional.

## Vercel

1. In Vercel, choose **Add New → Project** and import `g-aeroastro-c/GAAC-X-GITHUB` (or your fork).
2. Build settings:

   | Setting | Value |
   | --- | --- |
   | Framework preset | **Vite** |
   | Install command | `npm install` (default; `npm ci` also works because `package-lock.json` is committed) |
   | Build command | `npm run build` (runs `tsc -b`, then `vite build`) |
   | Output directory | `dist` |
   | Node.js version | 22.x (or 24.x) |

3. **SPA rewrite.** `vercel.json` is already in the repo:

   ```json
   { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
   ```

   Without it, reloading a deep link such as `/missions/jwst` would return a 404. Vercel serves real files such as `/images/...` and `/assets/...` before applying rewrites.

4. **Environment variables** (optional, only for progress sync). Add them under *Project Settings → Environment Variables*, for Production and Preview:

   | Name | Value |
   | --- | --- |
   | `VITE_SUPABASE_URL` | `https://<project-ref>.supabase.co` |
   | `VITE_SUPABASE_ANON_KEY` | anon / publishable key |

   These are inlined into the JavaScript at build time, so they are **public**. **Never** add the Supabase `service_role` / secret key, because it would be exposed to every visitor. The app refuses to use such a key, but the key would still be leaked in the bundle. After changing variables, **redeploy**, because a rebuild is needed.

5. Click **Deploy**. Later pushes to `main` deploy to production, and pull requests get preview URLs when the GitHub integration is enabled.

Other static hosts work too (serve `dist/` and rewrite unknown paths to `/index.html`), but only Vercel is configured in this repo.

## Supabase (optional)

Follow **[supabase/README.md](supabase/README.md)**:

1. Create a project.
2. Run `supabase/migrations/0001_progress.sql` (SQL Editor, or `supabase link` + `supabase db push`).
3. Enable the Email provider (magic links).
4. Under *Authentication → URL Configuration*:
   - set **Site URL** to your production origin, e.g. `https://<your-project>.vercel.app` or your custom domain;
   - add these **Redirect URLs**:
     - `https://<your-domain>/about`. The app sends users back to `/about` after the magic link.
     - `http://localhost:5173/about`, for local development.
     - optionally, a wildcard for Vercel preview deployments, e.g. `https://*-<your-team>.vercel.app/about`, if you want sync to work on previews.
5. Copy the project URL and anon key into Vercel's env vars (above) and redeploy.

## Post-deploy checklist

- [ ] Home page loads, and fonts and mission images appear.
- [ ] Deep links work after a hard reload: `/explore/L2`, `/missions/jwst`, `/learn/why-l1`, `/activities?a=matching`.
- [ ] An unknown URL (e.g. `/nope`) shows the not-found page.
- [ ] The Explorer 2D diagram works, the 3D view loads (or falls back to 2D with a notice when WebGL is unavailable), and the browser console shows no errors.
- [ ] Completing a lesson or quiz updates progress, and the progress survives a reload.
- [ ] Without Supabase: the About page says progress is stored only in this browser.
- [ ] With Supabase: the magic link arrives, redirects to `/about`, shows "synced", and progress appears on a second device.
- [ ] Footer and About links to the GitHub repo and `CONTRIBUTING.md` resolve.
- [ ] A quick Lighthouse or axe check shows no new accessibility regressions.
