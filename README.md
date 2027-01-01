<div align="center">

<a href="https://www.adilaben.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.png">
    <img src="docs/images/banner-light.png" alt="Aâdila Bendahou — Engineer by trade. Artist by eye. AI-fluent by choice." width="100%">
  </picture>
</a>

<br>

**The portfolio of Aâdila Bendahou**: full-stack software engineer and team lead in Casablanca.<br>
One screen, eight chapters, no scrolling.

<br>

<a href="https://www.adilaben.com"><img src="https://img.shields.io/badge/Live-adilaben.com-2B4BFF?style=for-the-badge&labelColor=111111" alt="Live site"></a>
<a href="https://www.adilaben.com/fr/"><img src="https://img.shields.io/badge/Version-française-F3F1EC?style=for-the-badge&labelColor=111111" alt="Version française"></a>
<a href="https://pages.cloudflare.com"><img src="https://img.shields.io/badge/Hosted_on-Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white&labelColor=111111" alt="Cloudflare Pages"></a>

<img src="https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML">
<img src="https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111" alt="JavaScript">
<img src="https://img.shields.io/badge/dependencies-0-111111?style=flat-square" alt="Zero dependencies">
<img src="https://img.shields.io/badge/build_step-none-111111?style=flat-square" alt="No build step">
<img src="https://img.shields.io/badge/EN_·_FR-bilingual-2B4BFF?style=flat-square" alt="Bilingual">

</div>

<br>

<p align="center">
  <img src="docs/images/preview.gif" alt="Moving through the eight chapters of the portfolio" width="88%">
</p>

<br>

## ✦ The idea

Most portfolios are a long scroll of the same sections. This one works like a short film in **eight chapters**.
A single pencil line runs along the bottom of the screen, and its blue tip (the tip of my logo) travels to the chapter you're reading.

| | |
|---|---|
| **One screen** | Every chapter fits the viewport. Move with the chapter bar, the arrow keys, or a swipe on a phone. |
| **One line** | The AB monogram is drawn in a single stroke and ends in a pencil tip: engineering and drawing in one gesture. |
| **Real content, no filler** | Medical screens use sample data; everything else is real: experience, education, side projects, recommendations. |

<br>

<p align="center">
  <img src="docs/images/chapters.png" alt="The eight chapters: Hello, Work, Side projects, Path, Skills, Words, Art, Contact" width="100%">
</p>

<br>

## ◐ Light, dark, English, French

<p align="center">
  <img src="docs/images/themes.png" alt="The site in light mode in English and in dark mode in French" width="100%">
</p>

- **Theme** follows the visitor's device by default and remembers a manual choice. No flash of the wrong theme on load.
- **Languages** are two real pages (`/` and `/fr/`) linked with `hreflang`, so search engines show each visitor the right one.

<br>

## ▢ Made for phones too

<p align="center">
  <img src="docs/images/mobile.png" alt="The portfolio on phones" width="100%">
</p>

On small screens, each chapter scrolls on its own, the chapter bar becomes a compact "03 / 08" counter, and you can swipe between chapters.

<br>

## ⚡ Under the hood

<table>
<tr>
<td width="50%" valign="top">

**Performance**
- Plain HTML, CSS and JS with **zero dependencies**
- Self-hosted variable fonts, preloaded
- WebP images with fixed dimensions (no layout shift)
- Content-hashed CSS/JS, cached for a year
- Animations in CSS only; respects *reduced motion*

</td>
<td width="50%" valign="top">

**SEO & sharing**
- Title, description, canonical and `hreflang` per language
- `ProfilePage` + `Person` structured data (JSON-LD)
- Open Graph and Twitter cards with custom 1200×630 images
- `sitemap.xml` and `robots.txt`
- All text is in the HTML: without JavaScript the site becomes a normal page

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Accessibility**
- Semantic sections, one `h1`, labelled navigation
- Skip link, visible focus, full keyboard control
- Chapter links (`/#work`, `/fr/#path`) you can share
- Text contrast meets WCAG AA in both themes

</td>
<td width="50%" valign="top">

**Security & hosting**
- Strict Content-Security-Policy (inline script allowed by hash)
- `_headers` with the usual hardening headers
- `_redirects` for `/resume` and `/cv`
- Deploys on every push with Cloudflare Pages

</td>
</tr>
</table>

<br>

## 🗂 Structure

```text
.
├── site/                     ← everything that gets published
│   ├── index.html            English page
│   ├── fr/index.html         French page
│   ├── assets/
│   │   ├── css/site.[hash].css
│   │   ├── js/site.[hash].js
│   │   ├── fonts/            Inter · Instrument Serif (woff2)
│   │   └── img/              photos, artwork, share images
│   ├── _headers              caching + security
│   ├── _redirects            résumé links
│   ├── sitemap.xml · robots.txt · 404.html
│   └── favicon.svg · icons · site.webmanifest
└── docs/images/           images for this README (not published)
```

<br>

## 🚀 Run it locally

```bash
git clone https://github.com/adilaben/portfolio.git
cd portfolio
python3 -m http.server 8080 --directory site   # or: npx serve site
```

Then open <http://localhost:8080>.

## ☁️ Deploy (Cloudflare Pages, free)

1. **Workers & Pages → Create → Pages → Connect to Git**, then choose this repository.
2. Framework preset **None** · Build command *(empty)* · Build output directory **`site`**
3. **Custom domains →** add `www.adilaben.com`.

Every push to `main` now redeploys the site automatically. The full guide, including Google Search Console, is in [DEPLOY.md](DEPLOY.md).

## ✏️ Common edits

| I want to… | Edit |
|---|---|
| Change the résumé PDF | the `/resume` (EN) or `/cv` (FR) line in `site/_redirects` |
| Change some text | `site/index.html` (EN) and `site/fr/index.html` (FR); each chapter is a `<section id="…">` |
| Move to another domain | replace `https://www.adilaben.com/` in both `index.html` files, `sitemap.xml` and `robots.txt` |

<br>

## 🤝 Let's talk

<p>
<a href="mailto:contact@adilaben.com"><img src="https://img.shields.io/badge/Email-contact@adilaben.com-111111?style=for-the-badge&logo=maildotru&logoColor=white" alt="Email"></a>
<a href="https://www.linkedin.com/in/aadila-bendahou/"><img src="https://img.shields.io/badge/LinkedIn-aadila--bendahou-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
<a href="https://www.fiverr.com/artistadila"><img src="https://img.shields.io/badge/Fiverr-artistadila-1DBF73?style=for-the-badge&logo=fiverr&logoColor=white" alt="Fiverr"></a>
<a href="https://twitter.com/AdilaDev"><img src="https://img.shields.io/badge/X-@AdilaDev-111111?style=for-the-badge&logo=x&logoColor=white" alt="X"></a>
</p>

<br>

<div align="center">
<sub>Designed and built by <b>Aâdila Bendahou</b> · Casablanca · Fonts: <a href="https://rsms.me/inter/">Inter</a> and <a href="https://fonts.google.com/specimen/Instrument+Serif">Instrument Serif</a> (SIL Open Font License)</sub>
</div>
