# Assets and licences

Everything that is not original source code, where it comes from, and its licence. The project's own code is MIT ([LICENSE](LICENSE)).

## Fonts

Loaded from Google Fonts in `index.html` (not self-hosted) and set as tokens in `src/styles/index.css`:

| Font | Use | Licence |
| --- | --- | --- |
| [Inter](https://fonts.google.com/specimen/Inter) (400, 500, 600) | Body text (`--font-sans`) | SIL Open Font License 1.1 |
| [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (500, 600, 700) | Headings (`--font-display`) | SIL Open Font License 1.1 |

Both fall back to the system UI font if Google Fonts cannot be reached.

## Icons

UI icons come from [lucide-react](https://lucide.dev) (ISC licence) and are bundled as React components. The GitHub mark (`src/components/ui/GithubIcon.tsx`) is an inline SVG used only to link to the repository.

## Logo and favicon

Both are drawn in code. The logo is an inline SVG in `src/components/layout/Logo.tsx`, and `public/favicon.svg` is a matching SVG (Sun, orbit, Earth and two points). They are original project artwork under the MIT licence.

## Mission images

Ten mission images live in `public/images/missions/*.webp`. Each was cropped to 16:10, resized to 800×500 and saved as WebP (under 85 KB).

- **NASA** (JWST, SOHO, ACE, DSCOVR, WMAP, IMAP, Roman): public domain in the US under the NASA Images and Media Usage Guidelines. NASA is credited as the source, and no endorsement is implied.
- **ESA** (Gaia, Euclid, PLATO): **CC BY-SA 3.0 IGO**. ESA's credit line is copied exactly, with "Cropped and resized" added. Images under the *ESA Standard Licence* are not used.
- Six missions (Planck, Herschel, LISA Pathfinder, Vigil, Aditya-L1, SOLAR-1) have **no image**, because no openly licensed image was found. The UI shows a typographic placeholder for these.

The credit and licence shown on each mission detail page come from the mission's `image` field in `src/data/missions/<id>.ts`. The full table of source page, credit and licence for each file is in **[docs/assets/mission-images.md](docs/assets/mission-images.md)**.

## Diagrams and 3D

- All diagrams (the Explorer diagram, lesson diagrams, home figure and placeholders) are hand-written SVG React components. There are no image files.
- The 3D view (`src/components/visualization/three/`) uses only **procedural** three.js geometry (spheres, rings and lines) with flat colours. **No 3D models, textures or HDR environment maps are imported.**

## Adding a new asset

1. **Check the licence first.** Acceptable licences:
   - public domain (e.g. most NASA imagery);
   - CC0, CC BY or CC BY-SA (note that BY-SA requires sharing adaptations under the same licence);
   - for code, fonts and icons: MIT, ISC, Apache-2.0 or SIL OFL.

   Do **not** use the ESA Standard Licence, "all rights reserved" images, images credited to a contractor without a clear licence, or anything whose terms you cannot find. If in doubt, leave it out. The placeholder is fine.
2. **Record the source.** Note the exact page URL, the credit line exactly as the source gives it, and the licence.
3. **Prepare the file.** For mission images, use 16:10, 800×500 WebP, ideally under 85 KB. Name it `<mission-id>.webp` and put it in `public/images/missions/`. If you cropped or resized it, add "Cropped and resized" to the credit for CC BY-SA images.
4. **Reference it in data**, for example:

   ```ts
   image: {
     src: '/images/missions/<id>.webp',
     alt: 'What the image shows, in one sentence.',
     credit: 'ESA. CC BY-SA 3.0 IGO. Cropped and resized.',
     license: 'CC BY-SA 3.0 IGO',
     sourceUrl: 'https://…',
   },
   ```

5. **Document it** by adding a row to [docs/assets/mission-images.md](docs/assets/mission-images.md) (and removing the mission from the "without an image" table if it was listed there).
6. **Run `npm test`.** The tests fail if `src` points to a file that does not exist in `public/`.

For new fonts or icon sets, prefer the existing ones. If a new one is really needed, add it as an npm dependency or Google Font with an OFL/MIT/ISC-style licence, and list it here.
