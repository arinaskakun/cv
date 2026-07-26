# Aryna Skakun — CV Website

A polished, single-page personal CV site for **Aryna Skakun** — a Computer
Science student in Frankfurt am Main building digital products and moving into
product management. Static HTML/CSS/JS, no build step.

## Features
- Clean editorial hero with a short profile, plus an `aryna.json` code card in
  the About section (traffic-light editor window) that adds a playful,
  programming-flavoured personal touch.
- Hero portrait, experience timeline, a featured **Digital Banking Backend**
  project, grouped skills, animated language-proficiency bars (6 languages),
  education, and a contact section.
- Warm editorial design (Fraunces + Inter), scroll-reveal animations, fully
  responsive, and `prefers-reduced-motion` friendly.

## File structure
```
index.html      # markup + all content
styles.css      # design system, layout, animations
script.js       # typewriter greeting, scroll reveals, animated bars, nav
assets/
  aryna.jpg               # portrait
  Aryna-Skakun-CV.pdf     # downloadable CV
```

## View locally
Because the page loads local assets, open it through a tiny web server (not
`file://`) so everything resolves cleanly:

```bash
cd /workarea/ar
python3 -m http.server 8000
# then open http://localhost:8000
```

(Opening `index.html` directly by double-click also works in most browsers.)

## Deploy (free options)
- **GitHub Pages** — push this folder to a repo, then *Settings → Pages →
  Deploy from branch → `main` / root*. Site goes live at
  `https://<user>.github.io/<repo>/`.
- **Netlify / Vercel** — drag-and-drop the folder onto the dashboard, or connect
  the repo. No build command, publish directory = project root.

## To personalise
- **Photo / CV:** swap the files in `assets/` (keep the same names), or update
  the paths in `index.html`.
- **Colours / fonts:** all tokens live at the top of `styles.css` under
  `:root` (`--accent`, `--gold`, `--ink`, `--cream`, …).
- **About JSON card:** edit the `aryna.json` code block in the About section of
  `index.html` (the `.code-card`) to change the interests / personality lines.
