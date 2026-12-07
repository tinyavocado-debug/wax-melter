# Wax Melter

Single-page calculator: grams of water a container holds → grams of wax, and wax + fragrance.

- Start: `nohup python3 -m http.server 8775 > server.log 2>&1 &` (from this folder)
- Port: 8775
- Main URL: http://localhost:8775/
- Shared math + settings in `calc.js`. `?water=200` prefills the water field.
- Live: https://tinyavocado-debug.github.io/wax-melter/ (GitHub Pages from `main`, repo tinyavocado-debug/wax-melter). Pushing to `main` updates the live site.
- **Never push or merge to `main` until Ingrid says so.** Work on a local branch and preview at the local URL (or the LAN URL on her phone).
- Earlier design explorations (plain, jar, recipe, flame) are in the first commit.

## Settled
- Jar count (2026-12-07): own row under the water field, "How many jars?" with − / + stepper buttons (tried drag, wheel, slider).
- Design (2026-12-06): Jar page with Bracket labels (fragrance + wax callouts on the right, "wax only" bracket on the left).
- Results display (2026-12-06): the two side-by-side cards under the jar ("Wax only" with a big number, "Scented" with colour dots for wax and fragrance). Keep this whatever the rest of the page becomes.

## Names
- App: Wax Melter
- "Wax density" (g/ml, default 0.9): wax grams = water grams × density. Field id is still `ratio` in code.
- "Fragrance load": fragrance as % of wax weight; total weight stays the same, wax is reduced to make room
