# Yannick Koudjodji — personal site

Hand-built static portfolio + blog, designed to deploy on [Cloudflare Pages](https://pages.cloudflare.com/).

## Project structure

```
yannickkoudjodji.com/
├── index.html          # Main page (hero, about, projects, blog, contact, footer)
├── 404.html            # Custom 404 page
├── robots.txt          # Crawl rules + sitemap pointer
├── style.css           # All styles
├── index.js            # Mobile nav toggle + smooth scroll
├── blog.js             # Blog rendering + scroll fade-in
├── form.js             # Contact form handler (mailto fallback + Formspree-ready)
└── images/             # Add project/blog images here (referenced in blog.js)
```

## Local preview

Open `index.html` in a browser, or serve locally:

```bash
cd yannickkoudjodji.com
python3 -m http.server 8080
# open http://localhost:8080
```

## Customize

### Content
- **Site name / bio / tagline** — edit the `<header>` and `<section id="about">` in `index.html`.
- **Projects** — edit the `.card` blocks in `index.html` (or I can move them into a JSON file and render them from JS if you prefer).
- **Blog posts** — edit the `posts` array in `blog.js`. Add a `slug`, `date`, `title`, `excerpt`, `readMore` URL, and optionally an `img` path.
- **Contact** — update `form.js` with your real email and your Formspree (or other) endpoint. See the notes inside `form.js`.

### Colors
All colors live as CSS variables in `style.css`:
- `--navy`, `--navy-2`, `--navy-3` — dark backgrounds
- `--gold`, `--gold-soft` — accent
- `--white`, `--off-white`, `--muted` — text
- `--on-dark` — text on dark backgrounds

Change the values in `:root` and the whole site updates.

### Images
Add images to `images/` and reference them in:
- `blog.js` — each post can have an `img` key (path relative to `index.html`)
- `index.html` — hero, project cards, etc.

## Deploy to Cloudflare Pages

### Option A — GitHub (recommended)
1. Create a GitHub repo and push this folder to it.
2. In the Cloudflare dashboard: **Pages → Create a project → Connect to Git** → select the repo.
3. Build settings: **None** (this is a static site, no build step). Root directory: the folder with `index.html`.
4. Cloudflare Pages deploys on every push to the connected branch.

### Option B — direct deploy from the CLI
If you have the Cloudflare CLI (`wrangler`) and a Cloudflare account:

```bash
npm install -g wrangler
wrangler pages deploy ./yannickkoudjodji.com --project-name=yannickkoudjodji.com
```

### Custom domain: yannickkoudjodji.com
1. In Cloudflare Pages, go to the project → **Custom domains** → add `yannickkoudjodji.com` (and `www.yannickkoudjodji.com`).
2. If the domain is already on Cloudflare, Pages configures the DNS automatically.
3. If the domain is on another registrar, point the nameservers to Cloudflare first, then add the custom domain in Pages.

## Contact form
Out of the box the form opens the visitor's email client with the message pre-filled (`mailto:`). For real submissions, plug in a form backend:
- **Formspree** — free tier, just set `form.action` in `index.html` and update the `fetch()` block in `form.js` (the commented example is in the file).
- **Cloudflare Workers + KV / D1** — for a fully self-hosted path, I can add a small worker that accepts the POST and emails or stores it.

## Notes
- Fonts: Inter (body) + Playfair Display (headings) loaded from Google Fonts.
- The site is fully responsive; the nav collapses to a hamburger menu below 760px.
- Blog posts use a fade-in-on-scroll effect via IntersectionObserver.
