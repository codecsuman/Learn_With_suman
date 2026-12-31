---
{
  "schemaVersion": 1,
  "id": "css-phase-6-advanced-css-variables-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 22: CSS Variables — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 6",
    "Chapter 22",
    "CSS Variables",
    "Custom Properties",
    "Themes"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 22: CSS Variables",
  "difficulty": "advanced",
  "estimatedMinutes": 22
}
---
CSS variables, officially called custom properties, store reusable values inside CSS. They make styles easier to maintain and are the foundation of design tokens, component APIs and runtime light/dark themes.

## 22.1 What are CSS variables?

CSS variables are user-defined properties whose names begin with `--` and whose values can be reused with the `var()` function. Unlike Sass variables, CSS custom properties live in the browser at runtime, participate in the cascade and can be changed by media queries, classes or JavaScript without rebuilding the stylesheet.

They reduce duplication, create clear semantic names and simplify theme management.

## 22.2 Declaring variables using --

Custom properties are declared like ordinary CSS properties, using a name that starts with two hyphens and a value after the colon.

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #7c3aed;
    --text-color: #1e293b;
    --border-radius: 12px;
}
```

`:root` matches the document's root element, usually `<html>`, so variables declared there become globally available through inheritance. Custom properties can hold almost any value, including lengths, colors, fragments used inside larger values, and even other `var()` expressions.

### Naming conventions

Use lowercase words separated by hyphens, such as `--color-primary`, `--space-4` or `--radius-card`. Semantic names such as `--surface` or `--text-muted` are usually better than raw names such as `--blue` because they describe purpose and can be remapped between themes.

## 22.3 Accessing variables using var()

Use the `var()` function to read a custom property.

```css
.button {
    background: var(--primary-color);
    border-radius: var(--border-radius);
}
```

The browser substitutes the custom property's value at computed-value time. If the custom property is undefined and no fallback is supplied, the declaration becomes invalid at computed-value time and behaves as if it were `unset` for the target property.

### Why var() matters

You can change one token and update every component that references it. This supports consistent spacing, typography scales, colors, radii and shadows across a large application.

## 22.4 Global variables

Variables declared on `:root` are generally available throughout the document through inheritance.

```css
:root {
    --spacing: 16px;
    --font-family: Arial, sans-serif;
}

body {
    font-family: var(--font-family);
}

.card {
    padding: var(--spacing);
}
```

Global variables are ideal for design tokens used across the whole application: brand colors, spacing steps, font stacks, breakpoint-independent radii and shared shadows. They are not truly global constants: they follow inheritance and can be overridden on any descendant.

## 22.5 Local variables

Variables can be scoped to individual components.

```css
.product-card {
    --card-color: #2563eb;
    border: 1px solid var(--card-color);
}

.product-card h2 {
    color: var(--card-color);
}
```

A local custom property is available on the element where it is declared and its descendants. Scoping variables to a component keeps its API self-contained and allows variants without affecting other cards. You can also set a local variable inline or through a modifier class:

```css
.product-card--danger {
    --card-color: #dc2626;
}
```

Because custom properties inherit, a nested child can read `--card-color` even if the property is not declared directly on the child. This makes them useful for component theming APIs.

## 22.6 Fallback values

Provide a fallback as the second argument to `var()`.

```css
button {
    background: var(--button-color, blue);
}
```

If the custom property is missing or otherwise invalid for substitution, the fallback is used. The fallback can be any valid value for the property.

Nested fallback:

```css
color: var(--text-color, var(--default-color, black));
```

Fallbacks are evaluated left to right: if `--text-color` is unavailable, try `--default-color`; if that is unavailable too, use `black`. Keep fallbacks aligned with the property's expected type. A fallback is only used when the custom property is missing or invalid; if the variable exists but contains an invalid value for that property, the declaration still becomes invalid at computed-value time rather than using the fallback.

## 22.7 Dynamic light and dark themes

For a project such as Learn With Suman, a semantic token system is particularly useful for maintaining consistent light and dark themes.

```css
:root {
    color-scheme: light;

    --bg: 248 250 252;
    --surface: 255 255 255;
    --text: 15 23 42;
    --muted: 71 85 105;
    --border: 226 232 240;
    --accent: 37 99 235;
}

