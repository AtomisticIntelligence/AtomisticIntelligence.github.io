# Contributing to the lab website

Maintenance notes for this repository — the static site behind [atomistics.ai](https://atomistics.ai). For what the lab is about, see [README.md](README.md).

## How the site is built

Plain static HTML/CSS/JS: no build step and no external fonts or CDNs, so it loads quickly from mainland China. GitHub Pages serves the repository root (`CNAME` → `atomistics.ai`).

## Pages

| Page | File |
|---|---|
| 首页 Home | `index.html` |
| 研究方向 Research | `research.html` |
| 团队成员 People | `people.html` |
| 新闻动态 News | `news.html` |
| 开放资源 Resources | `resources.html` (includes the full publications list) |
| 论文成果 Publications | `resources.html#publications` (anchor in the Resources page; `publications.html` redirects here) |
| 加入我们 Join Us | `join.html` |

## Common edits

| What | Where |
|---|---|
| Add a paper | `assets/js/data/publications.js` (+ figure in `assets/img/papers/`) |
| Add news | `assets/js/data/news.js` (newest first; Home shows the top 4) |
| Add a lab member | `people.html`, copy the commented `.member` block |
| Nav / footer (all pages) | `assets/js/layout.js` |
| Contact email | `CONTACT_EMAIL` at the top of `assets/js/main.js` |
| Colors / layout | `assets/css/style.css` |
| Logos | `assets/img/logo/` (`*_whitepurple.svg` = white text + violet accent, made from `*_blackpurple.svg` for dark backgrounds; `mark.svg` = atom mark) |
| Page title / description (SEO) | `<head>` of each page (English only; update the matching `og:title` / `og:description` too — the home page keeps a short `og:description` tagline) |
| Sitemap | `sitemap.xml` (add a `<url>` when adding a new page); `robots.txt` points to it; `publications.html` is a redirect stub and is not in the sitemap |

## Language

The site opens in English by default. Visitors can switch with the 中/EN button, and their choice is remembered (`localStorage` and the `ail_lang` cookie on `.atomistics.ai`). `?lang=en` or `?lang=zh` in the URL forces a language and remembers it.

Search-engine metadata (`<title>`, description, Open Graph tags) is English only; the Chinese text on the pages is shown by the language toggle, not by the indexable metadata.

Text on the pages has an `.l-en` and an `.l-zh` version side by side (the `publications.html` redirect page is the exception). Keep both versions in sync.

## Preview locally

    python3 -m http.server 8000   # then open http://localhost:8000

## Deploy

Push to `main` on `AtomisticIntelligence/AtomisticIntelligence.github.io`, then enable
**Settings → Pages → Deploy from a branch → main / (root)**.

## Search indexing

- `publications.html` is a redirect stub (0-second meta refresh + `rel=canonical` + JS that forwards `?lang=`) to `resources.html#publications`. Keep the canonical and the `?lang=` forwarding; do **not** add `noindex` — Google treats the instant refresh as a redirect and consolidates on the canonical target.
- After changing titles, descriptions, or URLs, request re-indexing in Google Search Console (URL Inspection → Request Indexing). Google typically reflects changes within a few days to a few weeks.
