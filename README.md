# kounted-site

The marketing site for [kounted.co](https://kounted.co). Plain static HTML and CSS with one small JavaScript file. There is no build step.

## Layout

```
site/
  index.html        the whole page: all copy lives here
  404.html          not found page
  privacy.html      what Kounted holds and why; update it when that changes
  assets/styles.css all styling, colors and type at the top in :root
  assets/main.js    menu, "What you get" tabs, chart draw-in, copy button
  assets/logo*.svg  logo lockup (dark and light) and mark
  assets/fonts/     Newsreader and JetBrains Mono, self-hosted
  assets/sample-page*.webp  pictures of the sample report check: whole page, and a close-up for small screens
  assets/ahmed-safwat.webp  founder photo
  assets/demo-overview*.webp  pictures of /demo/ in the hero: top of the page, and a close-up for phones; remake both, and og-image.png, when the demo opens on other figures
  sample-report-check.pdf   the sample page itself; if it changes, remake both pictures
  favicon.svg, favicon-32.png, apple-touch-icon.png, og-image.png
  robots.txt, sitemap.xml, CNAME
.github/workflows/pages.yml   deploys site/ on every push to main
```

## Edit copy

1. Open `site/index.html`. Each section starts with a comment such as `<!-- 05 How it starts -->`.
2. Change the text between the tags. Keep sentences short. Say "every night" for our counting, and "daily" only for history by day.
3. House rules: no em dashes, no prices anywhere, all figures and handles are invented and labeled as sample data, and the main button opens the live demo. The one free offer is the report check: an email to
   `hello@kounted.co` with the subject "Free report check request" and a ready-written body.
   The body is URL-encoded, with `%0D%0A` for each line break. If you change one, change them all, in `404.html` too.
   Links that show only the address have no subject or body.
4. If you change the page title or description, update the matching `og:` and `twitter:` tags in the `<head>` too.

## Preview locally

```bash
python3 -m http.server 4173 --directory site
```

Then open http://localhost:4173.

## Visitor stats

[GoatCounter](https://kounted.goatcounter.com) counts page views and clicks on `index.html` and `404.html`, without cookies. It is not on `privacy.html` or `/demo/`.

A link is counted when it has `data-goatcounter-click`. Keep these names: `click-audit`, `click-demo`, `click-sample`, `click-login`, `click-linkedin`, `click-email`, `click-copy-email`. Views on localhost are not counted. To leave your own visits out, open `https://kounted.co/#toggle-goatcounter` once in each browser you use.

## Redeploy

Commit and push to `main`. The GitHub Actions workflow publishes `site/` to GitHub Pages in about a minute. You can watch it under the repo's Actions tab, or run it by hand from there with "Run workflow". Each deploy also sets each page's date in `sitemap.xml` to the last commit that changed that page.

```bash
git add -A
git commit -m "Update copy"
git push
```

## Social image

`site/og-image.png` is 1200x630. If the headline changes, regenerate it from a screenshot of a 1200x630 page in the same style, or ask for it to be rebuilt.