.dark {
    color-scheme: dark;

    --bg: 18 18 18;
    --surface: 30 31 35;
    --text: 241 245 249;
    --muted: 148 163 184;
    --border: 57 57 57;
    --accent: 96 165 250;
}

body {
    background: rgb(var(--bg));
    color: rgb(var(--text));
}

.card {
    background: rgb(var(--surface));
    border: 1px solid rgb(var(--border));
    border-radius: 12px;
}

.card p {
    color: rgb(var(--muted));
}

.card:hover {
    border-color: rgb(var(--accent) / 50%);
}
```

### How the theme system works

The tokens store space-separated RGB channel triples rather than complete color functions. `rgb(var(--surface))` inserts the channels into an `rgb()` function, producing a solid surface colour. Modern syntax also allows an alpha channel: `rgb(var(--accent) / 50%)` uses the accent colour at 50% opacity.

Switching a `.dark` class on the root or a container swaps every referenced token without duplicating component rules. `color-scheme` tells the browser whether native controls, scrollbars and form widgets should render in light or dark mode (where supported). Semantic names such as `--surface` and `--text` remain stable across themes.

### Interactive theme system

A typical theme demo shows a **Light mode / Dark mode** switch and a sample Learn With Suman interface containing:

- **CSS Course:** 75% completed
- **Java Course:** 45% completed
- **Accent colour:** represented by the active theme token
- A preview of the `.dark` token overrides:

```css
.dark {
    --bg: 18 18 18;
    --surface: 30 31 35;
    --accent: 96 165 250;
}
```

Toggling the switch adds or removes the `.dark` class and every card, background, text and accent updates immediately through the custom properties. The values are example theme tokens; in a real project keep contrast accessible and avoid baking literal colour names into component CSS.

## 22.8 Changing CSS variables with JavaScript

JavaScript can update custom properties at runtime through the style API.

```javascript
document.documentElement.style.setProperty(
    "--accent",
    "167 139 250"
);
```

The value for a channel-based token is set without `rgb()`, because the CSS rule wraps it in `rgb(var(--accent))`.

Toggle dark mode:

```javascript
document.documentElement.classList.toggle("dark");
```

Save the selected theme:

```javascript
localStorage.setItem("theme", "dark");
```

Restore the saved theme:

```javascript
const theme = localStorage.getItem("theme");

document.documentElement.classList.toggle(
    "dark",
    theme === "dark"
);
```

This is the foundation of a customizable theme system. In production, keep theme state synchronized with the user's account or device preferences, apply the saved class before first paint to avoid a flash of the wrong theme, and handle storage failures or privacy modes gracefully.

### Practical applications

- Design tokens for colors, spacing, typography and shadows.
- Light and dark themes.
- User-selectable accent colours and density settings.
- Responsive token overrides inside media queries or container queries.
- Component variants such as `--card-color` or `--button-bg`.
- Sharing computed values with JavaScript dashboards, canvas or charts.

## Mini-Project: Themeable Course Progress Cards

Build a small course dashboard with semantic tokens, a light/dark toggle, an accent switcher and two progress cards.

### Requirements

- Semantic tokens declared on `:root` and overridden in `.dark`.
- Space-separated RGB tokens used inside `rgb(var(--token))`.
- Course progress bars that inherit accent colours from a local variable.
- A theme toggle button and an accent button that update the root element.
- Theme preference saved to `localStorage` and restored on load.
- Accessible labels, visible focus and readable contrast in both themes.

### HTML

```html
<main class="theme-demo">
    <header class="theme-header">
        <div>
            <p class="eyebrow">Learn With Suman</p>
            <h1 id="demo-title">My Courses</h1>
        </div>

        <div class="theme-actions">
            <button id="theme-toggle" type="button" aria-pressed="false">
                Dark mode
            </button>
            <button id="accent-toggle" type="button">
                Next accent
            </button>
        </div>
    </header>

    <section class="course-grid" aria-labelledby="demo-title">
        <article class="course-card">
            <h2>CSS Course</h2>
            <p>73% completed</p>
            <div class="progress" aria-label="CSS Course progress">
                <span style="--progress: 73%"></span>
            </div>
        </article>

        <article class="course-card">
            <h2>Java Course</h2>
            <p>45% completed</p>
            <div class="progress" aria-label="Java Course progress">
                <span style="--progress: 45%"></span>
            </div>
        </article>
    </section>
