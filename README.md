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

- Edit contact links, project data and stack groups in `src/lib/data.ts`. Visitors can use the on-page form, open Gmail, launch their email app or copy the address. The form posts name, email and message to [FormSubmit](https://formsubmit.co/documentation) using the configured email. No SMTP credentials are stored in this repo.
- For a new recipient, submit the form on the deployed domain and click **Activate Form** in the recipient’s inbox. Check spam if needed. Verify delivery with a second submission. [FormSubmit help](https://formsubmit.co/help) covers activation and submission retention.
- Keep the downloadable PDF in `public/rohan-kumar-resume.pdf`. Update the address inside it separately if the email changes.
- The portrait uses a 420 × 514 array of brightness values in `public/portrait.bin`. Regenerate it from the edited 1024 × 1536 blue-background portrait with `node scripts/portrait.mjs local-portraits/rohan.png` after installing dependencies. The crop and background thresholds are specific to that photo. The local source folder is excluded from Git.
- Keep the project covers in `public/work/` and the social preview in `public/og.png`.

The GitHub Pages workflow builds and deploys the static `out/` directory on pushes to `main`.
