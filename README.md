# RUN Convocation Poster Generator

A single-page tool for making a Redeemer's University convocation poster. Add a photo, type a name, course and class year, adjust the framing, pick a Vice-Chancellor signature style, and download the result as a 1170 × 1463 PNG.

Everything runs in the browser. There is no backend, no account and no upload: photos never leave your device.

## Run it
```
cd site
python3 -m http.server 8765
```
Open http://localhost:8765/. To deploy, point any static host (for example Vercel) at the `site` folder. There is no build step.

## What's in the repo
- `site/` is the website: HTML, CSS and one JavaScript file.
- `convo-frontend.pen` is the Pen.dev design the site was built from.
- `docs/` has the research notes and test results.
- `assets/` has design inputs, including the sample portrait.

## Notes
- The Vice-Chancellor name and convocation number come from news reports and need confirming against official university sources.
- The Redeemer's University name, crest and logo belong to the university and are not covered by the license.

## License
Code is released under the [MIT License](LICENSE).
