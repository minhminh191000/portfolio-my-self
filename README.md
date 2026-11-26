# Portfolio — Nguyen Van Minh

Personal portfolio of **Nguyen Van Minh**, Odoo Developer & Technical Lead (ERP · MES, Odoo 13–19).

A static site: plain HTML, CSS and JavaScript. It has no build step and no dependencies.

## Effects

- Typing headline that cycles through roles, with a blinking caret
- Cursor spotlight, a scroll progress bar, and a sticky nav that blurs once you scroll
- 3D tilt on the portrait, with floating tech chips
- Endless tech marquee that pauses on hover
- Stat counters that count up when they scroll into view
- Project cards with a cursor-following glow, a lift on hover and an animated top bar, plus filter tabs (All / ERP / MES / Integration / Upgrade)
- Experience accordion and an Odoo version bar chart (v13 → v19) that grows into view
- Reveal-on-scroll for every section, and magnetic buttons
- Responsive down to phone width, with a mobile menu. All motion turns off when `prefers-reduced-motion` is set

## Structure

```
index.html
assets/
  css/style.css
  js/main.js        ← all content (projects, jobs, skills) + CONFIG
  img/portrait.jpg
  img/og.jpg        ← social share preview
  files/CV_Nguyen_Van_Minh.pdf
```

## Edit your details

Open `assets/js/main.js` and fill in `CONFIG` at the top:

```js
const CONFIG = {
  email: 'you@example.com',
  phone: '+84 ...',
  website: 'https://migor.site',
  github: 'https://github.com/minhminh191000',
};
```

Projects, experience and skills are plain arrays in the same file. To update the CV download, replace `assets/files/CV_Nguyen_Van_Minh.pdf`.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

1. In the repo, go to **Settings → Pages**.
2. Under **Source**, choose *Deploy from a branch*, then `main` / `root`.
3. The site goes live at `https://minhminh191000.github.io/portfolio-my-self/`.
