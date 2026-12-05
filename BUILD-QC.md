# BUILD-QC — The Smile Studio Dental Clinic preview

- Built: 5 Dec 2026 (local only — no deploy, no repo, no contact)
- Project: `~/workspace/income-ladder/build-first/pakistan-dental/smile-studio-dental-nextjs/`
- Stack: Next.js 15 + React 19 + Tailwind 3, static export (`output: "export"`)
- `npm run build`: PASS (compiled, 4/4 static pages, export 2/2)
- `out/index.html`: **181,864 bytes**
- Design: editorial "studio" direction — warm paper `#faf7f2`, royal cobalt `#2a44d8`, Fraunces display serif + Inter. Motif: cobalt offset "studio frame" behind hero photo + cobalt square section marks. Distinct from all previous clinics (petrol/aqua/coral Shoaib, navy/ember Next Care, indigo/butter Dream Smile, slate/teal Advance Concepts, etc.).
- REDESIGN pitch: clinic has its own site smilestudiopk.com — the current site is NOT linked from this preview.

## Verified facts used (brief, 5 Dec 2026)
- Phone/WhatsApp +92 321 4461306 (own site + CheckADOC + InstaCare + Facebook + Instagram); landline 042 37199481
- Address: 276, Y-Block, Sector Y, DHA Phase 3, Lahore
- Hours: Mon–Sat 2:00–10:00 PM (site says 3:00–10:00 PM in one place — used 2:00; Sunday hours not published anywhere, site says "call or WhatsApp for today's timings")
- Rating: 4.7 stars from 29 Google reviews (site's self-reported 4.9 NOT used)
- Dentists: Dr. Ayesha Irfan (BDS, 17 yrs); Dr. Sahibzada Shoaib Masood (RDS, MDS, 16 yrs)
- Services: dental implants, Invisalign/orthodontics, cosmetic dentistry, emergency dentistry, scaling/cleaning, crowns, veneers

## Playwright QC — 19/21 pass (1440px + 390px)
- 0px horizontal overflow both widths; single h1; hero animation runs; all reveals fire on full slow scroll; mobile menu opens; banner dismisses; FAQ opens; booking form validates (empty → inline errors) and shows success state ("Preview form — no request is sent yet"); form composes `wa.me/923214461306` (verified in test run); 24 wa.me links, 8 tel: links, 2 landline tel: links in built HTML.
- 2 "failures" are the known sandbox-proxy block (`ERR_TUNNEL_CONNECTION_FAILED`) on Unsplash/Google Fonts in headless Chromium — proven non-defects: all 5 Unsplash image URLs curl-verified HTTP 200 (202–589 KB each).
- Screenshot review: desktop hero, mobile hero + open menu, full desktop page, and the new-patient steps section all visually checked. One finding from the full-page screenshot (steps 1–2 + heading blank) was re-checked with a real slow scroll: all 3 steps render at opacity 1 — it was a Playwright full-page stitching artifact, not a defect.
- Guidelines audit (fresh fetch of vercel-labs/web-interface-guidelines, 5 Dec 2026): pass. One fix applied — `theme-color` meta changed to `#faf7f2` to match the page background; rebuilt after. Known deliberate deviation: headings are sentence case (editorial voice), not Title Case.

## What could NOT be verified
- No individual patient review text was supplied or verified — the site shows the Google rating summary only (4.7 from 29 reviews) and quotes no patient by name.
- Facebook/Instagram profile URLs were not supplied — no social links shown (phone/WhatsApp only).
- Sunday hours are not published anywhere — the site does not claim Sunday is closed.
- No email published for this clinic — none shown.
- 0 Rs/PKR anywhere in the built HTML (grep count 0). The "4.9" matches in the built HTML are SVG path coordinates in the tooth mark, not the rating claim.
