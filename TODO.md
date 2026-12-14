# TODO

Items to finish before (or after) moving knightonarchitecture.com off Squarespace.
See `DOMAIN-SWITCH.md` for the cutover itself.

## After go-live (site went live 2026-12-10)

- [ ] Submit the sitemap in Google Search Console (see `DOMAIN-SWITCH.md`).
- [ ] Cancel the Squarespace **website** plan after a week or two of clean
      running. Keep the domain registration.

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
- [x] **Link preview tags** (2026-12-10). All 33 main pages have `og:image`,
      `og:url`, `og:type` and `twitter:card`, using each page's hero photo and
      absolute `https://knightonarchitecture.com/...` URLs. Images show in
      previews once the domain points here. New pages need the same tags.
- [x] **Patey Aviation fly-through video** re-encoded (2026-12-10) from 47.8 MB
      1080p to 16.7 MB 720p H.264 (two-pass, faststart), visually the same.
- [x] **`site.js` cache-busting** `?v=` added on the project pages (2026-12-10).
- [x] **Fonts.** Dropped the Adobe Fonts plan: the v2 design uses Barlow
      Condensed, Instrument Sans and IBM Plex Mono from Google Fonts, which are
      free to use on any host.
- [x] **Unsplash hotlink.** No longer applies: `working-1.html` is now a redirect,
      and the Unsplash photos on `our-team.html` are saved in `assets/img/`.
