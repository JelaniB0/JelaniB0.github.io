# Jelani Beaugris | On rotation

[The live portfolio](https://jelanib0.github.io/) is a nine-track record. Each track opens part of the portfolio, and each section has a song, cover and seekable waveform.

## Run the site

Use Node 22.12 or newer. Run `npm ci` and `npm run dev` for development. To test the production build, run `npm run build` followed by `npm run preview`.

## Listen and browse

- The page loads silently. Select a section title to read, a cover to play or pause in place, or an artist photo to open the photo book. Hover over a waveform to preview a time, then click or drag to start there. Keyboard users can use the arrow keys to seek and Enter or Space to play or pause.
- Use **Photo view** beside the track count for an index of portraits and concert shots. Select a photo to open its section or use the play button to listen in place. **List view** restores the waveforms.
- With **Follow scroll** on, a new section cues its song once scrolling settles. Pausing keeps the site silent as you scroll. Switch it off in the tracklist to keep listening independently of the page.
- Use the player to seek, skip, pause or reopen the tracklist. Click the sleeve to flip it or the vinyl to play. A swipe or left and right arrow keys on the sleeve move between sections.
- Timecodes beside papers, projects, jobs and documents start playback at the corresponding markers on each waveform. Opening an article leaves the player mounted.

## Cover colors

Open **Cover colors** below the tracklist or select the stack of albums beside a chapter heading. Each artist has three covers. Choose one to change that song’s gradient, sleeve, turntable and player colors. The first cover restores the original colors. Your selections last until reload.

Use the arrows or swipe across the artwork to switch artists. Browsing keeps playback and your reading position intact. The player thumbnail always shows the source release. On the home page, flip the portrait to see the chosen sleeve.

**More albums** on the record shelf links to the 18 additional releases on Apple Music. The site only plays the original nine supplied files.

## Photo book and motion

Hover over a track or focus it with the keyboard to preview its palette and artist beside the vinyl. The bottom player keeps the colors of the queued song. Select a photo below a section heading or on the sleeve to open it at full size. The record shelf also has an artist photo view.

**Photo book** opens the gallery. Use the arrow keys, swipe, or select a thumbnail to browse the 25 images. Browsing leaves playback alone. Use the song button to listen and Escape to return to the page.

The images live in `public/artists/`. The photo captions, focus points and source links are in `src/photos.js`. The first entry for each track is its lead image. Credits and licenses are listed in `public/credits.txt`.

`src/Grooves.jsx` draws the lines behind the sleeve. A Web Audio analyser supplies the bass and midrange levels during playback. The four bars on the active track respond to the same audio. The tonearm and progress line on the active photo follow playback, including after a seek. Reduced-motion settings leave the print static and disable the moving tonearm, record rotation and entrance animations.

## Edit the portfolio

- `src/Cover.jsx` and `src/Record.jsx` create the sleeve using `websiteimg.png`. The layout, biography, education and scroll tracking are in `src/main.jsx`.
- Edit `src/content.js` for research, projects, roles, courses, contact information and document links. Each case study needs a unique URL-safe ID. Direct links such as `/#routing` work on GitHub Pages.
- The interactive studies are in `src/Study.jsx`. The routing chart uses the 30-question warm-up in Table 2 of the report.
- Put only reviewed public documents in `public/documents`. Keep the legacy résumé link in sync with the current résumé. Keep the publisher PDF, transcript and other private records outside this repository.
- Update the description, structured data and `public/preview.png` when changing the introduction.

## Recordings

`src/tracks.js` lists each section, artist, artwork and catalog link. In `src/palettes.js`, each row holds the source palette and two alternate jackets for one track. Their cover images live in `public/sleeves/`. The last four inks supply the printed lines and the gradients in `src/sleeves.css`. Monochrome artwork borrows accent colors from the portraits and stage lights. `src/recordings.json` follows the same order. Each entry gives the filename under `public/audio` without its extension, duration in seconds, integrated loudness in LUFS, 240 waveform samples and cue times in seconds. Recalculate these values and check the cue order when replacing a recording. Each waveform uses evenly spaced RMS measurements of the decoded mono signal, scaled to the track’s loudest window.

`src/Rotation.jsx` renders the index, section players, record shelf and cues. `src/Player.jsx` controls a shared audio element. It remembers positions during a visit, softens transitions and balances loudness in browsers with Web Audio. The original MP3s are unchanged. Everything in `public/` is publicly accessible. Album art and catalog credits are in `public/credits.txt`.

## Review and publish

The `review/artist-sessions` branch is for local review. Run the development server on that branch to preview it. Pushing there does not publish the site.

The editable React and Vite project is on `main`. GitHub Pages serves the root of `master`. Build from `main`, review `dist/` and copy its contents into a clean worktree of the latest `master`. Keep legacy URLs and `.nojekyll` intact. Review the staged files, push the static build and verify the player, deep links, artwork and downloads on the live site.

The optional manual Actions workflow builds the selected branch and uploads only `dist/`. It has no automatic push trigger.
