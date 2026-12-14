# Domain switch: knightonarchitecture.com → GitHub Pages

**Done 2026-12-10.** knightonarchitecture.com is served by GitHub Pages from this
repo (`main` branch root). The `CNAME` file holds the domain; don't delete it.
The old `taelor-web.github.io/knighton-website/` address redirects to the domain.

## DNS now (Squarespace Domains → knightonarchitecture.com → DNS)

Nameservers stay `ns-cloud-d1..d4.googledomains.com` (Squarespace Domains).
The "Squarespace Defaults" preset was replaced; these custom records serve the site:

| Type | Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `taelor-web.github.io` |
| TXT | `_github-pages-challenge-taelor-web` | GitHub domain verification. **Keep it**: it stops anyone else claiming the domain on GitHub Pages. |

Everything else is unchanged and must stay: Google Workspace email (MX, SPF,
`google._domainkey`), SendGrid, the Google app CNAMEs, `feasibility` / `grif*`
A records, `MS=ms12011913`, and the Squarespace Domain Connect preset.

## Checklist

- [x] Verify the domain on GitHub (account Settings → Pages → Verified domains).
- [x] Add `CNAME` file (commit "Add CNAME for knightonarchitecture.com").
- [x] Replace the Squarespace website records with GitHub's (above).
- [x] HTTPS certificate issued (2026-12-14, auto-renews), then **Enforce HTTPS** ticked.
- [x] Test `http://`, `https://`, `www.` and bare domain all land on
      `https://knightonarchitecture.com/`.
- [ ] Submit `https://knightonarchitecture.com/sitemap.xml` in Google Search Console.
- [ ] Spot-check pages and old Google result links for a few days.

## Squarespace

- **Do not cancel the domain.** The registration lives in Squarespace Domains,
  separate from the website plan. Keep auto-renew on (or transfer it later).
- After the new site has run cleanly for a week or two, cancel the Squarespace
  **website** subscription. Export anything you still want first (blog posts,
  form submissions, original images). Nothing on this site loads from Squarespace.

## Rollback

In Squarespace DNS, delete the GitHub A/AAAA records and the `www` CNAME, then
**Add preset → Squarespace Defaults** (or add by hand: A `@` →
`198.185.159.144`, `198.185.159.145`, `198.49.23.144`, `198.49.23.145`;
CNAME `www` → `ext-sq.squarespace.com`). Then remove the custom domain in repo
Settings → Pages (or delete `CNAME`). Changes take up to 4 hours to spread.
