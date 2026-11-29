# Portfolio project guidance

## Goal

A personal portfolio aimed at backend, platform and AI engineering roles in Germany and the Netherlands. Keep all claims and statuses honest: do not invent metrics, skills, production deployments or demos.

## Stack

- React + Vite, JavaScript and CSS. No backend or database.
- The UI is an interactive, terminal-inspired React app; command output is rendered as React elements from `my_info.json`, not as injected HTML or a real shell.
- Content is maintained in `my_info.json` (profile, experience, projects and links).
- The `cv` field in `my_info.json` names the downloadable PDF in `public/`. Keep it current.
- Deploy the Vite `dist/` build to GitHub Pages using `.github/workflows/pages.yml`.
- The GitHub repository is `kinstugi/portfolio`; Vite's base path is `/portfolio/`.

## Content guidelines

- Lead with Python, FastAPI, integrations, AI tooling and relevant systems work. Only list technologies and metrics supported by the CV or a public project.
- Label earlier C#/.NET work accurately; it is not the current stack focus.
- Only link real, working demos. If a project has no demo, omit the demo link.
- Project descriptions should match public repositories and deployed behavior.
- Keep CV and contact links working and the site usable on phones.
- German is A2; do not imply greater fluency.

## Commands

`npm ci` · `npm run dev` · `npm run build` · `npm run preview`

## Deployment

GitHub Pages must be configured with **Settings → Pages → Source: GitHub Actions**. Pushes to `main` trigger the Pages workflow. The previous Cloud Run resources are independent of this repository and must only be deleted with the owner's approval.
