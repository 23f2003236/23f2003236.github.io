# Rohan Kumar · AI/ML portfolio

[Open the site](https://23f2003236.github.io/) · [Browse the projects](https://23f2003236.github.io/#work)

A static Next.js portfolio with a Canvas particle portrait, project case studies, a filterable archive and a keyboard command menu (Ctrl/⌘ K). The intro can be skipped with Escape or replayed from the home section. Visitors with reduced motion enabled get a still portrait.

## Local development

Use Node 22 or newer.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## Updates

- Edit contact links, project data and stack groups in `src/lib/data.ts`. The contact section opens an email client or Gmail. It has no backend or API keys.
- Keep the downloadable PDF in `public/rohan-kumar-resume.pdf`. Update the address inside it separately if the email changes.
- The portrait uses a 420 × 514 array of brightness values in `public/portrait.bin`. Regenerate it from Rohan’s original 1047 × 1502 blue-background portrait with `node scripts/portrait.mjs "path/to/Profile Photo.png"` after installing dependencies. The crop and background thresholds are specific to that photo.
- Keep the project covers in `public/work/` and the social preview in `public/og.png`.

The GitHub Pages workflow builds and deploys the static `out/` directory on pushes to `main`.
