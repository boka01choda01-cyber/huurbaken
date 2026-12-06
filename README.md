# Huurbaken — Marstark 24-Hour Build Challenge

A complete, bilingual (Dutch / English) website for **Huurbaken**, a fictional German
company that buys rented homes and buildings directly from their owners.

Primary goal of the site: property owners leave their details so Huurbaken can contact
them with an offer.

## Brand identity (created for this challenge)

- **Logo:** `assets/logo.svg` — a house whose roofline doubles as a beacon
  ("huur" = rent + "baken" = beacon). Favicon: `assets/favicon.svg`.
- **Colours**
  - Deep Teal (primary): `#0B3B3A`
  - Amber (accent): `#E9A13B`
  - Cream (background): `#FAF6EF`
  - Ink (text): `#14201F`
  - Sage (soft surfaces): `#DCE8E2`
- **Fonts** (Google Fonts)
  - Headings: **Fraunces** (600/700)
  - Body: **Inter** (400/600/700/800)

## What the site includes

- Hero with the core promise, trust points and a highlighted offer (test data)
- Stats strip (48h to first offer, 0% commission, free & no obligation)
- "How it works" in 3 steps
- "Why Huurbaken" — 6 reasons, built for rented property (no viewings, tenants stay, …)
- **Lead form** — the primary goal: name, phone, email, address, postcode & city,
  property type, rented units, monthly rental income, message, consent. Client-side
  validation with a success state. Demo only — no data is sent anywhere.
- Recently purchased examples (test data, 3 properties with photos)
- FAQ accordion (5 questions)
- Fully responsive (phone, tablet, desktop), sticky header, working **NL/EN language
  switch** — every string on the page is translated; the choice is remembered
  (`localStorage`).

## Tech

Plain HTML + CSS + vanilla JS, no build step, no framework. Photos are free stock
photos from Unsplash. No existing website was copied; all copy, people, prices and
addresses are invented test data for this fictional company.

## Run locally

```bash
cd huurbaken
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (live HTTPS link)

Any static host works — the site is only static files:

- **GitHub Pages:** push this folder to a repo, then Settings → Pages → Deploy from branch.
- **Netlify / Vercel:** drag-and-drop this folder (or connect the repo).
- **Replit:** import the repo as a static site.

## Submit to Marstark

Reply to Tamzid Molla's email (`tamzid@marstark.com`, "Marstark - Senior Web Developer
Position", received 6 Dec 2026, 04:00 Dhaka) **before 7 Dec 2026, 04:00 Dhaka** with:

1. Live HTTPS link
2. Git repository link
3. Logo files (`assets/logo.svg` + `assets/favicon.svg`), colour codes and font names
   (also listed above in this README)

## Files

```
huurbaken/
├── index.html          # the whole site
├── styles.css          # brand styles, responsive
├── script.js           # NL/EN dictionary, language switch, FAQ, demo form
├── assets/
│   ├── logo.svg        # Huurbaken logo (mark + wordmark)
│   └── favicon.svg     # favicon
└── README.md           # this file (brand + deploy + submit)
```
