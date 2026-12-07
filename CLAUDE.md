# Wax Melter

Single-page calculator: grams of water a container holds → grams of wax, and wax + fragrance.

- Start: `nohup python3 -m http.server 8775 > server.log 2>&1 &` (from this folder)
- Port: 8775
- Main URL: http://localhost:8775/
- Shared math + settings in `calc.js`. `?water=200` prefills the water field.
- Design variants under review (2026-12-06): `jar.html`, `recipe.html`, `flame.html`. `original.html` is a copy of the first plain version (`index.html`).

## Settled
- Results display (2026-12-06): the two side-by-side cards from `jar.html` ("Wax only" with a big number, "Scented" with colour dots for wax and fragrance). Keep this whatever the rest of the page becomes.

## Names
- App: Wax Melter
- "Wax density" (g/ml, default 0.9): wax grams = water grams × density. Field id is still `ratio` in code.
- "Fragrance load": fragrance as % of wax weight; total weight stays the same, wax is reduced to make room
