# Abdelfattah Mohammed — Portfolio

Personal portfolio for **Abdelfattah Mohammed**, AI & Automation Engineer based in Cairo, Egypt.

A single-page site with a dark "AI lab" terminal aesthetic and a personal monogram brand (**AM / abdelfattah.dev**). Built from scratch with no front-end frameworks or template libraries.

## Stack

- **HTML5** — semantic, accessible markup (skip link, ARIA, reduced-motion support)
- **CSS3** — custom properties, grid/flex layout, scroll-driven reveals, fully responsive
- **Vanilla JS** — no dependencies. Handles the mobile nav, scroll-reveal (IntersectionObserver),
  active-section highlighting, and the animated hero terminal typer
- **Google Fonts** — Bricolage Grotesque (display), JetBrains Mono (terminal/labels), Hanken Grotesk (body)

No build step. Inline SVG icons; the favicon is an inline data-URI monogram.

## Sections

`home` · `about` · `work` (experience) · `projects` · `stack` · `contact`

All content is real CV data — no placeholder stats or testimonials.

## Run locally

Just open `index.html`, or serve it:

```bash
python -m http.server      # then visit http://localhost:8000
# or
npx http-server
```

## Customize

| What | Where |
| --- | --- |
| Colors / fonts / spacing | CSS variables in the `:root` block of `css/styles.css` |
| Copy, projects, experience | `index.html` |
| Terminal lines, interactions | the `script` array and handlers in `js/main.js` |

## Files

- `index.html` — markup and content
- `css/styles.css` — all styling
- `js/main.js` — interactions
- `Profile.pdf` / `extract_pdf.py` — source CV and the helper used to extract its text

---

© Abdelfattah Mohammed · Cairo, EG
