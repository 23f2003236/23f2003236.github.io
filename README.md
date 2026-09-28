# Rohan Kumar — Portfolio

Next.js 16 (App Router) + Tailwind CSS 4, exported as a static site and hosted on GitHub Pages.
Fonts and icons are bundled locally.

```
npm install
npm run dev       # http://localhost:3000
npm run lint
npm run build     # static site in out/
npm run preview   # serve out/ locally
```

## Deploy
Repo name must be `23f2003236.github.io`. Push to `main`; the workflow in `.github/workflows/deploy.yml`
builds and publishes. In the repo: Settings → Pages → Source → **GitHub Actions** (one-time).

Content lives in `src/lib/data.ts`. Replace `public/avatar.png` and `public/rohan-kumar-resume.pdf` to update them.
