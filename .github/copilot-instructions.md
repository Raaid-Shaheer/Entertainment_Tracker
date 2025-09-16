# Entertainment Tracker: Copilot Instructions

## Project Overview
This is a two-part project for tracking entertainment media. The structure is:
- `Frontend/`: Contains a static web UI for selecting and previewing media types (books, anime, kdrama, etc.).
- `Backend/`: Currently empty; intended for future server-side logic or data storage.

## Architecture & Data Flow
- The frontend is built with HTML (`Homepage.html`), CSS (`styles.css`), and JavaScript (`home.js`).
- The main UI is a grid of selectable media genres, each with an image and label. Selection is intended to trigger a preview in the `#preview` div.
- All images and assets are stored locally in the `Frontend/` folder.
- No build tools, frameworks, or package managers are present; this is a pure static site.

## Key Files & Patterns
- `Homepage.html`: Entry point. Loads `styles.css` and `home.js`.
- `styles.css`: Uses grid layout for genre selection, custom hover/active effects, and a dark theme.
- `home.js`: Initializes DOM event listeners. Extend this file to handle genre selection and preview logic.
- Image files: Use the `data-image` attribute in HTML to reference images for each genre.

## Developer Workflow
- Open `Homepage.html` directly in a browser to view the site. No build or serve step required.
- To add a new genre, update `Homepage.html` and add the corresponding image to `Frontend/`.
- For interactivity, add event listeners in `home.js` (e.g., click handlers for `.genre` elements).

## Conventions & Patterns
- All UI logic is handled in `home.js`. Keep DOM manipulation and event handling here.
- Use the `data-name` and `data-image` attributes for genre identification and previewing.
- CSS classes: `.genre`, `.genre-selection`, `.title`, `.active`, and `#preview` are key selectors.
- No external dependencies or APIs are used at present.

## Extending the Project
- Backend integration: Add server logic to `Backend/` and connect via AJAX/fetch from the frontend.
- For new features, follow the pattern of updating HTML, CSS, and JS in parallel.

## Example: Adding a Genre
1. Add a new `<div class="genre" data-name="newgenre" data-image="newgenre.jpg">...</div>` to `Homepage.html`.
2. Place `newgenre.jpg` in `Frontend/`.
3. Update `home.js` to handle selection logic if needed.

---
For questions about project structure or conventions, review `Homepage.html`, `styles.css`, and `home.js` for examples.
