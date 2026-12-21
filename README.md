---
tags:
  - Portfolio/Documentation
Description: "How to run Saurabh Kumar’s portfolio locally, edit its content and publish it with GitHub Pages."
Time: 2026-12-21
---

# Saurabh Kumar · Portfolio

A React and Vite portfolio with a Three.js background, a work and education timeline, programming notes, and Markdown write-ups.

## Run locally

Use Node.js 22.12 or newer and npm. From the project root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create the production site in `dist/` and `npm run preview` to preview that build.

## Where to make changes

| What to update | File or folder |
| --- | --- |
| Contact information, experience, education, projects and certifications | `src/profile.js` |
| Page content and routes | `src/App.jsx` |
| Layout and shared interface | `src/pages/` and `src/components/` |
| Typography and styles | `src/index.css` |
| Résumé and site icon | `public/Saurabh_Kumar_Resume.pdf` and `public/Logo.png` |
| Programming syllabi and notes | `content/programming/` |
| Write-ups | `content/writeups/` |

Everything in `public/` ships with the website. Replace the résumé at its existing path to keep the download links working.

### Programming notes

Use `content/programming/javascript.md` as an example syllabus. Use `#` for the language, `##` for each topic and `###` for each challenge.

For individual notes, create a Markdown file in the matching language folder, such as `content/programming/javascript/09-promises.md`. Start with a `#` title. Use numbered filenames to control the order. The same pattern works for Bash, Go, Python, Rust and TypeScript.

The green Live indicator lasts seven days. Dates display in India Standard Time. The original imports keep their dates across Git checkouts through `imported-dates.json`. Leave that file unchanged when editing notes. New and edited files use their modification time at build time, which a fresh checkout can reset.

### Write-ups

Copy `content/writeups/_template.md` to a new Markdown file in the same folder. The template stays hidden. Use filenames such as `2026-12-21-example.md` for newest-first ordering.

## GitHub Pages

Commit the application, content, public assets, configuration, and both npm manifests. Git ignores `node_modules/`, `dist/`, local environment files, `study-material/`, and `trash/`. Keep separate backups of any local documents you want to retain.

Use GitHub Actions as the Pages source. The workflow in `.github/workflows/jekyll-gh-pages.yml` builds the Vite site for `/portfolio/` on pushes to `main` and publishes only `dist/`. It keeps the original GitHub Jekyll template filename to replace that workflow. If the old Jekyll workflow has a different name, retire it before enabling this one.

When updating an existing remote, start from its current branch and keep the existing history. Review `git status --short` and `git diff --cached` before committing. The résumé, contact details, notes and write-ups are public.
