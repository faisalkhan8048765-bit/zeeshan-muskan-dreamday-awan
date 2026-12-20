# DreamDay — Zeeshan Awan & Muskan Awan Wedding Website

A responsive, editorial wedding website celebrating **Zeeshan Awan & Muskan Awan**, inspired by the classic DreamDay design aesthetic.

## Features

- **Responsive Multi-Page Experience**: `index.html`, `about.html`, `services.html`, `service-details.html`, `packages.html`, `contact.html`, `privacy-policy.html`, and `terms-conditions.html`.
- **Complete Sections**: Header & mobile drawer, Hero banner, About story with floral dividers & framed photography, 6 arched Wedding Services cards with hover/touch details, Latest Weddings & Lightbox Gallery, Silver/Gold/Platinum Wedding Packages, Testimonials carousel, Islamabad Wedding Venue & Google Location Map, Newsletter subscription with client-side validation, Call-to-Action footer, and legal pages.
- **Interactive Controls**:
  - **Wedding Music Button** (soft acoustic piano synthesis via Web Audio API, works offline with play/pause animation).
  - **Gallery Lightbox** with keyboard (`Escape`, `ArrowLeft`, `ArrowRight`) and button navigation.
  - **Light / Dark Theme Toggle** and **LTR / RTL Direction Toggle** persisted in `localStorage`.
  - **Honest Form Validation** for newsletter and consultation forms without misleading fake submission messages.

## Project Structure

```text
├── index.html
├── about.html
├── services.html
├── service-details.html
├── packages.html
├── contact.html
├── privacy-policy.html
├── terms-conditions.html
├── .gitignore
├── .nojekyll
├── README.md
├── css/
│   └── style.css
├── images/
│   └── (optimized wedding photography & custom SVG botanical illustrations)
└── js/
    └── main.js
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub and upload **all files and folders** (`index.html`, `*.html`, `.nojekyll`, `css/`, `images/`, `js/`).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` (or `master`) and `/ (root)`, then click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repository-name>/`.
