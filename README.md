# Mohamed Benlfakih — Portfolio

A single-page portfolio for a cybersecurity engineer. Static HTML, CSS and vanilla
JavaScript — no build step, no dependencies, no framework.

**Live sections:** hero · about · experience · projects · skills · education ·
contact

## Preview locally

Just open `index.html` in a browser.

For a local server (recommended, so the CV download and clipboard API behave
exactly like in production):

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

## Files

```
portfolio/
├── index.html                  # all content lives here
├── assets/
│   ├── css/style.css           # theme, layout, responsive rules
│   ├── js/main.js              # nav, reveal animations, terminal, copy-email
│   ├── cv/
│   │   └── Mohamed_Benlfakih_CV.pdf
│   └── img/
│       ├── favicon.svg
│       └── og-cover.png        # 1200×630 social preview
└── README.md
```

## CVs

`assets/cv/Mohamed_Benlfakih_CV.pdf` (English) and `Mohamed_Benlfakih_CV_FR.pdf`
(French). Replace the files and keep the same names to update them.

## Deploy

Any static host works, the site has zero server requirements:

- **GitHub Pages** — push the folder to a repo, then *Settings → Pages → Deploy
  from branch → main / root*.
- **Netlify** — drag the `portfolio` folder onto <https://app.netlify.com/drop>.
- **Vercel** — `vercel deploy` from inside the folder, framework preset "Other".

## Design notes

- Dark "terminal" theme: near-black background, mint accent, monospace details,
  a subtle grid and a typing terminal in the hero.
- Fully responsive down to 360 px; the nav collapses into a menu below 860 px.
- Accessible: skip link, semantic landmarks, visible focus rings, labelled
  controls, `aria-live` toast, and all animation disabled under
  `prefers-reduced-motion`.
- Print stylesheet included, so `Ctrl+P` produces a clean light version.
- Fonts are loaded from Google Fonts (Inter + JetBrains Mono) with system
  fallbacks — the site still works fully offline.
- No tracking, no cookies, no analytics.

## Editing content

All copy is plain HTML in `index.html`. Section order is top to bottom; each
section starts with `<section class="section" id="...">`. Cards, bullets and
tags are plain `<article>` / `<li>` elements — duplicate a block to add a
project or a job, and update the matching entry in the nav if you add a section.
