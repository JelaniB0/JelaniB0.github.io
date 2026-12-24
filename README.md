# Jelani Beaugris portfolio

This is a React and Vite site for https://jelanib0.github.io/. Use Node 22.12+ and npm. From this directory, run `npm ci` and `npm run dev`. For a production check, run `npm run build` followed by `npm run preview`.

## Edit the site

- Edit `src/content.js` for research, projects, publication details, chart data, roles, course groups, tools, contact details and the document list. Use a unique URL-safe id per case study. Links such as `/#routing` work on a static host.
- Edit `src/Cover.jsx` for the poster and introduction, and `src/main.jsx` for the biography, education and personal section. The portrait outline follows the dimensions of websiteimg.png. Keep the title, description, canonical and structured data in `index.html` in sync.
- Illustrations and interactive studies live in `src/Study.jsx`. Short index titles are in `workTitles`. For the music section, update `artists` with the artist, paper color, ink color and a sleeve design from `src/Rotation.jsx`. The main colors and styles are in `src/styles.css`.
- Place only approved public PDFs in `public/documents`. Update the filenames and dates in the files array. Keep the root legacy résumé synchronized with the public copy. Leave academic records, original private files and the publisher PDF outside the repository.
- The routing chart follows Table 2 of the report, with the 30-question warm-up. The research reports are distinct from the IEEE publication.

## GitHub Pages

The local origin uses the previous repository name, JelaniB0/portfolio. GitHub redirects it to JelaniB0/JelaniB0.github.io. Review the changes and public documents before pushing or publishing.

After approval, set the repository's Pages source to GitHub Actions in Settings → Pages. Push the reviewed source and manual workflow to the default branch. Under Actions, select **Publish portfolio**, choose **Run workflow**, then select the approved branch. The workflow builds and uploads only `dist/`. It has no automatic push trigger.

Verify the homepage, direct case-study links, résumé and reports on the live domain. If the hosting domain changes, update the canonical, Open Graph and schema URLs, robots.txt and sitemap.xml.
