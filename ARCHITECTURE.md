# Architecture

Lagrange Point Explorer is a static single-page app (React 19 + TypeScript, built by Vite). Without a backend it does everything it needs to. Supabase is an optional add-on that only syncs progress.

```
src/data/**  ──validated by──▶  src/types/content.ts (zod)
     │
     ▼
src/features/**  (logic + feature components)
     │
     ▼
src/pages/**  (thin route components)  ◀──  src/app/routes.tsx (lazy)
     │
     ▼
src/components/**  (layout, ui, visualization)
```

## 1. App shell and routing

- `src/main.tsx` creates a React Router browser router from `src/app/routes.tsx` and renders it in `StrictMode`. If `VITE_SUPABASE_URL` is set, it also dynamically imports the sync service and calls `initProgressSync()`.
- `src/app/routes.tsx` defines one layout route (`components/layout/Layout.tsx`: skip link, `Header`, `<main>`, `Footer`) with these children, each `React.lazy`-loaded:

  | Path | Page |
  | --- | --- |
  | `/` | `pages/Home/HomePage` |
  | `/explore`, `/explore/:pointId` | `pages/Explorer/ExplorerPage` |
  | `/missions`, `/missions/:missionId` | `pages/Missions/MissionsPage`, `MissionDetailPage` |
  | `/learn`, `/learn/:lessonId` | `pages/Learn/LearnPage`, `LessonPage` |
  | `/activities` | `pages/Activities/ActivitiesPage` (`?a=quiz\|matching\|identification`) |
  | `/about` | `pages/About/AboutPage` |
  | `*` | `pages/NotFound/NotFoundPage` |

- `Layout` wraps the outlet in `<Suspense>` with a `role="status"` "Loading…" fallback. It scrolls to the top on navigation, except when moving between explorer points.
- **URL is state where it helps.** The selected explorer point (`/explore/L2`, using `navigate(..., { replace: true })` so history is not flooded), mission filters (`?q=&point=&type=&agency=&status=&sort=`, parsed by `features/missions/missionFilters.ts`, which drops invalid values) and the current activity are all in the URL, so they can be shared and bookmarked. An invalid point id shows an alert and falls back to L1.
- `vercel.json` rewrites all paths to `index.html` so deep links work on the host.

## 2. Component structure

| Folder | Contents |
| --- | --- |
| `components/layout/` | `Layout`, `Header` (desktop nav + mobile menu), `Footer`, `Logo` (inline SVG) |
| `components/ui/` | `Button`, `Card`, `Badge`, `Container`, `PageHeader`, `SectionHeading`, `ErrorBoundary`, `GithubIcon` (exported from `index.ts`) |
| `components/visualization/` | `LagrangeDiagram` (SVG), `DiagramLegend`, `diagramGeometry.ts`, `three/` (3D scene) |
| `features/home/` | Home sections (`HomeHero`, `PointIndex`, `FeaturedMissions`, `LearningPath`, ...) and `homeContent.ts` selection logic |
| `features/lagrange-explorer/` | `PointSelector`, `PointInfoPanel`, `VisualizationPanel`, `webgl.ts`, `furtherLearning.ts` |
| `features/missions/` | `MissionCard`, `MissionImage`, `MissionBadges`, `MissionFiltersPanel`, `missionFilters.ts` |
| `features/learning/` | Lesson diagrams registry (`diagrams/index.ts`) and `lessonProgress.ts` |
| `features/activities/` | `quiz/`, `matching/`, `identification/`, each split into a component and a pure `*Logic.ts`, plus `shared/` (choice group, feedback, progress bar, score summary, seeded `random.ts`) |
| `features/progress/` | `progressStore.ts`, `useProgress.ts`, `sync/` |
| `services/` | `storage/localStore.ts` (safe JSON localStorage), `supabase/client.ts` |

Pages stay thin: they read data, compose feature components and handle route params. Logic that can be pure (filtering, scoring, shuffling, merging) lives in plain `.ts` modules with unit tests.

## 3. Data flow

