# Jelani Beaugris | On rotation

This is the React and Vite source for [jelanib0.github.io](https://jelanib0.github.io/). Install Node 22.12 or newer, run `npm ci` and start the local site with `npm run dev`. Use `npm run build` and `npm run preview` to check the production version.

## Edit the portfolio

- The introduction lives in `src/Cover.jsx`. The record sleeve in `src/Record.jsx` uses the original photo in `websiteimg.png`. Navigation, biography and education are in `src/main.jsx`.
- Research, publications, projects, roles, courses, contacts and the list of downloads live in `src/content.js`. Use a unique URL-safe id per case study. Direct links such as `/#routing` work on GitHub Pages.
- Interactive studies live in `src/Study.jsx`. The routing chart follows Table 2 of the report with the 30-question warm-up.
- Put only approved PDFs in `public/documents`. Keep the legacy résumé link in sync with the public résumé. Leave the publisher PDF, transcripts and other private records outside this repository.
- Keep the page description, canonical URL, structured data and share image in sync with the introduction.

## Music

`src/tracks.js` pairs nine sections with nine songs. Each URL links to the individual song in the Apple Music catalog, which is also the source of the record artwork. The Beethoven cover and outbound link refer to the Lang Lang recording. The in-page player uses a separate piano rendering of the opening theme of Beethoven’s **Für Elise**, WoO 59, from [Ludwig Nohl’s public-domain 1867 edition, pages 28–29](https://commons.wikimedia.org/wiki/File:IMSLP103834-PMLP14377-F%C3%BCr_Elise,_Beethoven-WoO.059,_1867.pdf). This excerpt uses the printed repeats, ending at the reprise of the opening theme. The individual piano notes are from [Lawrence Fritts and the University of Iowa Electronic Music Studios](https://theremin.music.uiowa.edu/MIS.html). The waveform is measured from this rendering.

- **Tracklist → Local files** lets a listener attach a recording to a specific song for the current tab. Object URLs stay on the device. Reloading clears the files. Raw audio is never uploaded.
- Press play to start. With **Follow scroll** enabled, a section with a recording cues that track after the scroll settles. Sections with external links keep the current recording playing. Disabling the switch keeps the transport independent of the scroll position.
- Use the arrows or swipe to browse sleeves. Click the cover to flip it, the exposed vinyl to play or open the linked song, or the waveform to seek. The bottom bar always identifies the loaded audio.
- Keep private recordings out of `public/`. Vite copies this directory to the public build. Only add public audio files cleared for web distribution.

## Publishing

The editable source is on `portfolio-on-record`. The public Pages branch is `master` and serves static files from the repository root. Build on the source branch. Copy the reviewed contents of `dist/` into a clean worktree of the latest `master`, keeping existing legacy links intact. Update `jelaniresume.pdf` from the reviewed résumé. Check the staged paths before pushing. After publication, verify the home page, case studies, artwork, player and PDFs at the live domain.

The optional manual Actions workflow is for a future switch to Pages via GitHub Actions. It builds the source branch and uploads only `dist/`. It has no automatic push trigger.
