# Teeth & Gums Dental Clinic — BUILD QC

**Built:** 5 Dec 2026, ~16:38 PKT. **Project:** `teeth-and-gums-dental-nextjs/`
**Design:** deep pine green `#0e2b23` + champagne gold, Fraunces serif display
headlines, gold-rule motif (hairline + centre diamond). Distinct from the
previous clinics (Shoaib petrol/coral, Next Care navy, Advance terracotta).
**Type:** REDESIGN pitch — the clinic has a strong site (teethandgums.co);
this preview is not linked from it.

## Build
- `npm run build` — clean, static export. `out/index.html` **197,205 bytes**.
- `out/index.html` checks: **24** wa.me/923217088881 links, 0 links to the
  old Shoaib number, 0 "Shoaib", 0 Rs/PKR/₨, 0 rating text ("4.8" absent,
  "reviews" absent — the "5.0" matches in the file are SVG path data, not
  ratings). Single h1. Disclaimer banner present.

## Playwright QC — 22/22 passed
Script: `qc/teeth-and-gums-qc.py` (venv-playwright), results
`qc/teeth-and-gums-qc.json`. Desktop 1440px + mobile 390px: no horizontal
overflow either width; single h1; disclaimer visible + dismisses; hero
heading; stats band (4 dentists / 9 treatments / 12+ years / 6 days);
13 wa.me links in-page (24 in built HTML); tel link; no rating text;
no Rs/PKR; no reviews section; all 47 reveals fire; FAQ opens; mobile
menu opens; form validation errors + thanks state + "Preview form — no
request is sent yet"; no console errors.

- Reveal note: the first run showed 45/47 — a test artifact, not a site
  defect. `scroll-behavior: smooth` made programmatic scrollTo calls lag
  behind their targets, so bottom sections were never displayed. Fixed in
  the QC script (scrollBehavior auto + stepwise scroll); individual
  scrollIntoView had already proven all 47 fire. Re-run: **47/47**.
- Images: Unsplash images show as broken in the sandbox (proxy blocks
  images.unsplash.com) — known non-defect. All 5 Unsplash URLs used here
  curl-verified HTTP 200, as is the Google Fonts CSS. The operatory image
  (photo-1601288496920) never completes in the sandbox; it loads live.
- Mobile full-page screenshot has blank gaps below the fold — same
  screenshot artifact as sibling builds (reveals only fire on scroll;
  full_page capture does not scroll). In-viewport mobile hero + form
  screenshots render correctly.

## Verified facts (own site teethandgums.co + LinkedIn company page)
- Phone/WhatsApp **0321 7088881** (own site all pages + LinkedIn).
- Address: Fairway Commercial, CP-109, Defence Raya Golf Resort, Sector M,
  DHA Phase 6, Lahore.
- Hours: Mon–Thu & Sat 12:00–7:00 PM, Fri 3:00–7:00 PM, Sun closed.
- Lead: Dr. Saqib Zia Ahmed Toor — BDS, American Board-certified, ADA
  member, 12+ years. Team: Dr. Yahya Zia, Dr. Mehak Babar,
  Dr. Muhammad Muaaz Tahir (no degrees published — name + role only).
- 9 treatments: cosmetic dentistry, smile makeovers, veneers, implants,
  orthodontics, periodontics, pediatric dentistry, endodontics, facial
  aesthetics.

## Deliberately NOT shown
- **No rating / review count / reviews section anywhere.** The clinic's
  "4.8, 60+" is self-reported on its own blog, not independently confirmed.
- **No email.** info@teethandgums.co is published on their site but this
  preview is WhatsApp-first only; no mailto anywhere.
- **No link to their current site** (teethandgums.co) — redesign pitch,
  same as the Shoaib pattern.
- **No LinkedIn link** — the company page was a verification source but no
  URL was supplied; nothing unverified is linked.
- No prices anywhere (0 Rs/PKR in built HTML).

## Not verified / open
- Whether the clinic's LinkedIn company page URL is public-linkable
  (not supplied in the brief).
- The other three dentists' degrees/special areas are unpublished — the
  clinic can correct or add them.
