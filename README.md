# Marty Martinson: engineering & program portfolio

Source for my portfolio site, live at **https://martymartinson.com**.

I'm a mechanical engineer (B.S.M.E., Utah Valley University, magna cum laude) and project manager. The site covers:

- **Engineering:** the Verdikt Mountain Ski (US Patent 12,551,774), its brake system capstone, a NICU speaker housing, carbon-fiber polymer research presented at SPE ANTEC 2025, and [PocketChord](https://github.com/Airmarty747/modular-synth-ui), an ESP32-S3 chord synthesizer.
- **Programs:** running a 35+ project-a-year portfolio at UVU e2i, the Tech Boxes mechatronics kits, operations work at Clicklease, and an index of client projects since 2020.
- **About:** background, education, toolkit and contact.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · deployed on Vercel.

The visual design is drawn from engineering drawings: a drafting-grid sheet with a title block on the home page, datasheet-style spec tables, and a revision table for experience. Light mode is drafting vellum; dark mode is a blueprint.

## Editing content

All content lives in typed data files, so updating the site rarely means touching layout code:

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, headline, contact links (set a link to `null` to hide it) |
| `src/data/engineeringProjects.ts` | Engineering projects, figures, specs and timelines |
| `src/data/managementProjects.ts` | Program case studies |
| `src/data/clientWork.ts` | Client project index |
| `src/data/experience.ts` | Roles, education and toolkit |

Project images live in `public/projects/<project>/`.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
