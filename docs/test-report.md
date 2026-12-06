# Test report: site/ (Redeemer's University Convocation Poster Generator)

Date: 2026-12-06. Served with `python3 -m http.server` and driven by Playwright (system Chrome 157). 38 automated checks, 0 failures on the final run. Screenshots: `docs/assets/site-*.png`.

## Tested and passing
- Page loads with no console errors; the only external requests are Google Fonts; no API calls, as expected.
- Canvas is 1170×1463. Desktop layout: 460px preview, 980px wrapper. Tablet (820): side by side. Mobile (390): stacked, upload fields stacked, no horizontal overflow.
- Uploads: portrait JPG renders; replacement crest renders; a corrupt PNG and a `.txt` show the error; a later valid upload clears it.
- Fields: name, course, year, convocation number ("51st", "3rd", non-numeric) all re-render; empty fields and a very long name cause no errors.
- Sliders (zoom, left/right, up/down) change the canvas. All 5 signature fonts give 5 distinct renders once loaded (the first run of this check failed because the fifth font was still loading; I added background preloading).
- Wheel zoom and mouse drag pan work with a photo and do nothing without one.
- Download: file name `adeleye-temitope-ruth-convocation-poster.png`; the file is a 1170×1463 PNG; the success message appears and clears on the next edit; the button returns to "Download PNG".
- Keyboard: tab order is photo, crest, name, course, year, convocation, three sliders, signature, download; Enter on the button downloads.
- Dark theme applies via `prefers-color-scheme`.
- Poster canvas pixel diff against the reference render (same inputs, Redeemer's text): 0 pixels differ by more than 8/255.

## Not tested
- Touch pinch-zoom (the code path is copied from the reference page; no touch device or emulation was used).
- The visible "Preparing PNG…" spinner state: `toBlob` finishes too quickly to observe in automation.
- Lighthouse and screen-reader checks; colour contrast was only inspected by eye.
- Safari and Firefox. Real Android/iOS devices.
- Direct comparison of the built page against the Pen frames beyond visual review of screenshots.
- Chrome DevTools MCP (reconnected after the failure earlier) was not used; Playwright covered the same checks.
