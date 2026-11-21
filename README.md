# Roof Chiefs TX — Full-Stack Interactive Website Rebrand Prototype

An independently owned, full-stack Next.js (App Router + TypeScript + Tailwind CSS) rebrand prototype for **Roof Chiefs TX Inc.** (`https://www.roofchieftx.com/`), preserving the original Roof Chiefs logo while upgrading the entire customer journey, local Texas SEO, and interactive conversion stack.

## Key Features Implemented

- **Preserved Brand DNA & Exact Logo:** Crisp high-contrast Deep Navy (`#0A1F3C`) and Signal Orange (`#EA580C`) palette built around the authentic Roof Chiefs logo.
- **Interactive Texas Address Lookup (`/api/address-lookup`):** Live street autocomplete that calculates nearest Texas branch (**San Antonio HQ**, **Austin**, **Houston**, or **Cuero / Golden Crescent**), attaches local phone routing, and surfaces storm/hail zone notes.
- **Chief AI Advisor (`/api/roof-advisor`):** Unobtrusive slide-over AI chat drawer powered by `@google/genai` (`gemini-3.8-flash`) when `GEMINI_API_KEY` is configured—with an always-on Texas roofing & storm claim advisory fallback for zero-config demos.
- **Interactive Before/After Storm Slider:** Pixel-aligned drag/touch/keyboard comparison showing hail damage restoration to Class 4 architectural shingles & seamless bronze gutters.
- **Monthly Financing Calculator & `/financing` Page:** Live payment estimator covering 12-month same-as-cash promos through 144-month fixed terms, ready to link directly to a lender portal (e.g., Hearth, GoodLeap, or Enhancify).
- **Rich Google Integrations:** Interactive 4-city **Google Maps** branch hub, live Central Time open-status pill, 4.9★ **Google Reviews** showcase, and 1-click **Add Inspection to Google Calendar** links on every booking.
- **Dedicated Local SEO & Service Architecture:**
  - `/services/roofing`, `/services/solar`, `/services/siding`, `/services/gutters`
  - `/locations/san-antonio`, `/locations/austin`, `/locations/houston`, `/locations/cuero`
  - Corrected `RoofingContractor` + `FAQPage` JSON-LD schema, `sitemap.xml`, and `robots.txt` (fixing the old Hardy Oak Blvd address, personal Gmail, and Cuero 713 phone bug).
- **Lead Command Center (`/admin`):** Live demo CRM inbox with branch/stage filtering, interactive status pipeline updates (`PATCH /api/leads`), CSV export, and `CRM_WEBHOOK_URL` readiness.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploy to GitHub + Vercel (Recommended for Client Pitches)

1. Re-authenticate GitHub CLI if needed (`gh auth login`), then create a repository and push:
   ```bash
   git remote add origin https://github.com/<your-username>/roof-chiefs-prototype.git
   git push -u origin main
   ```
2. Sign in to [vercel.com](https://vercel.com), click **Add New → Project**, and import `roof-chiefs-prototype`.
3. Click **Deploy** (zero environment variables required for the full interactive demo; optionally add `GEMINI_API_KEY` in Vercel Project Settings later).
