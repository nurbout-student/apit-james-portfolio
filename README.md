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
3. **Project filter and search**: category buttons are generated from the unique `category` values in the JSON, and a search box matches titles, descriptions and technologies.
4. **Back-to-top button**: appears after you scroll down the page.
5. **Active navigation link**: an `IntersectionObserver` highlights the section currently in view.

**Design and accessibility**

- Light and dark palettes built on CSS variables, with a fluid type scale.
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
│   ├── project1.jpg
│   ├── project2.jpg
│   └── project3.jpg
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Run it locally

`fetch()` does not work when `index.html` is opened directly from disk (`file://`), so serve the folder over HTTP:

```bash
cd Apit_James_csfv1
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

3. Put the image in `images/` with the same file name (about 800 x 500 pixels).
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

- [ ] **Profile photo**: replace `images/profile.jpg` with a real photo (square, about 800 x 800 px, under 150 KB). Keep the same file name.
- [ ] **Project images**: replace `images/project1.jpg`, `project2.jpg` and `project3.jpg` with real screenshots (about 800 x 500 px, under 150 KB each). Keep the same file names, and update each `imageAlt` in the JSON so it describes the real screenshot.
- [ ] **Email**: `personalInfo.email` and `personalInfo.ctaLink` use `jamesdavid.apit@carsu.edu.ph`, which is a guess. Change both to your real address.
- [ ] **LinkedIn URL**: `https://www.linkedin.com/in/james-david-apit` is a guess. Change it to your real profile, or remove that entry.
- [ ] **Facebook URL**: `https://www.facebook.com/jamesdavid.apit` is a guess. Change it to your real profile.
- [ ] **Project links**: `boarding-house-management` and `shape-color-sorter` do not exist on GitHub yet. Create those public repositories, or change the links to repositories that exist. `unimerch` is private, so make it public or change that link too; otherwise visitors get a 404.
- [ ] **Project descriptions**: check that the three descriptions match what you actually built (your role, technologies, what was tested).
- [ ] **Skills**: remove any skill you have not used, and add any that are missing.
- [ ] **Education**: confirm the years (`2023 - Present`) and add your senior high school record if you want.
- [ ] **About**: read the intro, background, interests and goals and reword anything that does not sound like you.
- [ ] **Screenshots**: after replacing the images, retake `screenshots/desktop.png` and `screenshots/mobile.png` from the live site.

## Author

James David Apit, BS Information Technology, Caraga State University
