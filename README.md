# Gushman — Mangalam HDPE Pipes & Coils

Product landing page for Mangalam HDPE Pipes & Coils. Built as a fully static site — no framework, no build step, no dependencies.

---

## Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Features](#features)
- [Deployment](#deployment)

---

## Overview

A single-page product site for an HDPE pipe manufacturer. The page covers product specifications, applications, manufacturing process, testimonials, resources, and lead capture modals.

The codebase is intentionally kept simple — vanilla HTML, CSS, and JavaScript with no bundler or external libraries. CSS is split into logical partials loaded via native `@import`. JavaScript uses native ES modules loaded with `type="module"`.

---

## Project Structure

```
/
├── index.html
├── css/
│   ├── main.css          # entry point — imports all partials
│   ├── base.css          # design tokens, reset, buttons, typography
│   ├── layout.css        # nav, sticky bar, footer
│   ├── modal.css         # contact and catalogue modals
│   ├── hero.css          # hero section and marquee
│   ├── carousel.css      # applications carousel and zoom preview
│   ├── sections.css      # specs, features, faq, process, testimonials, portfolio, resources, cta
│   └── responsive.css    # all media queries
└── js/
    ├── main.js           # entry point — imports modules, wires up DOMContentLoaded
    └── modules/
        ├── sticky.js         # sticky bar and nav shadow on scroll
        ├── faq.js            # accordion open/close
        ├── hero-gallery.js   # thumbnail image switcher with fade
        ├── carousel.js       # drag and button navigation
        ├── zoom.js           # hover zoom preview on carousel cards
        ├── process-tabs.js   # manufacturing process tab switcher
        ├── hamburger.js      # mobile menu toggle
        └── modal.js          # contact and catalogue modal logic
```

---

## Tech Stack

- HTML5
- CSS3 — custom properties, grid, flexbox, native `@import`
- JavaScript ES2022 — native modules, `IntersectionObserver`, `DOMContentLoaded`
- Google Fonts — Manrope, Playfair Display
- Vercel — static hosting

No npm. No bundler. No framework.

---

## Getting Started

Because the JavaScript uses `type="module"`, the site must be served over HTTP. Opening `index.html` directly via `file://` will block module loading.

**Python (quickest):**

```bash
cd "path/to/Gushwork"
python -m http.server 3000
```

Then open `http://localhost:3000`.

**Node:**

```bash
cd "path/to/Gushwork"
npx serve .
```

**VS Code:**

Install the Live Server extension, right-click `index.html`, and select "Open with Live Server".

---

## Features

| Feature | File |
|---|---|
| Sticky bar appears when hero scrolls out of view | `js/modules/sticky.js` |
| Hero image gallery with thumbnail navigation | `js/modules/hero-gallery.js` |
| Draggable applications carousel (mouse and touch) | `js/modules/carousel.js` |
| Zoom-on-hover preview for carousel cards | `js/modules/zoom.js` |
| Manufacturing process tab switcher with fade animation | `js/modules/process-tabs.js` |
| FAQ accordion (one open at a time) | `js/modules/faq.js` |
| Contact and catalogue modals (Escape key + overlay click to close) | `js/modules/modal.js` |
| Mobile hamburger menu | `js/modules/hamburger.js` |
| Responsive across 360px, 480px, 768px, 1024px breakpoints | `css/responsive.css` |

---

## Deployment

The site is deployed on Vercel. Since there is no build step, Vercel serves the files as-is.

To deploy your own instance:

1. Push the repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Leave all build settings blank — framework preset should be "Other"
4. Click Deploy

Any push to `main` will trigger an automatic redeploy.

---

## License

Private. All rights reserved. Not open for redistribution or reuse without permission.