</main>
```

### CSS

```css
:root {
    color-scheme: light;

    --bg: 248 250 252;
    --surface: 255 255 255;
    --text: 15 23 42;
    --muted: 71 85 105;
    --border: 226 232 240;
    --accent: 37 99 235;
    --radius: 16px;
}

.dark {
    color-scheme: dark;

    --bg: 18 18 18;
    --surface: 30 31 35;
    --text: 241 245 249;
    --muted: 148 163 184;
    --border: 57 57 57;
    --accent: 96 165 250;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 100vh;
    padding: clamp(20px, 5vw, 56px);
    font-family: Arial, sans-serif;
    background: rgb(var(--bg));
    color: rgb(var(--text));
    transition: background-color 250ms ease, color 250ms ease;
}

.theme-demo {
    width: min(100%, 880px);
    margin: 0 auto;
}

.theme-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 28px;
}

.eyebrow {
    margin: 0 0 4px;
    color: rgb(var(--accent));
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.theme-header h1 {
    margin: 0;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
}

.theme-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

button {
    padding: 10px 16px;
    border: 1px solid rgb(var(--border));
    border-radius: 10px;
    background: rgb(var(--surface));
    color: rgb(var(--text));
    font: inherit;
    font-weight: 600;
    cursor: pointer;
}

button:hover {
    border-color: rgb(var(--accent));
}

button:focus-visible {
    outline: 3px solid rgb(var(--accent));
    outline-offset: 3px;
}

.course-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 20px;
}

.course-card {
    padding: 24px;
    background: rgb(var(--surface));
    border: 1px solid rgb(var(--border));
    border-radius: var(--radius);
}

.course-card h2 {
    margin: 0 0 6px;
    font-size: 1.15rem;
}

.course-card p {
    margin: 0 0 18px;
    color: rgb(var(--muted));
}

.progress {
    height: 10px;
    overflow: hidden;
    background: rgb(var(--border));
    border-radius: 999px;
}

.progress span {
    display: block;
    width: var(--progress, 0%);
    height: 100%;
    background: rgb(var(--accent));
    border-radius: inherit;
}

@media (prefers-reduced-motion: reduce) {
    body {
        transition: none;
    }
}
```

### JavaScript

```javascript
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const accentToggle = document.getElementById("accent-toggle");

const accents = ["37 99 235", "124 58 237", "5 150 105"];

function applyTheme(theme) {
    const isDark = theme === "dark";
    root.classList.toggle("dark", isDark);
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const nextTheme = root.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
});

