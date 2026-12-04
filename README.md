# Portfolio — Nguyen Van Minh

Personal portfolio of **Nguyen Van Minh**, Odoo Developer & Team Lead (ERP · MES, Odoo 13–19).

A static site: plain HTML, CSS and JavaScript. It has no build step and no dependencies.

## Effects

- **English / Tiếng Việt** switch in the nav. The choice is remembered, `?lang=vi` / `?lang=en` links work, and first-time visitors get the language of their browser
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
  website: 'https://portfolio.minhnguyendev.io.vn',
  github: 'https://github.com/minhminh191000',
};
```

Projects, experience and skills are plain arrays in the same file. Any text can be a plain string, or `{ en: '…', vi: '…' }` for a different wording per language; interface labels live in `UI`. To update the CV download, replace `assets/files/CV_Nguyen_Van_Minh.pdf`.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Run with Docker

```bash
docker compose up -d --build          # serves on http://127.0.0.1:8088
PORT=8090 docker compose up -d --build
```

The image is `nginx:alpine` with gzip, asset caching and a `/healthz` endpoint. The port is bound to `127.0.0.1` only, so the site is reachable from outside only through the tunnel.

## Deploy behind Cloudflare Tunnel

For a server that already runs a **CLI-managed named tunnel** (`cloudflared` as a systemd service):

```bash
git clone https://github.com/minhminh191000/portfolio-my-self.git
cd portfolio-my-self
./deploy/deploy.sh                                   # → portfolio.minhnguyendev.io.vn
./deploy/deploy.sh me.migor.site                     # any hostname on a Cloudflare zone
PORT=8090 TUNNEL_NAME=home ./deploy/deploy.sh        # override port / tunnel
```

The script:

1. Runs `git pull`.
2. Runs `docker compose up -d --build` and waits for `/healthz`.
3. Adds `hostname → http://localhost:PORT` to the tunnel's `config.yml`, above the catch-all rule. It keeps a timestamped backup and skips the step if the rule is already there.
4. Runs `cloudflared tunnel route dns <tunnel> <hostname>`.
5. Validates the ingress rules (it restores the backup if they are invalid), then restarts `cloudflared`.

To redeploy after a code change, run the same command again.

| Variable | Default | Meaning |
|---|---|---|
| `HOSTNAME_PUBLIC` / 1st arg | `portfolio.minhnguyendev.io.vn` | public hostname |
| `PORT` | `8088` | local port of the container |
| `TUNNEL_NAME` | `home` | named tunnel |
| `CF_CONFIG` | `/etc/cloudflared/config.yml`, then `~/.cloudflared/config.yml` | tunnel config file |
| `CF_SERVICE` | `cloudflared` | systemd unit to restart (other `*cloudflared*` units, system or `--user`, are detected automatically) |
| `FORCE_RESTART` | `0` | set to `1` to always restart cloudflared |
| `SKIP_PULL` | `0` | set to `1` to skip `git pull` |

## Publish with GitHub Pages

1. In the repo, go to **Settings → Pages**.
2. Under **Source**, choose *Deploy from a branch*, then `main` / `root`.
3. The site goes live at `https://minhminh191000.github.io/portfolio-my-self/`.
