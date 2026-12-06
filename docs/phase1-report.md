# Phase 1 Report: Reference Page Investigation and RUN Branding

Date: 2026-12-06. Tools: headless Google Chrome 157 and Playwright (Chrome DevTools MCP and Pencil MCP failed to connect). Screenshots are in `docs/assets/`.

## 1. Architecture (TESTED, from full source)
- The reference page is ONE page, one route (`/`): "Convocation Poster Generator". It is a single static HTML file (195 KB) with inline CSS and one inline script. There is no framework, no router and no build.
- **No backend.** Only network requests: Google Fonts (CSS plus woff2). No API calls, no cookies, no storage. Everything runs in the browser.
- The reference crest is an embedded base64 PNG (about 185 KB, in the script's `d0.src`).
- Its footer credits the individual developer with personal contact details. This is NOT to be copied.

## 2. Layout and measured dimensions (1440px viewport, measured)
- `.w` container: max-width 980px, padding 16px, centred (x=230, width=980).
- `h1` "Convocation poster generator": 20px / 700, system-ui.
- Two-column flex (`.g`, gap 16px, wrap). `.pv` preview: flex 1 1 300px, max-width 460px (460x575 rendered). `.ct` controls card: flex 1 1 300px (472x529).
- Below about 780px the two columns stack, preview first (checked at 820 and 390).
- Card: `#fff`, 1px `#d9d7cf` border, radius 12px, padding 14px, grid gap 10px.
- Inputs: bg `#f6f5f1`, radius 8px, padding 9x10px, 13px labels (`#6b6a64`).
- Button "Download PNG": bg `#1d3a6e`, white, 15px / 600, radius 10px, padding 12px, full width.
- Dark theme via `prefers-color-scheme` (accent `#8fb0ee`, bg `#161616`). Page bg `#f6f5f1`.
- Footer: 13px, centred, 1px top border.

## 3. Poster canvas spec (read from source, 1170x1463)
| Element | Spec |
|---|---|
| Background | `#575757` plus six radial grey gradients |
| Photo | cover-fit x zoom (100-300%), offset +/-50% of W/H |
| No-photo hint | "Add your photo", Montserrat 700 34px, white 35% |
| Caption band | y 1062-1422, 360 high: backdrop blur 16px plus `rgba(196,200,205,.62)` |
| Crest | at (52,60), max 84x78 |
| Uni name | Montserrat 700 17px white, letter-spacing 0.6, 2 lines at x=147 (y 95 and 113) |
| Convocation no. | Number 58px and suffix 32px Playfair Display 500, centred x=1043. "CONVOCATION / CEREMONY" Montserrat 700 19px, ls 1.2 |
| Name | Tinos 700 47px upper-case, ls 1.5, auto-shrinks to 1030px max width, y=1138 |
| Course | Tinos 400 27px upper-case, y=1178 |
| Divider | line 400-770 at y=1196 with diamond ends |
| Class | "CLASS OF yyyy" Tinos 400 31px, y=1238 |
| Signature | VC name in chosen script font (max 92px, width 545), y=1292 |
| Caption | "VICE-CHANCELLOR" Tinos 700 13px, y=1331 |

Signature fonts: Mrs Saint Delafield (default), Mr De Haviland, Herr Von Muellerhoff, Monsieur La Doulaise, Sacramento. Other fonts: Tinos, Montserrat, Playfair Display.

## 4. Interactions (tested with Playwright unless noted)
| Control | Behaviour |
|---|---|
| Photo / crest upload | `accept="image/*"`, read via FileReader into an Image. A valid PNG renders and hides the error. TESTED. |
| Invalid file (bad bytes or `.txt`) | Shows red `role=alert`: "This image format isn't supported by your browser. Please upload a JPG or PNG." TESTED. No size limit, no progress bar, no drag-and-drop zone (only a native file input). |
| Text inputs | Live re-render on `input`. Name, course, class of, convocation number (parsed as digits + suffix, e.g. "51st"). TESTED. |
| Sliders | zoom 100-300, x/y +/-50. Live. |
| Canvas drag / pinch / wheel | Pointer events pan, two-pointer pinch zooms, wheel zooms x1.05. Only active once a photo exists. READ FROM SOURCE, NOT TESTED. |
| Signature select | Re-render with new font. Select works; the font change was not confirmed visually in my screenshot. |
| Download PNG | `canvas.toBlob`, file `<slugified-name>-convocation-poster.png`. TESTED (download event fired, filename `test-student-name-convocation-poster.png`). |
| Loading / success / hover / focus states | No spinner, no success message, no custom hover or focus styling (browser defaults). |

## 5. Responsive behaviour
Screenshots at 1440, 820 and 390 are kept locally and are not in this repo. Layout is fluid via flex-wrap, with no explicit media-query breakpoints except the dark theme.

## 6. Redeemer's University (run.edu.ng, TESTED in Chrome)
- Name: "Redeemer's University" (Ede, Osun State). Tagline "...running with the vision". Title: "Redeemer's University – Running with the Vision".
- Logo (official, from site): `docs/assets/run/runlogo-full.png` (760x210, horizontal lockup with crest) and `runlogo-230.png`. A crest-only crop is still needed.
- Observed colours (computed styles; NOT an official brand guide): link blue `rgb(1,112,185)` (#0170B9), `rgb(0,79,159)` (#004F9F), `rgb(0,107,182)`, dark navy `rgb(30,28,80)` (#1E1C50), body text `#3A3A3A`. Hero is deep blue.
- Fonts on site: Public Sans, Poppins, Roboto-like.
- Convocation info (from the official page and news): the 16th convocation was in 2024 ("More Than Conquerors" set), the VC then was Prof. Shadrach Akindele. The site hosts convocation brochure and programme downloads.
- Not on the official site: a brand guide. None found.

## 7. Open items (need your confirmation, nothing invented)
1. Current Vice-Chancellor's name for the fixed signature. Secondary news sources (not run.edu.ng) name Prof. Shadrach Olufemi Akindele as VC at the 17th (Oct 2025) and 18th (reported 10 Oct 2026) convocations. Confirm.
2. Convocation number and year to use as default (18th / Class of 2026?). Confirm.
3. Brand colour pick (navy #1E1C50 vs blue #004F9F as accent). Confirm.
4. Footer credit text: replace the reference developer's credit with yours or none?
5. Fonts: keep the reference page's set (Tinos, Montserrat, Playfair, scripts), or Poppins/Public Sans from RUN?
6. run.edu.ng sends an incomplete TLS chain: Chrome loads it but Node/curl reject it. The site was also slow (one 30 s timeout). I did not disable certificate checks.

## 8. Tool status
- Chrome DevTools MCP: timed out (replaced by Playwright, which gave DOM, computed styles, uploads and downloads, and network).
- Pencil MCP: failed (stale AppImage path). The app is now running from a new mount but the MCP tools did not appear in this session, so Pen.dev design is NOT started. `convo-frontend.pen` is still the empty "Page 1".

## 9. Poster pixel comparison (Pen.dev artboard vs reference canvas)
Method: a copy of the reference page with only the university name and Vice-Chancellor text swapped, RUN crest uploaded, "18th" / "2026" entered, rendered in Chrome via Playwright and read from `canvas.toDataURL`. Compared with a 1x PNG export of `Poster Artboard 1170x1463`. Images: the reference render (kept locally, not in this repo) and `docs/assets/pen-poster-artboard.png`.
- Text bounding boxes now match within about 2px (uni name, convocation block, name, course, class line, signature, VC label).
- Signature font size is 55.8px (the reference fits it to a 545px width), not 70px.
- 1.38% of pixels differ by more than 40/255. The differences are mostly the blurred caption band edges (Pen's background blur vs canvas blur) and the grey background texture. The photo layer was not part of this comparison.
- Mobile decision: upload fields stack vertically below 700px, so "No file chosen" is never clipped (the reference truncates it).
