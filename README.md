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

## Git workflow

Commit the application, content, public assets, configuration, and both npm manifests. Git ignores `node_modules/`, `dist/`, local environment files, `study-material/`, and `trash/`. Keep separate backups of any local documents you want to retain.

For a **new, empty remote repository**, run the following once from this directory. Replace `YOUR_REPOSITORY_URL` with the repository URL.

```sh
git init -b main
git add .
git status --short
git commit -m "Add portfolio site and Markdown content"
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

If the remote already has commits, start from a clone of that repository and copy the site files into it so you keep the existing history.
