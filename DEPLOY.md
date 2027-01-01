# Deploy & launch checklist

## 1 · Put the code on GitHub
Create a repository (for example `adilaben/portfolio`) and push this folder to it: `site/`, `docs/`, `README.md`, `DEPLOY.md`.

## 2 · Connect Cloudflare Pages (free)
1. dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git** → pick the repository.
2. Framework preset **None** · Build command *(leave empty)* · Build output directory **`site`** → **Save and Deploy**.
3. The site goes live at `https://<project>.pages.dev`.
4. **Custom domains → Set up a custom domain** → `www.adilaben.com`. Also add `adilaben.com` and redirect it to `www`
   (Cloudflare: **Rules → Redirect Rules → "Redirect from root to www"**).

From now on, every push to `main` redeploys the site.

## 3 · Get found on Google
- **Google Search Console**: add `https://www.adilaben.com/`, verify with DNS (one click when Cloudflare manages DNS), then submit `https://www.adilaben.com/sitemap.xml`.
- **Bing Webmaster Tools**: choose "Import from Google Search Console".
- Put `https://www.adilaben.com` on LinkedIn, GitHub, Fiverr and X, so Google can tell that the site and the profiles belong to the same person.
- Check the share preview at linkedin.com/post-inspector.
- Optional: turn on **Web Analytics** in the Pages project (cookie-free; the security headers already allow it).

## 4 · Everyday edits
| Change | File |
|---|---|
| Résumé PDF | `site/_redirects` → `/resume` (EN) and `/cv` (FR) |
| Text | `site/index.html` (EN) · `site/fr/index.html` (FR) |
| Domain | `https://www.adilaben.com/` in both `index.html`, `sitemap.xml`, `robots.txt` |
