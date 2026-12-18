# Harsh Yadav — Portfolio

A React + Vite portfolio site.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy: GitHub → Vercel

1. **Push to GitHub**
   ```bash
   cd harsh-portfolio
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
   (Create the empty repo on GitHub first, then paste its URL into the `remote add` command above.)

2. **Import into Vercel**
   - Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
   - Select this repository.
   - Vercel reads `vercel.json` and auto-fills: framework `Vite`, build command `npm run build`, output directory `dist`. You shouldn't need to change anything — just click **Deploy**.
   - Every future push to `main` redeploys automatically.
   - **Important:** `package.json` must sit at the root of your GitHub repo (not inside a subfolder like `harsh-portfolio/`). If it ends up nested, either move everything up a level before pushing, or set Vercel's Project Settings → General → Root Directory to that subfolder's name.

## Project structure

```
src/
├── App.jsx
├── main.jsx
├── assets/                 profile photo + thumbnails/ (one cover per project)
├── data/                   ALL editable content lives here
│   ├── site.js             name, email, phone, Behance URL
│   ├── projects.js         case studies + Dropbox PDF links
│   ├── research.js         research papers (thumbnail + PDF link)
│   ├── about.jsx           about text + fact list
│   ├── hero.js             hero blurb + stats
│   ├── process.js          "How I work" steps
│   ├── experience.js       experience + education
│   ├── skills.js           skill chips
│   └── navigation.js       header links
├── components/
│   ├── layout/Header.jsx
│   ├── sections/           Hero, About, Work, Research, Process, Experience, Skills, Contact
│   ├── ui/                 SectionHead, BehanceBadge
│   └── pdf/                PdfModal (scrolling case-study popup) + PdfPage
├── hooks/
│   ├── usePdfDocument.js   loads a PDF with pdf.js
│   └── useModalDismiss.js  Esc to close + background scroll lock
│   ├── useTheme.js         light/dark toggle (saved in localStorage)
│   ├── useActiveSection.js highlights the current section in the nav
└── styles/                 one CSS file per section, imported by index.css
```

## Where to edit

- **Case studies:** `src/data/projects.js`. Each project has a `pdf` (Dropbox link) and `thumbnail` (image in `src/assets/thumbnails/`).
- **Research papers:** `src/data/research.js`. Add a thumbnail in `src/assets/thumbnails/` and a `pdf` link; the card shows "Coming soon" until `pdf` is filled.
- **Contact details / Behance:** `src/data/site.js`. Used by the header, hero, contact section and badge.
- **Other copy:** the matching file in `src/data/`.
- **Theme:** `src/styles/base.css` holds the colour/type variables for both themes — dark in `:root`, light in `:root[data-theme='light']`. Use the variables (not hex values) in new CSS so both themes keep working.