1. **Content** is plain TypeScript objects in `src/data/`: `lagrange-points/` (L1–L5), `missions/` (16 files plus `index.ts`), `learning/` (11 lessons, `refs.ts`, `lessonGroups`, `lessonRelatedPoints`) and `quizzes/` (20 questions).
2. **Schemas** in `src/types/content.ts` (`LagrangePointSchema`, `MissionSchema`, `LessonSchema`, `QuizQuestionSchema`, `ReferenceSchema`, `ImageSchema`) define the shape. TypeScript types are derived with `z.infer`, so data files are type-checked at build time.
3. **Tests** parse every record against its schema and check cross-module integrity (`src/data/integrity.test.ts`): point↔mission links agree both ways, referenced missions exist, and local images exist in `public/`. Content is *not* re-validated in the browser at runtime. zod is used at runtime only for untrusted input: the explorer's `:pointId` param and the progress data read from `localStorage`.
4. **Features** import data through the module indexes (`missions`, `getMission`, `lagrangePoints`, `getPoint`, `lessons`, `getLesson`, `quizQuestions`) and derive what they need (filters, featured missions, match items).
5. **Pages** render the features.

## 4. Progress store and optional sync

```
Lesson/Activity UI ──▶ progressStore ──▶ localStorage ('lpe.progress.v1')
        ▲                  │  subscribe()  (useProgress → useSyncExternalStore)
        └──────────────────┘
                           │  onProgressEvent()  (only if sync initialised)
                           ▼
                    syncService ──▶ Supabase (learning_progress, quiz_attempts)
```

- `features/progress/progressStore.ts` is a tiny external store holding `{ completedLessons: string[], quizAttempts: { quizId, score, total, at }[] }`. On load, data from `localStorage` is validated with zod. Corrupt data falls back to empty. Only the last 50 attempts are kept. `services/storage/localStore.ts` never throws, so private mode or quota errors cannot break the app.
- Components read it via `useProgress()` (`useSyncExternalStore`). Activities record attempts under the ids `lagrange-quiz`, `mission-matching` and `point-identification`.
- **Sync (optional).** `services/supabase/client.ts` returns `null` unless both `VITE_SUPABASE_*` vars are present and valid. It refuses `service_role` JWTs and `sb_secret_` keys. `features/progress/sync/syncService.ts`:
  - signs in with an email magic link (`signInWithOtp`, redirect back to `/about`);
  - on sign-in, pulls remote rows, merges them into local state (lessons: union; attempts: deduplicated by quiz id + timestamp, see `sync/merge.ts`), then pushes anything missing remotely;
  - afterwards mirrors each new progress event (lesson completed, quiz attempt) to Supabase;
  - wraps every remote call so that a failure only sets the status to `unavailable` ("Sync unavailable — progress saved on this device"). Local progress is always the source of truth.
- **Database.** `supabase/migrations/0001_progress.sql` creates `learning_progress` (primary key `user_id, lesson_id`) and `quiz_attempts`. Row-level security lets authenticated users select, insert and delete only their own rows. Rows cascade-delete with the auth user. No profile data is stored.

## 5. Visualisation

**2D (default).** `components/visualization/LagrangeDiagram.tsx` is a pure SVG, top-down view in the **rotating frame** (Earth and the points appear fixed). Positions come from `diagramGeometry.ts`, in units of 1 AU with the Sun at the origin and Earth at (1, 0):

- L3, L4 and L5 are at their idealised angular positions (L4/L5 at ±60°).
- **L1 and L2 are deliberately exaggerated**: drawn 0.18 AU from Earth instead of the real ~0.01 AU (~1.5 million km), so they can be seen. The constants `L1_L2_EXAGGERATED_OFFSET` and `L1_L2_TRUE_OFFSET` make this explicit.
- `POINT_STABILITY` sets marker colour (L1–L3 unstable, L4–L5 stable). A test checks it against the point data.

The same component is reused by the identification activity (`hideLabels`, `mystery`), the home page figure and the lesson overview diagram. When `onSelect` is passed, markers become focusable buttons (`aria-pressed`, Enter/Space).

**3D (opt-in).** `VisualizationPanel` has a 2D/3D toggle and defaults to 2D (lighter, fully keyboard-accessible, works everywhere). Choosing 3D lazy-loads `components/visualization/three/LagrangeScene3D.tsx` (three.js, React Three Fiber, drei):

- It reuses `diagramGeometry.ts` positions, mapped into the ecliptic plane by `sceneGeometry.ts` (`toScene`, `SCENE_SCALE = 4`).
- **Rotating frame**: static. **Inertial view**: Earth and the five points rotate rigidly around the Sun at Earth's mean angular speed (one year ≈ 24 s). This is a **kinematic animation, not a gravity simulation**.
- The canvas uses `frameloop="demand"` unless the animation is playing. The animation starts paused when `prefers-reduced-motion` is set.
- `OrbitControls` provides drag to rotate and zoom (pan disabled), with a "Reset view" button. Markers have oversized invisible hit targets. Keyboard users select points with the `PointSelector` buttons.
- Bodies are procedural spheres with flat colours. No models or textures are loaded.

