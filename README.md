# Portofolio — Elga Alfareza, S.Kom.

Personal portfolio web application built with **Next.js 14 (App Router)**, **React 18**, and **Tailwind CSS**, featuring a creative scrapbook aesthetic, interactive project PRD/architecture modals, native accessible `<dialog>` overlays, ATS resume route (`/cv`), and an authenticated gallery management dashboard (`/admin`).

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI & Styling:** React 18, Tailwind CSS v3.4, Google Fonts & Font Awesome 6
- **Media Storage:** Cloudinary / Local Uploads (`/api/photos`, `/admin/*`)
- **Authentication:** `iron-session` (HttpOnly encrypted cookies + Edge Middleware)
- **Contact Delivery:** `/api/contact` (FormSubmit relay to Gmail & document access requests)

## Project Structure

```text
src/
├── app/
│   ├── layout.jsx          → Metadata, OpenGraph, JSON-LD, fonts
│   ├── page.jsx            → Home entry rendering ElgaMasterPortfolio
│   ├── cv/page.jsx         → Printable online ATS Resume
│   ├── not-found.jsx       → Custom 404 page
│   ├── robots.js           → Robots configuration
│   ├── sitemap.js          → XML sitemap generator
│   ├── admin/              → Protected gallery upload & management UI
│   └── api/                → Photos, contact form, and admin auth endpoints
├── components/
│   └── MasterScrapbook/
│       ├── ElgaMasterPortfolio.jsx
│       ├── PortfolioHeader.jsx
│       ├── PortfolioModals.jsx
│       └── ContactFormSection.jsx
├── data/
│   └── portfolioData.js    → Projects, research, books, gallery, certificates, bilingual UI copy
├── lib/
│   ├── cloudinary.js
│   └── session.js
├── utils/
│   ├── deferredFormValidation.js → Shared :user-invalid + WeakMap validation helper
│   └── topLayer.js               → Native <dialog> top-layer exit animation helper
├── index.css               → Global tokens, scrollspy, drawer, dialog, and scrapbook styles
└── middleware.js           → Edge auth guard for /admin/* and /api/admin/*
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
