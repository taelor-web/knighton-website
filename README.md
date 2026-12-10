# Knighton Architecture website

The Knighton Architecture site (v2 design), as plain HTML/CSS/JS so it can be
hosted anywhere for free and edited with Claude. It replaces the Squarespace site
at knightonarchitecture.com.

Repo: `taelor-web/knighton-website`, hosted on GitHub Pages from the `main` branch root.
Preview: https://taelor-web.github.io/knighton-website/ (the live domain is still on Squarespace; see `DOMAIN-SWITCH.md`).

## Preview and publish

**Preview locally.** Run a local web server in `C:\dev\knighton-website`, then
open http://localhost:8000. For example, with Python installed:

```powershell
python -m http.server 8000
```

Double-clicking `index.html` also mostly works, since links are relative.

**Publish.** Commit and push to `main`. GitHub Pages rebuilds automatically,
usually within a minute or two:

```powershell
git add -A
git commit -m "Describe the change"
git push
```

Watch progress under the repo's **Actions** tab. Always work in the clone at
`C:\dev\knighton-website`, never in Google Drive or OneDrive: Drive sync corrupts git.

Open items are in `TODO.md`. The domain cutover checklist is `DOMAIN-SWITCH.md`.

## Design system (v2)

- Fonts: Barlow Condensed (headings), Instrument Sans (body), IBM Plex Mono (labels), from Google Fonts.
- Colors: green `#7d9862`, charcoal `#161716`, bone `#ecebe6`.
- Every page shares `assets/css/header.css`, `assets/js/header.js` and `assets/css/footer.css`.
- **Cache-busting:** CSS/JS links carry a `?v=` param. When you change a shared
  file, bump its `?v=` on every page that uses it, or visitors may keep the old copy.

## Folder layout

```
index.html                 Home                 v2.css + v2.js
our-approach.html          Our Approach         v2.css + approach.css/js
our-team.html              Who We Are + bios    v2.css + who.css/js (bios open from #name, e.g. our-team.html#taelor)
work.html                  Our Work             v2.css + work.css/js
work/*.html                Project pages (22)   site.css + site.js
field-journal.html         Field Journal        v2.css + journal.css/js
field-journal/*.html       Stories (5)          v2.css + journal.css/js
contact-1.html             Begin Now            v2.css + contact.css + v2.js
404.html                   Not-found page (GitHub Pages serves it for any missing URL)
sitemap.xml, robots.txt    For search engines, using knightonarchitecture.com URLs
working-1.html             Redirect stub → work.html (old Services URL)
our-team/*.html            Redirect stubs → our-team.html#name (old Squarespace bio URLs)
assets/css, assets/js      Styles and scripts
assets/img/                Website images (resized to 2000px max for fast loading)
assets/video/              Re-hosted MP4 videos + poster images
assets/brand/              Logo, shield and favicon
```

Page names match the old Squarespace URLs (for example `/work/patey-aviation-park`),
so existing Google results and links keep working once the domain moves. GitHub
Pages serves `.html` files without the extension.

## Source / regeneration

`_build/` has the scripts used to make the original Phase 1 copy from the
captured Squarespace pages. They're not needed for day-to-day edits, and
re-running them could overwrite the v2 pages. Edit the HTML directly, or ask Claude.
