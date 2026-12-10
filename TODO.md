# TODO

Items to finish before (or after) moving knightonarchitecture.com off Squarespace.
See `DOMAIN-SWITCH.md` for the cutover itself.

## Before go-live

- [ ] **Link preview images (`og:image`).** No page sets one, so links shared in
      texts, Slack, LinkedIn and Facebook show no picture. Add `og:image`,
      `og:url`, `og:type` and `twitter:card` to every page, using absolute
      `https://knightonarchitecture.com/...` URLs. Pages other than the home page
      also need `og:title` / `og:description`.
- [ ] **Patey Aviation fly-through video** (`assets/video/patey-aviation-flythrough.mp4`)
      is 47.8 MB, slow on phones. Re-encode smaller (~15–20 MB) or embed it from
      YouTube instead.

## After go-live

- [ ] **Clean up leftover Squarespace project URLs** and add redirects. For
      example `work/project-one-ephnc-yfl6w` = The Creamery. GitHub Pages has no
      server-side redirects, so keep a small stub page at each old URL with a
      `<meta http-equiv="refresh">` and a `<link rel="canonical">` to the new one
      (same pattern as `working-1.html` and the old `our-team/*.html` bios).
      Update `sitemap.xml` to match.
- [ ] Submit `https://knightonarchitecture.com/sitemap.xml` in Google Search Console.

## Optional

- [ ] Replace the Google Form "Get Started" button on `contact-1.html` with an
      EmailJS form, like the Ridgeline Scanning quote page.
- [ ] 65 images in `assets/img/` (about 10 MB) aren't used by any page. Kept on
      purpose for future use.

## Done

- [x] **Videos re-hosted** (2026-10-07). The six Squarespace-streamed videos now
      play from `assets/video/` as MP4s with local poster images. The Field
      Journal videos stay as YouTube embeds. Keep each MP4 under ~50 MB
      (GitHub's hard limit is 100 MB).
- [x] **All images and media are local** (checked 2026-12-10). Nothing loads
      from Squarespace; cancelling it won't remove anything from this site.
- [x] **Old v1 pages redirect** (`working-1.html`, `our-team/*.html` bios) to
      their v2 pages; each bio opens that person's profile on `our-team.html`.
- [x] **404 page, `sitemap.xml`, `robots.txt`** added (2026-12-10).
- [x] **`site.js` cache-busting** `?v=` added on the project pages (2026-12-10).
- [x] **Fonts.** Dropped the Adobe Fonts plan: the v2 design uses Barlow
      Condensed, Instrument Sans and IBM Plex Mono from Google Fonts, which are
      free to use on any host.
- [x] **Unsplash hotlink.** No longer applies: `working-1.html` is now a redirect,
      and the Unsplash photos on `our-team.html` are saved in `assets/img/`.
