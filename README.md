# Superior Renovations LLC — Homepage Redesign Concept

A premium, mobile-first homepage design concept for **Superior Renovations LLC**, Omaha's
CTI-certified tile and stone contractor (CTI #1925 · NTCA member · TCNA/ANSI compliant).

Live business site: <https://www.superiorrenovationsnellc.com/>

> This repository holds a **design concept / demo build** of the homepage only. It is marked
> `noindex, nofollow` so it never competes with the business's real site in search results.
> It is not a replacement for the production website.

---

## 1. Business research (source: existing website)

| Item | Detail |
| --- | --- |
| Business name | Superior Renovations LLC |
| Owner | Zach Determan — CTI Certified Tile Installer #1925, NTCA member |
| Industry | Tile & stone contracting, bathroom/kitchen renovation, interior construction |
| Location | Omaha, Nebraska (serves the Omaha metro + Council Bluffs, IA) |
| Phone | (402) 819-8029 — call or text |
| Email | SuperiorRenovationsNELLC@outlook.com |
| Response time | Within 48 hours |
| Core services | Custom tile showers, steam shower conversions, heated floors, bathroom remodels, kitchen & backsplash tile, floors, fireplace tile, interior construction |
| Credentials | CTI #1925 · NTCA member · TCNA/ANSI methods (incl. steam-room SR613/SR614) · 15-Year Limited Shower Waterproofing Warranty |
| Service area | Omaha, Millard, Elkhorn, Papillion, La Vista, Bellevue, Gretna, Council Bluffs (IA) |

No business facts in this build are invented: all copy is derived from the existing site's
service pages (home, services, steam showers, shower tile, cost, contact).

## 2. Brand & design direction

**Palette sampled directly from the supplied logo artwork** (not estimated):

| Token | Hex | Use |
| --- | --- | --- |
| `--ink` | `#111110` | Primary dark surface, header, footer |
| `--ink-2` | `#1e1d1b` | Elevated dark panels |
| `--gold` | `#978860` | Brand gold — primary CTA, rules, accents |
| `--gold-light` | `#b6a67d` | Gold on dark backgrounds |
| `--gold-deep` | `#7b6d4c` | Gold on light backgrounds (contrast) |
| `--ivory` | `#f4efe6` | Text on dark |
| `--paper` | `#faf7f1` | Page background |

**Typography** — `Oswald` (500/600) for headings and uppercase UI labels, `Inter` (400/500/600)
for body and interface text. Both are self-hosted from `assets/fonts/` (no external requests, no
layout shift, works offline and on GitHub Pages sub-paths).

**Design direction:** editorial construction-portfolio — full-bleed photography, thin gold
rules, asymmetric portfolio grid, restrained borders instead of rounded cards, and a dark/light
rhythm that mirrors "what you see / what's underneath". No gradients-for-decoration, no emoji,
no generic three-card template.

**Homepage sections:** sticky header → signature hero (with credential strip) → brand intro →
services (editorial two-column) → steam-shower feature → selected work → why Superior →
process → service area → FAQ accordion → final CTA → footer. Plus a mobile-first floating
Call/Text bar and back-to-top control.

## 3. Structure

```
.
├── index.html            # Homepage
├── css/style.css         # Single stylesheet, CSS variables, mobile-first
├── js/script.js          # Vanilla JS: nav, accordion, reveal, icons, scroll state
├── assets/
│   ├── fonts/            # Self-hosted Oswald + Inter (woff2)
│   ├── images/           # Optimised JPEG photography
│   └── logo/             # Transparent logo lockup, monogram, favicon
├── .nojekyll             # GitHub Pages: serve files as-is
└── README.md
```

No build step, no dependencies, no backend. Open `index.html` or serve the folder.

## 4. Logo handling

The supplied logo was background-removed to true alpha (the original was flattened onto black),
trimmed and exported as `assets/logo/sr-full-logo.png`, which is used in the header and footer at
its original colours and proportions. A derived `SR` monogram tile is used only for the favicon /
apple-touch icon. The mark itself was not redrawn or recoloured.

## 5. Imagery note

The original site's photographs are hosted on a Squarespace CDN that this build environment
cannot reach, so the design uses **licence-clear, AI-assisted industry imagery** in
`assets/images/`. These are labelled as concept imagery in the "Selected work" section — they are
not presented as the business's own job photos. Replace them 1:1 with the owner's photography
before any production use (keep the same filenames):

| File | Intended replacement |
| --- | --- |
| `hero-shower.jpg` | Hero walk-in tile shower |
| `steam-shower.jpg` | Steam shower project |
| `craft-detail.jpg` | Installation / craft detail |
| `installer-at-work.jpg` | Owner or crew at work |
| `kitchen-tile.jpg` | Kitchen backsplash project |
| `bathroom-vanity.jpg` | Bathroom remodel project |
| `fireplace-tile.jpg` | Fireplace surround project |
| `heated-floor.jpg` | Radiant floor install |

## 6. Contact handling

There is **no contact form** and no fake success message. Every CTA resolves to the business's
real channels — `tel:+14028198029` and `mailto:SuperiorRenovationsNELLC@outlook.com` — because a
static GitHub Pages site has no backend.

## 7. Accessibility & SEO

Semantic HTML5 landmarks, a single `h1`, ordered heading levels, skip link, keyboard-operable
navigation and accordion, visible focus rings, `aria-expanded` / `aria-controls` state, alt text
on all images, and WCAG-conscious contrast. Includes title/description, Open Graph tags, canonical
URL and `HomeAndConstructionBusiness` JSON-LD — with `noindex` for the demo.

## 8. Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## 9. Deploy to GitHub Pages

1. Push this branch and merge it to `main`.
2. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*,
   Branch = `main`, Folder = `/ (root)`.
3. Save. The site publishes at
   `https://<user>.github.io/<repo>/` — all paths are relative, so it works from a sub-path.

`.nojekyll` is included so files are served verbatim.

## 10. Verification performed

Rendered and inspected in headless Chromium at 360, 390, 430, 768, 1024, 1280 and 1440 px:

- no horizontal overflow (`scrollWidth === clientWidth` at every width, including 360 px)
- no broken images, no console errors, no failed requests
- mobile drawer open/close, ESC, backdrop tap, body scroll-lock, resize-to-desktop reset
- in-page anchors scroll correctly and close the drawer
- FAQ accordion expands/collapses with correct ARIA state

---

© Superior Renovations LLC. Design concept build.
