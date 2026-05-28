# CorePulse Next App

A component-based Next.js landing page for CorePulse Studio.

## Tech

- Next.js (App Router)
- React
- Plain CSS with reusable UI primitives

## Project Structure

```text
app/
  layout.js
  page.js
  globals.css
components/
  ui/
    button.jsx
    container.jsx
    logo-mark.jsx
    section-header.jsx
    surface-card.jsx
  sections/
    background-decor.jsx
    site-navbar.jsx
    hero-section.jsx
    services-section.jsx
    process-section.jsx
    work-section.jsx
    pricing-section.jsx
    faq-section.jsx
    cta-section.jsx
    site-footer.jsx
data/
  site-content.js
lib/
  cn.js
legacy/
  corepulse-body.html
  corepulse-script.js
```

## How It Is Organized

- `components/ui` acts as a lightweight internal component library.
- `components/sections` contains page-level sections composed from UI primitives.
- `data/site-content.js` centralizes copy and list data so content and markup stay separate.
- `app/page.js` composes the full page using section components.
- `legacy` keeps the previous static HTML/script implementation for reference only.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
