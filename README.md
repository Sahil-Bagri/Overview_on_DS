# BSc Data Science Year 3: Listen & Revise

A self-contained, browser-based revision guide with topic navigation, full-text search, text-to-speech, starred notes, progress tracking, and practice questions.

## Run locally

No build step or dependencies are required. Open `index.html` in a modern browser, or serve the folder with any static web server:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## GitHub Pages

1. Push this folder to a GitHub repository.
2. In **Settings → Pages**, select the branch and the repository root (or `/docs` if you move the files there).
3. Save; GitHub Pages will publish the static site.

## Project structure

```text
index.html       Page structure and controls
styles.css       Layout, theme, and responsive styles
js/app.js        Navigation, search, rendering, speech, and interaction logic
js/data.js       Guide content as JavaScript data
```

Progress, starred points, theme, and reading preferences are stored in the browser's local storage. Speech voices depend on the browser and operating system.
