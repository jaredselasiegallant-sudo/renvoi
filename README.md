# renvoi — website

The public site for **Renvoi**, a citation review tool for Microsoft Word.

This repository holds the website and the release downloads only. The application
source is kept in a separate private repository.

- **Live site:** `https://jaredselasiegallant-sudo.github.io/renvoi/`
- **Downloads:** `https://github.com/jaredselasiegallant-sudo/renvoi/releases`
- **Developer:** Jared Selasie Gallant · **Publisher:** GRIMS STUDIO

---

## What's in here

```
index.html          landing page
support.html        optional GitHub Sponsors page
docs.html           documentation
privacy.html        privacy policy
styles.css          all styling (light + dark)
site.js             menu, walkthrough tabs, reveals, header state
404.html            not-found page
favicon.svg/.ico    icons
apple-touch-icon.png
assets/             screenshots, WebP + PNG, icon, og-image
assets/fonts/       self-hosted Inter + Source Serif 4 (OFL)
SHA256.txt          checksum of the current installer
license.txt         proprietary licence
robots.txt          sitemap.xml   .nojekyll
```

No build step and no dependencies. Fonts are self-hosted Latin subsets; the
site loads no third-party scripts, fonts, or trackers. JavaScript is limited
to navigation and the walkthrough; content and documentation work without it.

## Local preview

```bash
python3 -m http.server 8899
# then open http://127.0.0.1:8899/
```

Opening `index.html` directly with `file://` also works.

## Before you publish: replace the owner placeholder

Every URL currently uses the placeholder `jaredselasiegallant-sudo`. Replace it with your
GitHub username or organisation, once:

```bash
grep -rl jaredselasiegallant-sudo . --exclude-dir=.git | xargs sed -i 's/jaredselasiegallant-sudo/your-username/g'
```

Files affected: `index.html`, `support.html`, `docs.html`, `privacy.html`, `404.html`, `robots.txt`, `sitemap.xml`, `README.md`.

If you name the repository something other than `renvoi`, also update the
`/renvoi/` paths in `404.html` and the canonical URLs in `index.html`.

## Deploy

1. Create a **public** repository named `renvoi`.
2. Push this folder to it:

   ```bash
   git remote add origin https://github.com/jaredselasiegallant-sudo/renvoi.git
   git push -u origin main
   ```

3. In the repository: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)**
4. The site appears at `https://jaredselasiegallant-sudo.github.io/renvoi/` within a minute or two.

`.nojekyll` is present so GitHub serves the folder as-is without Jekyll.

## Publishing a release (the installer)

GitHub blocks files over 100 MB in git history, so the installer is **never
committed**. It is attached to a release instead.

Via the web UI: **Releases → Draft a new release**

- Tag: `v1.1.0`
- Title: `Renvoi 1.1.0`
- Attach: `Renvoi-1.1.0-win64.exe`, `Renvoi-1.1.0-win64.exe.blockmap`, and `latest.yml`
- Description: paste `release-notes-1.1.0.md`

Or with the GitHub CLI:

```bash
gh release create v1.1.0 "dist/Renvoi-1.1.0-win64.exe" "dist/Renvoi-1.1.0-win64.exe.blockmap" dist/latest.yml \
  --title "Renvoi 1.1.0" \
  --notes-file release-notes-1.1.0.md
```

The site's **Download** button points at `releases/latest`, so it follows new
releases automatically. The direct link is version-pinned and must be updated
by hand when the version changes.

## When you ship a new version

1. Update the version number in `index.html` (hero meta, download card, meta tags, JSON-LD) and `docs.html`.
2. Replace the screenshots in `assets/` if the UI changed, and regenerate the `.webp` files.
3. Update `SHA256.txt` and the checksum shown in the download card.
4. Update `sitemap.xml` `lastmod` and the effective date on `privacy.html` if the policy changed.
5. Create the new release with the new installer.

Regenerating WebP from a PNG:

```bash
ffmpeg -i shot.png -c:v libwebp -quality 80 -compression_level 6 shot.webp
```

The fonts are the Latin subsets of Inter (variable, 400–600) and Source Serif 4
(600), licensed under the SIL Open Font License. Their licence files are in
`assets/fonts/`.

## Custom domain later

Add a `CNAME` file containing the domain, point a `CNAME` DNS record at
`jaredselasiegallant-sudo.github.io`, then update the canonical and Open Graph URLs in
`index.html`. The `/renvoi/` paths in `404.html` become `/` at that point.

## Licence

The site content and the Renvoi application are proprietary.
© 2026 GRIMS STUDIO. All rights reserved. See `license.txt`.

Renvoi is an independent tool and is not affiliated with or endorsed by the
Zotero project, the Corporation for Digital Scholarship, Elsevier, or Clarivate.
Zotero, EndNote, and Mendeley are trademarks of their respective owners and are
referenced only to describe compatibility.
