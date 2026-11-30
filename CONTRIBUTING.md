# Contributing to Lagrange Point Explorer

Thanks for helping. This guide takes you from a fresh clone to a merged pull request. You do not need to be an astrophysicist or a React expert. Small, careful changes are the most welcome kind.

## The short version

1. **Pick an issue.** Open the [issues](https://github.com/g-aeroastro-c/GAAC-X-GITHUB/issues), choose one without the `status: claimed` label, and comment `/claim`. A bot assigns it to you. New to all this? Filter by `good first issue`.
2. **Get the code:** fork, clone, `npm install`, and make a branch (step 1 below).
3. **Make the change.** The issue says which files to touch and how to check your work.
4. **Open a pull request** with `Closes #<issue number>` in the description.
5. **Watch the checks.** Only `build-and-test` (tests and build) and `gitleaks` (no secrets) have to pass. When they're green, your pull request **merges by itself**. Brand-new GitHub accounts may first see "workflow awaiting approval". That's normal: a mentor clicks approve.

Some rules that keep the event fair:

- **One issue at a time.** Finish it, or comment `/unclaim`, before claiming another.
- **Claims expire.** An issue with no activity for 3 hours and no open pull request is released for someone else. Open a draft pull request early, or comment on the issue, to keep it.
- **Some pull requests wait for a person.** Changes to `.github/`, `package.json`, `package-lock.json`, `public/`, `supabase/` or `vercel.json`, and very large changes, are held for a mentor instead of auto-merging. That's normal, not a rejection.
- **Conflicts?** If GitHub says your branch has conflicts, see [section 10](#10-if-your-pull-request-has-conflicts).
- **Stuck?** Comment on your issue with what you tried. Asking is part of the work.

## 1. Get the code

1. **Fork** [g-aeroastro-c/GAAC-X-GITHUB](https://github.com/g-aeroastro-c/GAAC-X-GITHUB) on GitHub.
2. **Clone** your fork and add the original repository as `upstream`:

   ```bash
   git clone https://github.com/<your-username>/GAAC-X-GITHUB.git
   cd GAAC-X-GITHUB
   git remote add upstream https://github.com/g-aeroastro-c/GAAC-X-GITHUB.git
   ```

3. **Create a branch** for one focused change. Use a short prefix and a description, separated by dashes:

   | Prefix | Use for | Example |
   | --- | --- | --- |
   | `feat-` | New feature | `feat-mission-timeline` |
   | `fix-` | Bug fix | `fix-l4-caption` |
   | `content-` | Mission, lesson, quiz or point content | `content-add-mission-xyz` |
   | `docs-` | Documentation | `docs-setup-troubleshooting` |
   | `a11y-` | Accessibility | `a11y-quiz-focus` |
   | `test-` | Tests only | `test-matching-logic` |

   ```bash
   git switch -c fix-l4-caption
   ```

4. **Install and run** (Node.js 22.22.2+):

   ```bash
   npm install
   npm run dev
   ```

   See [SETUP.md](SETUP.md) if anything goes wrong.

## 2. Code conventions

These follow what the codebase already does.

- **Import with the `@/` alias** for anything under `src/`, e.g. `import { missions } from '@/data/missions'`. Relative imports are fine inside the same folder.
- **Folder roles.**
  - `src/data/` holds content only (no React).
  - `src/features/<feature>/` holds a feature's components and logic, with pure logic in its own file (e.g. `quizLogic.ts`, `missionFilters.ts`) so it can be unit-tested.
  - `src/pages/<Page>/` holds thin route components that put features together. Pages use a default export because they are lazy-loaded.
  - `src/components/ui/` and `src/components/layout/` hold shared building blocks.
- **Content is validated by zod.** Every data file is typed with a schema type from `src/types/content.ts`, and tests parse it. If you need a new field, add it to the schema first.
- **Use design tokens, not hex values.** Colours, fonts and radii are defined in `src/styles/index.css` (`@theme`) and used as Tailwind classes such as `bg-paper`, `text-ink`, `text-muted`, `border-line`, `bg-accent`, `text-stable` and `rounded-card`. The only exception is `LagrangeScene3D.tsx`, because three.js cannot read CSS variables. It keeps a `COLORS` object that mirrors the tokens.
- **Keep components small.** One job per component, typed props, and no new dependency for something a few lines can do.
- **Accessibility is required:**
  - Use real elements: `<button>` for actions and `<a>`/`<Link>` for navigation.
  - Everything must work with a keyboard. Do not remove the global `:focus-visible` outline.
  - Images need meaningful `alt` text. Decorative SVGs and icons get `aria-hidden`.
  - Diagrams need a text alternative (see `src/features/learning/diagrams/index.ts`, which gives each diagram a `description`).
  - Use `aria-pressed` for toggles, `role="status"` or `aria-live` for updates, and `role="alert"` for errors, as the existing code does.
  - Respect `prefers-reduced-motion`. Animations must not autoplay when it is set.
  - Keep text contrast at WCAG AA. Use `text-muted` and `text-accent-strong` rather than lighter shades.
- Run `npm run lint` and `npm run typecheck` before pushing. In CI they only give advice. The current lint warnings (`only-export-components`) are known.

## 3. Adding content

After any content change, run:

```bash
npm test
```

The data tests (`src/data/**/*.test.ts` and `src/data/integrity.test.ts`) check schemas, unique ids, cross-links between points and missions, and that local images exist.

### Add a mission

1. Create `src/data/missions/<id>.ts` and export a `Mission` (copy `jwst.ts` as a template). Fields from `MissionSchema`:

   | Field | Notes |
   | --- | --- |
   | `id` | URL slug, lowercase `a-z0-9-` (used in `/missions/<id>`) |
   | `name`, `shortName?` | Full name, optional short name |
   | `agencies` | At least one, e.g. `['NASA', 'ESA']` |
   | `type` | One of `space-telescope`, `solar-observatory`, `earth-observation`, `space-weather`, `astrometry`, `cosmology`, `technology-demonstration` |
   | `pointIds` | At least one of `L1`–`L5` |
   | `orbit` | e.g. `'Halo orbit around Sun–Earth L2'` |
   | `launchDate` | `'YYYY-MM-DD'` **only if verified**, otherwise `null`. Must be `null` when `status` is `planned`, and set otherwise (tested). |
   | `status`, `statusNote?` | `active`, `completed`, `planned` or `null` |
   | `summary`, `description[]`, `highlights[]` | Plain language |
   | `website` | Official mission page |
   | `image?` | `{ src, alt, credit, license, sourceUrl? }`. See [ASSETS.md](ASSETS.md). |
   | `references` | At least one `{ title, publisher, url }` |

2. Import it and add it to the `missions` array in `src/data/missions/index.ts`.
3. Add its id to `missionIds` of each Lagrange point it uses (`src/data/lagrange-points/l<n>.ts`). The integrity test fails if the two sides disagree.
4. Add the id to the canonical id lists in `src/data/missions/missions.test.ts` and `src/data/lagrange-points/lagrangePoints.test.ts`.

### Add a lesson

1. Create `src/data/learning/lessons/<id>.ts` exporting a `Lesson`:

   | Field | Notes |
   | --- | --- |
   | `id` | Slug `a-z0-9-` (used in `/learn/<id>`) |
   | `title`, `summary` | |
   | `level` | `beginner` or `intermediate` |
   | `minutes` | Integer. Must be within 1 minute of word count / 150 (tested). |
   | `sections` | `[{ heading, body: string[], advanced?: string[] }]`. `advanced` is a collapsed deeper dive. |
   | `diagram?` | A key from `lessonDiagrams` in `src/features/learning/diagrams/index.ts` |
   | `references` | At least one. Use entries from `src/data/learning/refs.ts` (add new ones there). Must be `https`, with no duplicates. |

2. Add it to `lessons` (reading order) in `src/data/learning/index.ts` **and** to exactly one group in `lessonGroups`.
3. Optionally add it to `lessonRelatedPoints` to show "See it in the Explorer" links.
4. For a new diagram, add a component in `src/features/learning/diagrams/` and register it in `lessonDiagrams` with a `caption`, a full text `description` and `conceptual: true` if it is not to scale.

### Add a quiz question

Add an object to `quizQuestions` in `src/data/quizzes/index.ts`:

| Field | Notes |
| --- | --- |
| `id` | Unique, e.g. `'l2-halo'` |
| `topic` | One of the existing topics: `Gravity basics`, `L1`, `L2`, `L3`, `L4 & L5`, `Stability`, `Missions` |
| `prompt` | The question |
| `options` | At least 2, all different |
| `correctIndex` | Zero-based index of the correct option |
| `explanation` | More than 20 characters, saying why the answer is right |

> **Note:** every question in the bank is used in each quiz run, so keep questions short and clearly verifiable.

### Update Lagrange point content

Edit `src/data/lagrange-points/l1.ts` … `l5.ts` (`LagrangePointSchema`): `name`, `tagline`, `summary`, `details[]`, `position { description, distanceFromEarthKm (number or null), distanceNote }`, `stability { classification: 'stable' | 'unstable', explanation }`, `significance`, `advantages[]`, `limitations[]`, `missionIds[]` and `references[]`. Shared references are in `src/data/lagrange-points/references.ts`. Stability must match `POINT_STABILITY` in `src/components/visualization/diagramGeometry.ts` (tested). The five points are fixed, so do not add or remove points.

## 4. Reviewing scientific information

- **Cite a source for every factual claim.** Prefer primary sources: NASA, ESA, ISRO, NOAA, JPL, official mission pages, or peer-reviewed papers. Wikipedia is fine for general background, not for mission facts.
- **Open every URL** you add and check that it supports the claim. Do not cite a page you have not read.
- **Do not invent or guess** dates, distances or statuses. If a launch date is not confirmed, use `null`. If sources disagree, use the more conservative wording and mention it in the PR.
- Keep numbers approximate where the sources are approximate ("about 1.5 million km").
- Say when something is simplified or not to scale.
- New references will appear in [docs/SCIENTIFIC_REFERENCES.md](docs/SCIENTIFIC_REFERENCES.md). Update that file in the same PR.

## 5. Images and other assets

Only add images whose licence allows reuse (e.g. NASA public domain, CC BY / CC BY-SA). Do **not** use the "ESA Standard Licence" or images with unclear rights. Record each image in [docs/assets/mission-images.md](docs/assets/mission-images.md) with its source, credit and licence. The full process is in [ASSETS.md](ASSETS.md).

## 6. Tests

- Tests live next to the code as `*.test.ts` / `*.test.tsx` (Vitest + React Testing Library, jsdom).
- Changing behaviour? Add or update a test. Test what a learner sees (roles, labels, text) rather than implementation details.
- `npm test` runs everything once. `npm run test:watch` re-runs tests as you edit.

## 7. Commits

Use [Conventional Commits](https://www.conventionalcommits.org):

```
<type>(<optional scope>): <short summary in the imperative>
```

Types: `feat`, `fix`, `content`, `docs`, `style`, `refactor`, `test`, `perf`, `a11y`, `chore`, `ci`.

```
feat(explorer): add keyboard shortcut for next point
content(missions): add Aditya-L1 halo orbit completion date
docs: clarify Supabase redirect URLs
```

## 8. Pull requests

1. Sync with upstream first: `git fetch upstream && git rebase upstream/main`.
2. Run `npm test`. Running `npm run lint` and `npm run typecheck` too is good practice.
3. Push your branch and open a PR against `main`. Fill in `Closes #<issue number>` at the top of the template.
4. In the description, say **what** changed and **why**, link sources for any science, and add a screenshot for visual changes.
5. CI (`.github/workflows/ci.yml`) runs two jobs:
   - **`build-and-test`** runs the tests and builds the site. It must pass.
   - **`gitleaks`** (in `secret-scan.yml`) checks that no keys or passwords were committed. It must pass too.

   When both required checks are green, the PR merges by itself.
   - **`advice`** runs lint and type-check. It shows suggestions but never blocks your PR.
6. If a check is red, click **Details** to see why, fix it, and push again to the same branch. The PR updates by itself.

## 9. Updating documentation

If your change affects setup, scripts, structure, content schemas or deployment, update the matching document in the same PR: [README.md](README.md), [SETUP.md](SETUP.md), [ARCHITECTURE.md](ARCHITECTURE.md), [DEPLOYMENT.md](DEPLOYMENT.md), [ASSETS.md](ASSETS.md) or [docs/SCIENTIFIC_REFERENCES.md](docs/SCIENTIFIC_REFERENCES.md).

## 10. If your pull request has conflicts

Lots of people edit the same files during an event, so GitHub may say **"This branch has conflicts that must be resolved"**. It's normal and fixable:

```bash
git fetch upstream
git merge upstream/main
```

Git marks each clash in the file like this:

```
<<<<<<< HEAD
your version
=======
the version already on main
>>>>>>> upstream/main
```

Edit the file so it keeps **both** changes where that makes sense (two new quiz questions, two mission ids in a list), and delete the three marker lines. Then:

```bash
npm test
git add <the files you fixed>
git commit -m "chore: merge main"
git push
```

The pull request updates by itself. Stuck? Comment on your issue and a mentor will help.

## Where to help

Every open issue is a ready-to-start task with the files to change and a "done when" checklist. Filter by label to find your fit:

- **Level:** `difficulty: beginner`, `difficulty: intermediate`, `difficulty: advanced`
- **Area:** `area: accessibility`, `area: science`, `area: visualization`, `area: activities`, `area: ui-ux`, `area: performance`, `area: progress`, `area: testing`, `area: tooling`, plus `documentation`

Have an idea that isn't listed? Open an issue first, so a mentor can confirm before you spend time on it.
