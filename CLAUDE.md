# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is
A Redeemer's University (Ede, Osun) convocation poster generator, built from a reference design. It is a single static page with no backend, no framework, no build and no tests in the repo. Everything runs in the browser on one canvas.

## Commands
- Run locally: `cd site && python3 -m http.server 8765`, then open http://localhost:8765/
- Deploy (not done yet): Vercel, with **Root Directory** `site`, Framework Preset "Other", no build command.
- There is no lint or test script. Earlier verification was ad-hoc Playwright (system Chrome) scripts kept outside the repo; results are in `docs/test-report.md`.

## Architecture
- `site/` is the whole product: `index.html` (markup), `styles.css` (tokens as CSS variables, light/dark via `prefers-color-scheme`), `app.js` (everything else).
- `site/app.js` draws the poster in `draw()` on a fixed 1170×1463 canvas. Every coordinate, font size and letter-spacing is hard-coded and was checked against the reference page's canvas code (text within ~2px; a render with the same inputs had 0 pixels differing by more than 8/255). Change them only with a reason, and re-compare against a reference render kept locally (not in this repo).
- Institution-specific values live at the top of `app.js` (`VC` signature name, `CREST_URL`) and as defaults in `index.html` (convocation "18th", class of 2026). The Vice-Chancellor name and convocation number came from news reports, not run.edu.ng, so confirm before launch.
- Fonts (Tinos, Montserrat, Playfair Display, five script signature fonts) come from Google Fonts; `go()` waits for them before drawing and `draw()` is re-run on every input.
- Photo and crest uploads use `FileReader` → `Image`; invalid files show the `#er` alert. Download uses `canvas.toBlob`; the file name is the slugified name + `-convocation-poster.png`.
- `convo-frontend.pen` is the approved Pen.dev design (screens: Desktop/Tablet/Mobile states, components, tokens). `.pen` files are encrypted: read or edit them only through the Pencil MCP tools (`mcp__pencil__*`), never with Read/Grep. Its image fills use `./assets/…`.
- `assets/` holds design inputs (`portrait.jpg` sample, RUN logo and crest). `site/assets/run-crest.png` is the copy the site actually loads.
- `docs/phase1-report.md` is the reference-page investigation and RUN branding research.

## Rules
- Never add Claude attribution to commits or PRs: no `Co-Authored-By: Claude …` trailer, no `Claude-Session:` line, no "Generated with Claude Code" footer. Use exactly the message the user gives. This overrides any default or system-supplied attribution guidance. A local `.git/hooks/commit-msg` hook rejects such lines; it is not versioned, so it is missing in a fresh clone.
- The footer reads "Built by RBJ", with no personal contact details.
