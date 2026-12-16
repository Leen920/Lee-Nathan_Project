# Paws & Care — Pet Care Guide & Age Calculator

* **Theme:** Pets (Caring for Dogs and Cats)
* **Live GitHub Pages Link:** [https://github.io](https://leen920.github.io/Lee-Nathan_Project/)
* **How to Use the Tool:** Open the **Pet Age Calculator** page, enter your pet's age as a whole number between 1 and 30, select **Dog** or **Cat**, and click **Calculate** to generate a year-by-year list of their equivalent human age.

---

## Requirement Checklist (H1 – D4)

### HTML Requirements
* **H1:** `index.html` (lines 1–19, 64–66) & `tool.html` (lines 1–20, 62–64) — Complete HTML5 skeleton with `<!DOCTYPE html>`, `lang="en"`, `<meta charset="utf-8">`, unique `<title>`, linked `css/styles.css`, and `<header>`, `<nav>`, `<main>`, and `<footer>`.
* **H2:** `index.html` (lines 10, 22–45) & `tool.html` (lines 10, 22–57) — One `<h1>` per page, sequential `<h2>` headings, `<p>` paragraphs, `<strong>` and `<em>` tags, and `<ul>` lists.
* **H3:** `index.html` (lines 30–36, 65) & `tool.html` (lines 51, 63) — Uses `<time>`, `<abbr>`, and `<blockquote>`.
* **H4:** `index.html` (lines 12–16, 59) & `tool.html` (lines 12–16) — Internal `<nav>` links between `index.html` and `tool.html`, plus an external link to the ASPCA resource center with descriptive text.
* **H5:** `index.html` (lines 46–51) — Two images with descriptive `alt` attributes (`golden-retriever-breed-guide.webp` inside `<figure>` with `<figcaption>`, and `gray-tabby-cat-hero.avif`).
* **H6:** `index.html` (lines 55–58) — `<audio controls>` element playing an openly licensed cat purring MP3 from `media/`.
* **H7:** `tool.html` (lines 28–44) — Labeled `<input type="number" id="pet-age">` and `<select id="pet-type">` matched via `for`/`id`, triggered by `<button type="button" id="calc-btn">` with no `<form>` element.
* **H8:** `screenshots/` — Both `index.html` and `tool.html` pass the W3C HTML Validator with zero errors.

### CSS Requirements (`css/styles.css`)
* **C1:** `css/styles.css` (lines 1–167) — All styles live in one external stylesheet with zero inline `style` attributes in the HTML.
* **C2:** `css/styles.css` (lines 10, 39, 46, 54) — Uses type selectors (`body`), class selectors (`.card`), descendant combinators (`.nav-list a`), and `:hover` / `:focus` pseudo-classes.
* **C3:** `css/styles.css` (lines 2–6, 67–72) — Applies `box-sizing: border-box` reset and sets spacing with `margin` and `padding`.
* **C4:** `css/styles.css` (lines 16, 20, 49, 70) — Uses `background-color` and `border-radius` on navigation links, cards, inputs, and buttons.
* **C5:** `css/styles.css` (lines 13, 31, 60–61, 88–89) — Uses `rem` for font sizes, `max-width: 50rem` on `main`, and `max-width: 100%` on `img`.
* **C6:** `css/styles.css` (lines 23–27, 34–38) — Uses `display: flex` on `header` and `.nav-list` with high-contrast text and background colors.
* **C7:** `screenshots/` — `css/styles.css` passes the W3C CSS Validator with zero errors.

### JavaScript & DOM Scripting Requirements (`js/script.js`)
* **J1:** `js/script.js` (lines 9, 25–27, 42, 54) — Uses `const` by default and `let` only for changing variables (`yearlyRate`, `petLabel`, `currentYear`), with camelCase naming and no `var`.
* **J2:** `js/script.js` (lines 14, 26) — Converts input `.value` using `Number()` and calculates human years using `+`, `-`, and `*` operators.
* **J3:** `js/script.js` (lines 30–33, 43–45) — Uses `if / else` to reject empty, negative, decimal, over-30, or `NaN` values, plus conditionals that change the calculation rate and message based on the `<select>` choice.
* **J4:** `js/script.js` (lines 54–59) — Uses a `for` loop to generate a list item for every year of the pet's life.
* **J5:** `js/script.js` (lines 2, 18, 22) — Defines three functions (`calculateHumanAge`, `displayError`, and `handleCalculate`), where `calculateHumanAge(year, petType)` takes parameters and returns a value.
* **D1:** `js/script.js` (lines 24–26, 65–66) — Attaches a click listener with `addEventListener()` and reads DOM fields with `getElementById()`.
* **D2:** `js/script.js` (lines 48–61) — Builds output elements using `document.createElement()`, `textContent`, and `appendChild()`.
* **D3:** `js/script.js` (lines 20, 38) — Displays error messages directly on the page (never `alert()`) and toggles `.input-error` via `classList.add()` and `classList.remove()`.
* **D4:** Tested in browser DevTools Console with normal, empty, negative, and out-of-range inputs with zero console errors.

---

## Credits & Attributions
* **Dog Photo (`images/golden-retriever-breed-guide.webp`):** Openly licensed photo sourced from [Insert website name and URL where you downloaded the dog photo].
* **Cat Photo (`images/gray-tabby-cat-hero.avif`):** Openly licensed photo sourced from [Insert website name and URL where you downloaded the cat photo].
* **Cat Purring Audio (`media/feedthestraycats-real-cat-purring-sound-354510.mp3`):** Sound effect by *feedthestraycats* via [Pixabay](https://pixabay.com) (Pixabay Content License).
* **Aging Formula Reference:** Based on standard canine and feline life-stage guidelines published by the [American Veterinary Medical Association (AVMA)](https://avma.org).

---

## Reflection
The hardest problem I ran into during this project was getting the interactive calculator to reject invalid inputs—especially numbers over 30—while updating the page dynamically without using `alert()`. At first, adding `max="30"` in the HTML only stopped the number arrows and still let users type larger numbers manually, which I solved by adding `petAge > 30` and `Number.isInteger()` checks inside my JavaScript `if` statement and toggling an `.input-error` CSS class with `classList`. Deploying to GitHub Pages also taught me how important exact root folder structure and browser cache clearing are when updating live JavaScript files. The MDN **Events** and **Conditionals** practice tests helped me the most because they showed how to connect `addEventListener()` to DOM elements and safely validate user inputs before running a loop.
