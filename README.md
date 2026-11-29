# Baffour Kusi Frimpong — Portfolio

A React terminal-style portfolio focused on Python backend and AI engineering. Content lives in [`my_info.json`](my_info.json); there is no database or server.

## Local development

Requires Node.js 20.19+ or 22+.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173/portfolio/). To test the production build:

```sh
npm run build
npm run preview
```

## Edit content

Update `my_info.json` for your bio, experience, education, skills, project cards and links. The `cv` field names the downloadable PDF in `public/`. The `projects` array order controls the display order. Only include a `demo` URL when the app is live; leave it `null` otherwise. `repos` supports more than one source repository.

To show self-assessed expertise in the terminal's `skills` (or `cat skills.txt`) output, add entries to `skills.expertise`:

```json
{ "name": "C/C++", "level": 8 }
```

`level` must be an integer from 0 to 10. Other skills remain listed under `technologies` and `deployment` without a rating unless you add one yourself.

## Terminal

Type `help` for commands. Start with `neofetch`, `about`, `projects`, or `contact`. Use `cat projects/<name>.md` for a project, `wget cv.pdf` to download the CV, and `theme` to choose a palette (Solarized is the default). Output appears with a brief typewriter effect; reduced-motion preferences disable it. The terminal supports command history (↑/↓), Tab completion and Ctrl+L to clear the screen. It is a React interface, not an OS shell; commands do not execute on a server.

## Deploy to GitHub Pages

The workflow at `.github/workflows/pages.yml` builds and deploys on pushes to `main` (or manual dispatch). In the GitHub repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Then push to `main` and check the Actions tab.

The expected project-site URL is **https://kinstugi.github.io/portfolio/** after the first successful deployment. `vite.config.js` sets the `/portfolio/` base path; if the repository name changes, update that setting. GitHub Pages is public: `my_info.json` is in the repository and the PDF named by its `cv` field is deployed from `public/`.

The old Cloud Run service and Artifact Registry are **not** removed by changing this repository. If you no longer want them running or stored, delete those resources separately in Google Cloud.
