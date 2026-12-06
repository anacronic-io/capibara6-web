# Partner logos — BSC AI Factory & EuroHPC Joint Undertaking

Collected 2026-12-06 for the capibara6.com footer (dark background `#09090b`).
All logo files are byte-for-byte copies of the official downloads (not modified, only renamed).

## ⚠️ BSC AI Factory — NOT collected

Every request to `aifactory.bsc.es` failed from this environment:

| URL | Result |
|---|---|
| https://aifactory.bsc.es/?p=239 (Acceleration Program) | proxy `502` (CONNECT tunnel failed); web fetch: `getaddrinfo ENOTFOUND aifactory.bsc.es` |
| https://aifactory.bsc.es/?p=407 (Branding / logo pack) | same |
| https://aifactory.bsc.es/ (home / footer acknowledgement) | same (retried 5 times with backoff, also over http) |

`www.bsc.es` is not in this environment's allowlist (proxy `403`), so no alternate source was tried.

Consequently the following are **still missing** and must be filled in by hand from the pages above:

- [ ] `bsc-ai-factory.svg|png` (default colour version)
- [ ] `bsc-ai-factory-negative.svg|png` (white/negative, for dark background)
- [ ] Exact official name of the factory/programme as written by BSC
- [ ] Verbatim acknowledgement/funding text (incl. grant agreement number) — **do not paraphrase or guess it**
- [ ] What Acceleration Programme participants should/must state or display
- [ ] BSC logo rules (clear space, minimum size, dark-background version, co-branding)
- [ ] Canonical programme URL (currently only known as `https://aifactory.bsc.es/?p=239`; check `<link rel="canonical">` / permalink)

## EuroHPC Joint Undertaking — collected

Official name: **EuroHPC Joint Undertaking** (short form used by the JU: **EuroHPC JU**).
Website: https://eurohpc-ju.europa.eu/

### Files

Source page: https://www.eurohpc-ju.europa.eu/media-events/media/visuals_en
Pack: "EuroHPC JU logos full pack" — https://www.eurohpc-ju.europa.eu/document/download/4ee11009-9e02-4493-b9df-453ce7ac9c27_en?filename=EuroHPC%20JU%20logos.zip (237 KB ZIP)

| File in this repo | Original file in the ZIP | Use |
|---|---|---|
| `eurohpc-ju.svg` | `EuroHPC JU logos/SVG/EuroHPC JU logo SVG.svg` | Default full-colour horizontal logo (positive) |
| `eurohpc-ju-negative.svg` | `EuroHPC JU logos/SVG/EuroHPC JU logo monochrome NEGATIVE SVG-01.svg` | White monochrome horizontal logo → **use this on `#09090b`** |
| `eurohpc-ju-squared-negative.svg` | `EuroHPC JU logos/SVG/EuroHPC JU logo squared NEGATIVE SVG.svg` | White squared variant (icons/stickers only, see below) |

Note: the pack has no full-colour *negative* horizontal logo; the official dark-background version is the white monochrome one.
Other files in the pack (not copied): MONOCHROME positive (SVG/PNG), squared/squared-small colour and negative, 300 dpi PNGs of each.

SHA-256:
```
29d2128cdc8823e7c54620f34b18c4e42117161ad4cb5e628d28a6af56b0ba78  eurohpc-ju.svg
dcb25082bf905aee855f0791a33f51fbd956af6fb067af3325dac6cf3a4ddf43  eurohpc-ju-negative.svg
82f0d97af3666ba972fabdcef15ea0cf98150ad32da1bed3aa7452c3c0c0d58c  eurohpc-ju-squared-negative.svg
```

### Logo rules (from the user manual / graphic charter)

Manual: "EuroHPC Joint Undertaking logo - user manual FINAL v3" (12 pages)
- https://eurohpc-ju.europa.eu/system/files/2024-01/EuroHPC%20Joint%20Undertaking%20logo%20-%20user%20manual%20FINAL%20v3.pdf (returned `429` from here)
- downloaded instead from https://www.eurohpc-ju.europa.eu/document/download/7ec061ec-6a06-4106-ac0c-9c2b32dca3aa_en?filename=EuroHPC%20Joint%20Undertaking%20logo%20-%20user%20manual%20FINAL%20v3.pdf

Quoted verbatim:

- **Clear space:** "A tenth (1/10) of the width and a twentyfifth (1/25) of the height are to be kept clear wherever the logo is applied." "* No writing or drawing is allowed in the clear space"
- **Squared version:** "We accept also a squared version of the logo to be used in specific circumstances, like stickers, icons, etc. […] keeping a minimum of a twentisecond (1/22) clear around the logo."
- **Colour on backgrounds:** "The EuroHPC Joint Undertaking logo can be applied on every colour, as long as it is still distinguishable."
- **Negative (dark backgrounds):** "Whenever the EuroHPC Joint Undertaking logo doesn't stand out from the background, the negative version is to be used. It can also be chosen for aesthetical reasons to avoid a negative contrast." / "A change of colour is allowed for a one colour printing process."
- **DON'Ts:** "The EuroHPC Joint Undertaking logo has to be regarded as an unchangeable symbol. It is not allowed to add any text, logos, symbols or other elements in the clear area." Do not add any text within the logo; do not change the shape; "The logo including the clear area must not be violated"; do not alter the visual element; do not apply any visual effects; do not use the logo as a transparent layer; do not alter the solid background of the logo; do not create an outline version; do not distort the logo; **do not combine the logo with another**; do not use the visual element outside the logo; do not alter the colour of the logo.
- **Minimum size:** the manual does not specify one.

Footer implications:
- Use `eurohpc-ju-negative.svg` on `#09090b`.
- Placing it *next to* other logos is fine, but keep the clear space (≥ 1/10 of the logo width horizontally, ≥ 1/25 of its height vertically) free of any other logo/text, and never merge/lock it up with another logo.
- No opacity/filters (no "transparent layer", no greyscale filter tricks), no recolouring beyond the official white version, keep aspect ratio.

### "Co-funded by the European Union"

The same visuals page links the EU emblem resources (not downloaded — not requested as a file):
- "Co-funded by the EU logo" preview: https://www.eurohpc-ju.europa.eu/sites/default/files/styles/embed_large/public/2024-01/EN_Co-fundedbytheEU_RGB_POS.png
- Official EU flag: https://european-union.europa.eu/principles-countries-history/symbols/european-flag_en
- The official EU-funded logos are listed under "More visual resources" on the visuals page.

Whether capibara6 must display "Co-funded by the European Union" depends on the BSC AI Factory acknowledgement rules, which could not be read (see above).
