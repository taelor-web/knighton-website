# Knighton Architecture website

This is the Knighton Architecture website: static HTML, CSS and JS, served by GitHub Pages from the `main` branch at https://knightonarchitecture.com.

## How edits work

All edits to the site follow the **editing-the-website** skill (`.claude/skills/editing-the-website/SKILL.md`):
- Work on a `draft/<name>-<topic>` branch.
- Preview locally with screenshots at desktop and phone width.
- Nothing goes to `main` (live) until the editor says "publish" for that draft.
- Every publish gets a line in `PUBLISH-LOG.md`.

## Design rules

- Keep the v2 design system:
  - Fonts: Barlow Condensed, Instrument Sans and IBM Plex Mono.
  - Colors: green `#7d9862`, charcoal `#161716`, bone `#ecebe6`.
  - Use the shared `assets/css/header.css`, `assets/js/header.js` and `assets/css/footer.css`.
- Bump the `?v=` cache-busting params on every page whenever shared CSS or JS changes.
- Ask before inventing facts, photos, names, dates or project details.
- Never run git inside Google Drive. The KA Drive is read-only: copy photos out of it into `assets/img/`.
- Don't change the domain or `CNAME`.

## Useful files

- `tools/preview-server.ps1`: local preview server, for when Python isn't installed.
- `tools/screenshot.ps1`: desktop and phone screenshots with headless Chrome (Windows).
- `assets/js/projects.js`: status banners ("In construction", "Closed"…) and related-project links for Our Work cards and project pages.
- `assets/js/featured.js`: the homepage's featured stories, which rotate every two weeks.
