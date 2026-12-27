# Rohan Kumar · AI/ML portfolio

[Open the site](https://23f2003236.github.io/) · [Browse the projects](https://23f2003236.github.io/#work)

A static Next.js portfolio with a Canvas particle portrait, AI project case studies, light and dark themes and a keyboard command menu (Ctrl/⌘ K). The intro can be skipped with Escape or replayed from the home section. Visitors with reduced motion enabled get a still portrait.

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

- Edit contact links and project data in `src/lib/data.ts`. Visitors can use the on-page form, open Gmail, launch their email app or copy the address. The form posts name, email and message to [FormSubmit](https://formsubmit.co/documentation) using the configured email. No SMTP credentials are stored in this repo.
- Edit the interactive tool list in `src/components/stack.tsx`. A click, key press or tap enables browser audio. The mute preference stays on the visitor's device.
- GitHub Actions refreshes the public contribution calendar at 06:47, 14:47 and 22:47 IST, subject to runner delays. Add `[refresh stats]` to a push commit message to request an immediate refresh. Scheduled and manual refreshes commit the verified counts and last sync time in `src/lib/activity.json` as `github-actions[bot]`, then publish the site in the same workflow. If the fetch or validation fails, the last published snapshot stays live. Run `node scripts/activity.mjs --strict` to refresh locally.
- For a new recipient, submit the form on the deployed domain and click **Activate Form** in the recipient’s inbox. Check spam if needed. Verify delivery with a second submission. [FormSubmit help](https://formsubmit.co/help) covers activation and submission retention.
- Keep the résumé PDF in `public/rohan-kumar-resume.pdf`. The header, About section and command menu open it in a new tab.
- The portrait uses a 420 × 514 array of brightness values in `public/portrait.bin`. Regenerate it from the edited 1024 × 1536 blue-background portrait with `node scripts/portrait.mjs local-portraits/rohan.png` after installing dependencies. The crop and background thresholds are specific to that photo. The local source folder is excluded from Git.
- Keep the project covers in `public/work/` and the social preview in `public/og.png`.

The GitHub Pages workflow builds and deploys the static `out/` directory on pushes to `main`.

## Icon credits

Additional technology logos come from [Devicon](https://devicon.dev/), [Simple Icons](https://simpleicons.org/) and [LobeHub Icons](https://github.com/lobehub/lobe-icons) ([MIT license](public/icons/lobehub-license.txt)). Brand marks belong to their respective owners.
