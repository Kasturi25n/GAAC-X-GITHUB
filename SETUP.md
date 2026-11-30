# Setup

How to run Lagrange Point Explorer on your own machine.

## Prerequisites

- **Node.js 22.22.2 or newer** (or 24.15+) and npm. Check with `node -v`. Vite 8 runs on Node 20.19+, but the test tools (Vitest 5, jsdom 31) need Node 22, so use 22 to run everything. CI uses Node 22.
- **Git**
- A modern browser. WebGL is only needed for the optional 3D view.

## Install

```bash
git clone https://github.com/g-aeroastro-c/GAAC-X-GITHUB.git
cd GAAC-X-GITHUB
npm install
```

(Fork first if you plan to contribute. See [CONTRIBUTING.md](CONTRIBUTING.md).)

## Run

```bash
npm run dev
```

Open http://localhost:5173. The page reloads as you edit files.

## Test, lint and type-check

```bash
npm test             # run all tests once (Vitest + jsdom)
npm run test:watch   # re-run tests on save
npm run typecheck    # tsc -b
npm run lint         # oxlint (a few known warnings, no errors)
```

Before opening a pull request, run at least `npm test`: CI blocks on tests and the build. Lint and type-check only give advice in CI, but running all three is good practice:

```bash
npm run lint && npm run typecheck && npm test
```

## Build and preview

```bash
npm run build     # type-check, then build to dist/
npm run preview   # serve dist/ at http://localhost:4173
```

## Optional: Supabase progress sync

You can skip this section. Without it, progress is saved in the browser's `localStorage` and everything else works the same.

1. Follow [supabase/README.md](supabase/README.md) to create a project, run `supabase/migrations/0001_progress.sql`, enable email auth, and add `http://localhost:5173/about` as a redirect URL.
2. Create `.env.local` from the example:

   ```bash
   cp .env.example .env.local
   ```

   ```
   VITE_SUPABASE_URL=https://<project-ref>.supabase.co
   VITE_SUPABASE_ANON_KEY=<anon / publishable key>
   ```

3. Restart `npm run dev`, since Vite only reads env files at startup. The sign-in panel appears on the About page.

Only use the **anon / publishable** key. Never put the `service_role` / secret key in `.env.local` or any `VITE_` variable. The app refuses such keys. `.env` and `.env.*` files are git-ignored (except `.env.example`).

## Troubleshooting

| Problem | What is happening / what to do |
| --- | --- |
| "3D needs WebGL, which isn't available in this browser" | WebGL is off or unsupported. The explorer shows the 2D diagram instead, and everything else works. To use 3D, turn on hardware acceleration in your browser settings or try another browser. |
| "The 3D view couldn't start on this device" | The 3D scene threw an error (often a GPU or driver problem). An error boundary switches to the 2D diagram. Check the browser console for details. |
| About page says progress is stored only in this browser, with no sign-in form | Supabase env vars are missing or invalid, so the app runs in local-only mode. This is expected without Supabase. |
| "Sync unavailable — progress saved on this device" | Supabase is configured but could not be reached, or a request failed. Local progress is kept. Check the URL/key, the migration and your network. |
| Magic link opens the wrong site | The redirect URL is not listed in Supabase *Authentication → URL Configuration*. |
| Env changes have no effect | Restart the dev server. For production builds, rebuild, because env vars are inlined at build time. |
| Progress disappeared | `localStorage` was cleared, or you are in a private window. Progress is stored per browser under the key `lpe.progress.v1`. |
| `npm install` warns `EBADENGINE`, or tests fail to start | Your Node is too old. Upgrade to Node 22.22.2+, delete `node_modules` and run `npm install` again. |
| Port 5173 already in use | Vite will pick the next free port. Check the terminal output. |