The panel lists "What's simplified?" (Sun and Earth only, circular orbit, enlarged bodies, points drawn as dots instead of halo/Lissajous orbits, kinematic inertial view) and labels the figure "Conceptual illustration — not to scale". Lesson diagrams in `features/learning/diagrams/` follow the same rule: each registry entry has a caption, a full text `description` and a `conceptual` flag.

## 6. Assets

- Mission images are static files in `public/images/missions/*.webp` (800×500, 16:10), referenced from each mission's `image.src`. Credits and licences are stored in the data and listed in `docs/assets/mission-images.md`.
- `MissionImage` lazy-loads images and falls back to a typographic SVG placeholder when a mission has no image or the file fails to load.
- Fonts (Inter, Space Grotesk) come from Google Fonts via `index.html`. Icons come from `lucide-react`. The logo and favicon are hand-written SVGs.

Details and licences: [ASSETS.md](ASSETS.md).

## 7. Error handling and fallbacks

| Failure | Fallback |
| --- | --- |
| No WebGL (`features/lagrange-explorer/webgl.ts`) | Notice + 2D diagram |
| 3D scene throws | `components/ui/ErrorBoundary` → notice + 2D diagram |
| Lazy chunk loading | `Suspense` "Loading…" / "Loading 3D view…" status |
| Invalid `/explore/:pointId` | Alert, show L1 |
| Unknown mission or lesson id | In-page "not found" message (`MissionDetailPage`, `LessonPage`) |
| Unknown route | `NotFoundPage` |
| Missing or broken mission image | Typographic placeholder |
| `localStorage` unavailable or corrupt | In-memory/empty progress, no crash |
| Supabase not configured | Sync code not initialised; About page explains local-only storage |
| Supabase unreachable / error | Status "Sync unavailable", local progress kept |
| Secret key in env | Client not created, console error |

## 8. Performance

- Every page is a separate lazy chunk, so the initial load is only the shell plus the current page.
- three.js, React Three Fiber and drei are only in the `LagrangeScene3D` chunk, which is fetched only when a user opens the 3D view.
- The Supabase sync initialiser is only imported when `VITE_SUPABASE_URL` is set. `supabase-js` itself ends up in the About page chunk, because `ProgressSyncPanel` imports the client.
- The 3D canvas renders on demand when idle, and its device pixel ratio is capped at 2.
- Images are WebP, under 85 KB each, and use `loading="lazy"` and `decoding="async"`.
- Large screens (≥1920 px) scale the root font size for projector/classroom use.

## 9. Accessibility

- A skip link, landmark elements, and `aria-label`led navigation, including a mobile menu with `aria-expanded`/`aria-controls`.
- A global `:focus-visible` outline in the accent colour. Colour tokens were tuned for WCAG AA (e.g. `muted`, `accent-strong`).
- The 2D diagram is keyboard-operable with an SVG `<title>`. Diagram text alternatives come from the lesson diagram registry.
- Toggles use `aria-pressed`, live updates use `role="status"`/`aria-live`, and errors use `role="alert"`. Links that open a new tab say so in `sr-only` text.
- `prefers-reduced-motion` disables CSS animations and transitions and keeps the 3D animation paused until the user presses Play.
- Stability is shown with colour *and* text (legend labels, point data), never colour alone.

## 10. Key technical decisions

| Decision | Reason |
| --- | --- |
| Content as typed TS + zod, not a CMS | Reviewable in a PR diff, type-checked, validated in tests, and no backend to run |
| SVG 2D as default, 3D opt-in | Works without WebGL, is crisp on projectors, accessible and light, while 3D stays available for depth |
| Lazy routes + lazy 3D chunk | Keeps the ~1 MB three.js bundle off pages that do not need it |
| Shared `diagramGeometry.ts` | 2D, 3D and activities agree on positions, and the scale distortion is documented in one place |
| Kinematic inertial view | Honest and simple. A real n-body simulation would add complexity without teaching more at this level |
| localStorage-first progress, optional Supabase | No login wall or personal data by default. Sync is additive and fails safely |
| RLS + anon key only, secret-key guard | The browser bundle is public, so security must come from the database policies |
| Tailwind v4 `@theme` tokens | One source for colours and fonts, consistent design, easy contrast audits |
| Vitest + RTL colocated tests | Fast, close to the code, and they test what users see |
| oxlint | Very fast linting with React hooks rules |
| Vercel static hosting + SPA rewrite | Zero-config builds for Vite, and preview deploys when connected to GitHub |