let accentIndex = 0;
accentToggle.addEventListener("click", () => {
    accentIndex = (accentIndex + 1) % accents.length;
    root.style.setProperty("--accent", accents[accentIndex]);
});
```

### Acceptance checklist

- [ ] Light and dark themes change backgrounds, surfaces, text, borders and accent together.
- [ ] The progress bars use the active accent token.
- [ ] Theme toggle updates its `aria-pressed` state and label.
- [ ] The chosen theme is saved and restored on reload.
- [ ] Focus rings are visible in both themes.
- [ ] The card grid stays readable at narrow widths and text contrast is sufficient.

## Key Points to Remember

- Custom properties begin with `--` and are read with `var()`.
- `:root` declares global tokens; local tokens scope them to components and descendants.
- Custom properties inherit and participate in the cascade.
- Provide fallbacks with `var(--token, fallback)`; nested fallbacks are allowed.
- Missing or invalid variables without fallbacks make the declaration invalid at computed-value time.
- Space-separated RGB tokens enable both solid and alpha colors with `rgb(var(--token) / 50%)`.
- `.dark` overrides semantic tokens; components remain theme-agnostic.
- `color-scheme` helps native browser UI match the active theme.
- JavaScript can update variables with `style.setProperty()` and toggle theme classes.
- Persist theme preferences carefully and avoid a flash of the wrong theme.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Forgetting the two hyphens in a custom property name | Declare `--accent`, not `accent` |
| Writing `var(--accent)` without defining it or a fallback | Declare tokens on `:root` or provide a fallback |
| Using `var()` inside a property name | Custom properties substitute whole values, not property names |
| Putting `rgb()` inside an RGB triple token | Store channels `37 99 235` and use `rgb(var(--accent))` |
| Expecting a fallback to repair an invalid token value | Fallback applies when the variable is missing/invalid for substitution, not when an existing value fails the property grammar |
| Overriding tokens on `:root` and expecting component-scoped overrides to vanish | Component-scoped declarations override on that subtree as normal cascade |
| Reading `localStorage` without handling unavailable storage | Wrap storage access in error handling and provide a default |
| Changing theme in JavaScript after paint and causing a flash | Apply the saved theme before first paint where possible |
| Hardcoding light colours inside component rules | Reference semantic tokens so both themes stay consistent |

## Practice Tasks

1. Declare three color tokens and a radius token on `:root`, then use them on a button.
2. Create a component-scoped `--card-color` and apply it to a border and heading.
3. Use a fallback value for an undefined `--button-color`.
4. Build nested fallbacks for a text colour token.
5. Convert the light/dark example into tokens that work with `rgb(var(--token))`.
6. Add a `.dark` class that overrides every semantic token.
7. Use JavaScript to set `--accent` with `setProperty()`.
8. Save a selected theme to `localStorage` and restore it on reload.
9. Create a modifier class that changes a component's local token only.
10. Complete the Themeable Course Progress Cards mini project.

## Interview Questions

**1. What are CSS variables?**  
CSS variables, or custom properties, are runtime CSS properties declared with names starting with `--`, read with `var()` and resolved through the cascade and inheritance.

**2. How do you declare and use a CSS variable?**  
Declare it as `--primary-color: #2563eb;` inside a rule such as `:root`, then use `background: var(--primary-color);`.

**3. What is the difference between global and local CSS variables?**  
Global variables are usually declared on `:root` and inherited across the document. Local variables are declared on a component or its descendants, limiting their scope and enabling component variants.

**4. How do fallback values work in `var()`?**  
`var(--name, fallback)` uses the fallback when the custom property is missing or invalid as a substitution. Fallbacks can be nested with another `var()`.

**5. How do CSS variables differ from Sass variables?**  
Sass variables (`$primary`) are resolved at compile time and become ordinary CSS values. CSS custom properties are resolved at runtime, participate in the cascade, inherit and can be changed with JavaScript or theme classes.

**6. How does the light/dark theme example work?**  
Semantic tokens are declared for light mode on `:root` and overridden under `.dark`. Components reference tokens such as `rgb(var(--surface))`, so toggling the class updates every component without changing component rules.

**7. Why store color tokens as space-separated RGB channels?**  
It allows the same token to be used in `rgb(var(--accent))` and with alpha as `rgb(var(--accent) / 50%)`.

**8. How can JavaScript change a CSS variable?**  
Call `document.documentElement.style.setProperty("--accent", "167 139 250")` or set it on any element's style object.

**9. How do you persist a theme choice?**  
Toggle a class such as `.dark`, store the selection in `localStorage` or account preferences, and restore it on load before rendering to prevent flashing.

**10. Why can a CSS variable declaration become invalid even though `var()` has a fallback?**  
If the custom property exists but resolves to a value invalid for the target property, the declaration is invalid at computed-value time and falls back to `unset` rather than using the `var()` fallback.

## Quick Revision Checklist

- [ ] I can declare custom properties with `--` and read them with `var()`.
- [ ] I can create global and component-local variables.
- [ ] I can provide simple and nested fallbacks.
- [ ] I can build light and dark themes with semantic tokens.
- [ ] I can use RGB channel tokens with `rgb()` and alpha.
- [ ] I can update variables and toggle themes with JavaScript.
- [ ] I can save and restore a theme safely.
- [ ] I can contrast runtime CSS variables with compile-time Sass variables.
- [ ] I completed the Themeable Course Progress Cards mini project.
