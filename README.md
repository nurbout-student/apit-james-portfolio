# JSON-Driven Personal Portfolio Website

**IT 110 Final Project**

| | |
| --- | --- |
| **Author** | James David Apit |
| **Section** | csfv1 |
| **Repository** | https://github.com/nurbout-student/apit-james-portfolio |
| **Live site** | https://nurbout-student.github.io/apit-james-portfolio/ |

## Description

A responsive personal portfolio website for a BS Information Technology student. All of the portfolio content
(profile, about, skills, projects, education, contact and social links) is stored in one static JSON file,
`data/portfolio.json`. JavaScript fetches that file with `fetch()`, parses it with `response.json()` and builds
every section of the page with DOM methods. `index.html` only holds the semantic page structure and empty
placeholders.

## Technologies

- HTML5 (semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`, `address`)
- CSS3 (custom properties, CSS Grid, Flexbox, media queries, `prefers-color-scheme`, `prefers-reduced-motion`)
- Vanilla JavaScript (ES6+, `fetch`, `async`/`await`, `IntersectionObserver`, `localStorage`)
- JSON (static data file)
- Git, GitHub and GitHub Pages

No frameworks, libraries or CDN files are used.

## Features

**Data loading and rendering**

- Loads `data/portfolio.json` with `fetch()`, checks `response.ok` before parsing, and handles failures with `try`/`catch`.
- Shows a loading spinner while the data loads, and a readable error message with a **Retry** button if it fails.
- Renders the hero, about, skills, projects, education, contact, social links and footer from the JSON object, using `map`/`forEach` for every repeating item.
- Builds all elements with `createElement` and `textContent` (no `innerHTML`), so the JSON text cannot inject HTML.
- Adding a project, skill, social link or education record to the JSON needs no change to the HTML or the JavaScript.

**Interactive features**

1. **Mobile hamburger menu**: a real `<button>` with `aria-expanded`. It closes on link click, on Escape and on a click outside the menu.
2. **Dark/light mode toggle**: follows the system `prefers-color-scheme` setting by default and saves your choice in `localStorage`.
3. **Project filter and search**: category buttons (with a count for each) are generated from the unique `category` values in the JSON, and a search box matches titles, descriptions and technologies. Escape clears the search, screen readers hear how many projects are shown, and the buttons hide themselves when there is only one category.
4. **Back-to-top button**: appears after you scroll down the page.
5. **Active navigation link**: an `IntersectionObserver` highlights the section currently in view.
6. **Reveal on scroll**: cards fade up as they scroll into view. Content is never hidden if JavaScript fails, and the effect is off when `prefers-reduced-motion` is set.

**Design and accessibility**

- Maroon, cream and gold light and dark palettes built on CSS variables, with a fluid type scale and serif headings.
- A maroon highlights band under the hero, rendered from the `stats` array in the JSON.
- A single project is shown as a wide side-by-side card instead of a lone narrow one.
- CSS Grid for the skills, projects and about layouts; Flexbox for the navigation, hero, buttons and tag lists.
- Breakpoints at 900px (tablet) and 600px (mobile). Tested with no horizontal scrolling from 320px to 1366px.
- Skip-to-content link, visible `:focus-visible` outlines, descriptive `alt` text, and smooth scrolling that turns off when `prefers-reduced-motion` is set.

## Folder structure

```
Apit_James_csfv1/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── profile.jpg
│   ├── project1.jpg      (UniMerch)
│   ├── project2.jpg      (tambong)
│   ├── project3.jpg      (calculator)
│   └── favicon.svg
├── projects/
│   └── calculator/       (live demo of the calculator lab exercise)
│       ├── index.html
│       ├── style.css
│       └── script.js
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Run it locally

`fetch()` does not work when `index.html` is opened directly from disk (`file://`), so serve the folder over HTTP:

```bash
cd apit-james-portfolio
python -m http.server 8000
```

Then open http://localhost:8000/ in a browser. (On some systems the command is `python3` or `py`.)

## How to add a project via JSON

1. Open `data/portfolio.json`.
2. Add a new object to the end of the `"projects"` array. Put a comma after the previous project's closing `}`:

   ```json
   {
     "title": "Library Book Tracker",
     "description": "A class exercise that records borrowed books and due dates.",
     "image": "images/project4.jpg",
     "imageAlt": "Screenshot of the book tracker showing a table of borrowed books",
     "technologies": ["JavaScript", "HTML5", "CSS3"],
     "link": "https://github.com/nurbout-student/library-book-tracker",
     "category": "Web App"
   }
   ```

   `link` is optional: leave it as `""` and the card shows no button. Add `"linkText": "View live site"` to
   change the button text (the default is "View on GitHub").

3. Put the image in `images/` with the same file name (8:5 ratio, for example 960 x 600 pixels).
4. Save and refresh the page. The new card appears automatically. If its `category` is new, a filter button for
   it is created too.

The same works for `skills` (add `{ "category": "...", "items": [...] }` or another item to an `items` list),
`socialLinks` (`{ "label": "...", "url": "...", "icon": "..." }`) and `education`
(`{ "institution": "...", "program": "...", "years": "...", "description": "..." }`).

Check that the file is still valid JSON with `python -m json.tool data/portfolio.json`.

## Screenshots

Captured from the deployed site.

Desktop (1366px):

![Desktop view of the portfolio](screenshots/desktop.png)

Mobile (390px):

![Mobile view of the portfolio](screenshots/mobile.png)

## TODO-REPLACE

Things James must check or replace before submitting:

- [x] **Profile photo**: real photo, cropped to 800 x 800 px (44 KB).
- [x] **Project images**: real screenshots of UniMerch, tambong and the calculator are in `images/project1.jpg` to `project3.jpg`.
- [x] **Email**: `jamesdavid.apit@carsu.edu.ph` confirmed.
- [x] **LinkedIn**: removed (no LinkedIn profile).
- [x] **Facebook URL**: set to `https://www.facebook.com/sant7ago`.
- [ ] **Project links**: tambong links to its live site and the calculator to `projects/calculator/`. UniMerch still has no link; the spec requires one for every project.
- [x] **Project descriptions**: UniMerch technologies (TypeScript, NestJS, PostgreSQL) and role confirmed.
- [ ] **Skills**: remove any skill you have not used, and add any that are missing.
- [ ] **Education**: senior high school added (Agusan National High School, STEM, 2022 - 2024). Check the Caraga State University start year: it says 2023, but senior high ended in 2024.
- [ ] **About**: read the intro, background, interests and goals and reword anything that does not sound like you.
- [x] **Screenshots**: `screenshots/desktop.png` (1366px) and `screenshots/mobile.png` (390px) were captured from the live GitHub Pages site. Retake them if the content changes again.

## Author

James David Apit, BS Information Technology, Caraga State University
