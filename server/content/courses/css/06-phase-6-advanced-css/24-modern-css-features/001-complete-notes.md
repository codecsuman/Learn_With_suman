---
{
  "schemaVersion": 1,
  "id": "css-phase-6-advanced-modern-css-features-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 24: Modern CSS Features — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 6",
    "Chapter 24",
    "Nesting",
    "Selectors",
    "Scroll Snap",
    "Subgrid",
    "View Transitions"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 24: Modern CSS Features",
  "difficulty": "advanced",
  "estimatedMinutes": 28
}
---
Modern CSS has absorbed many capabilities that once required preprocessors or JavaScript: native nesting, powerful selector functions, scroll snapping, subgrid, scroll-driven animations and view transitions. These features make stylesheets more expressive, but they should be used with an understanding of specificity, browser support and progressive enhancement.

## 24.1 Native CSS nesting

CSS nesting allows related selectors to be grouped together.

Traditional CSS:

```css
.card {
    padding: 20px;
}

.card h2 {
    font-size: 24px;
}

.card:hover {
    background: lightblue;
}
```

Modern nested CSS:

```css
.card {
    padding: 20px;

    & h2 {
        font-size: 24px;
    }

    &:hover {
        background: lightblue;
    }
}
```

The `&` represents the parent selector. `& h2` compiles conceptually to `.card h2`, and `&:hover` becomes `.card:hover`. Nesting keeps component styles together without a preprocessor, improves readability and reduces repetition of long parent selectors.

### How nesting works

Nested rules are resolved relative to their parent selector. The `&` is especially important when adding a compound selector such as `&:hover`, `&.is-active`, `&::before` or `& > li`. Without `&`, a nested element selector like `h2` inside `.card` is interpreted as a descendant selector `.card h2` in modern CSS nesting, but explicit `&` makes the relationship clearer. Keep nesting shallow to avoid overly specific selectors and difficult overrides.

## 24.2 :is()

`:is()` groups multiple selectors and matches any selector in its argument list.

```css
:is(h1, h2, h3) {
    color: #2563eb;
}
```

Equivalent to:

```css
h1,
h2,
h3 {
    color: #2563eb;
}
```

Its specificity is determined by the most specific selector in its argument list. That makes `:is()` concise, especially with long lists or forgiving selector lists, but it can unexpectedly raise specificity if one argument is much more specific than the others. If one selector in a forgiving list is invalid, the others still match.

## 24.3 :where()

`:where()` works similarly to `:is()` but always contributes zero specificity.

```css
:where(h1, h2, h3, p) {
    margin: 0;
}
```

This is useful for resets and easily overridden base styles. A component can later set `margin` on a heading with a simple class selector and win automatically because the `:where()` rule has no specificity. Use `:where()` for defaults and theming; use `:is()` when the grouped rule should carry normal selector specificity.

### Difference between :is() and :where()

| Feature | `:is()` | `:where()` |
| --- | --- | --- |
| Accepts a selector list | Yes | Yes |
| Specificity | Highest specificity in the list | Always zero |
| Typical use | Grouping selectors with normal priority | Resets and low-priority defaults |

## 24.4 :has()

`:has()` selects an element based on related elements matching a condition. It is often described as the “parent selector” because it lets a parent respond to its descendants.

```css
.card:has(img) {
    padding: 0;
}
```

Select a form containing an invalid input:

```css
.form-group:has(input:invalid) {
    border-color: red;
}
```

Select a label containing a checked checkbox:

```css
.option:has(input:checked) {
    background: #dbeafe;
    border-color: #2563eb;
}
```

In the interactive example, a card labeled “Select CSS course” contains a checked checkbox and therefore matches `.option:has(input:checked)`. Its background and border change. A second card whose checkbox is unchecked does not match the condition and remains unchanged; the parent does not receive the checked styles until its own input is checked.

`:has()` is useful for styling form rows, cards with media, navigation items with dropdowns, empty-state containers and selected option cards. It can be expensive on very complex DOM trees and dynamic pages, so scope it reasonably and test performance.

## 24.5 :not()

`:not()` selects elements that do not match a specified selector or selector list.

```css
button:not(.primary) {
    background: gray;
}
```

```css
input:not([type="checkbox"]) {
    width: 100%;
}
```

The first rule styles all buttons except primary buttons. The second makes text-like inputs full width while leaving checkboxes unaffected. Modern `:not()` accepts a selector list, such as `:not(.disabled, [aria-disabled="true"])`. Specificity is taken from the most specific selector in the argument list.

## 24.6 :focus-visible

`:focus-visible` applies styles when the browser determines that a visible focus indicator is appropriate, typically during keyboard navigation.

```css
button:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 4px;
}
```

This is especially important for keyboard navigation. Unlike `:focus`, it avoids showing strong outlines after ordinary mouse clicks in many browsers while preserving them for keyboard users. Do not remove focus outlines without replacing them with an equally visible `:focus-visible` style. The focus indicator must remain visible on every background and interactive element.

## 24.7 :focus-within

`:focus-within` selects an element when it or one of its descendants has focus.

```css
.form-group:focus-within {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}
```

This is useful for input groups, dropdown containers, search fields with icons and cards containing links or buttons. When a child input receives focus, the parent `.form-group` visually highlights, helping users see which control group is active. Ensure the highlight is not the only focus indication; the focused control itself still needs a visible focus style.

## 24.8 :nth-child()

`:nth-child()` selects elements according to their sibling position among all siblings.

```css
li:nth-child(2) {
    color: red;
}

li:nth-child(odd) {
    background: #f1f5f9;
}

li:nth-child(even) {
    background: #e2e8f0;
}
```

Every third element:

```css
li:nth-child(3n) {
    color: blue;
}
```

The interactive demo shows items numbered 1 through 15 and toggles between `odd`, `even`, `3n` and `2` modes. In `odd` mode, items 1, 3, 5 and so on highlight. In `even` mode, 2, 4, 6 and so on highlight. In `3n` mode, items 3, 6, 9, 12 and 15 highlight. The expression `an+b` lets you create repeating patterns; `2n+1` is equivalent to `odd`, and negative `n` values can select the first few items, such as `-n+3`.

### Important detail

`:nth-child()` counts all element siblings regardless of type. If a `<p>` is the second child but the first `<p>`, `p:nth-child(2)` matches it if it is truly the second element.

## 24.9 :nth-of-type()

`:nth-of-type()` selects elements based on their position among siblings of the same element type.

```html
<div>
    <h2>Heading</h2>
    <p>Paragraph 1</p>
    <p>Paragraph 2</p>
</div>
```

```css
p:nth-child(2) {
    color: red;
}

p:nth-of-type(2) {
    color: blue;
}
```

The first selector matches Paragraph 1. The second matches Paragraph 2. Paragraph 1 is the second child of the `<div>` but the first `<p>`. Paragraph 2 is the second element of type `<p>` among its siblings. Use `:nth-of-type()` when the element type should determine the count, and `:nth-child()` when the overall child position matters.

## 24.10 CSS scroll snapping

Scroll snapping makes scrolling stop at designated positions, creating predictable carousels and galleries.

```css
.carousel {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
}

.slide {
    flex: 0 0 85%;
    scroll-snap-align: center;
}
```

`scroll-snap-type: x mandatory` snaps along the horizontal axis and always settles on a snap point. `scroll-snap-align: center` aligns each slide's centre with the scrollport's centre. The demo carousel contains cards such as HTML, CSS, JavaScript and React; swiping or scrolling horizontally stops at each card instead of resting midway.

### How scroll snapping works

- `scroll-snap-type` on the scroll container defines axis (`x`, `y` or `both`) and strictness (`mandatory` or `proximity`).
- `scroll-snap-align` on items defines the alignment point (`start`, `center` or `end`).
- `proximity` snaps only when close to a snap point; `mandatory` always snaps but can feel restrictive if content is dense.
- Preserve native scrolling and keyboard access; avoid trapping scroll or hiding essential controls.

Applications include product carousels, course sliders and image galleries.

## 24.11 Scroll-driven animations

Scroll-driven animations connect animation progress to scrolling rather than only elapsed time.

```css
@keyframes progress {
    from {
        transform: scaleX(0);
    }

    to {
        transform: scaleX(1);
    }
}

.progress-bar {
    position: fixed;
    top: 0;
    width: 100%;
    height: 5px;
    background: blue;

    transform-origin: left;
    animation: progress linear both;
    animation-timeline: scroll();
}
```

`animation-timeline: scroll()` links the animation timeline to the nearest scroll container, so the scale of the progress bar reflects how far the page has been scrolled. Because there is no `animation-duration`, the scroll timeline supplies progress from 0% to 100%.

View-based animations:

```css
@keyframes reveal {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@supports (animation-timeline: view()) {
    .card {
        animation: reveal linear both;
        animation-timeline: view();
        animation-range: entry 0% cover 30%;
    }
}
```

`animation-timeline: view()` ties progress to an element's position within the viewport. `animation-range: entry 0% cover 30%` defines when the animation starts and finishes as the card enters and moves through the visible area. Use feature detection with `@supports` and provide a usable fallback for unsupported browsers. Reduced-motion users should receive static content without scroll-linked motion.

## 24.12 CSS Subgrid

Subgrid allows a nested grid to use its parent grid's tracks.

```css
.parent {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}

.child {
    display: grid;
    grid-column: span 3;
    grid-template-columns: subgrid;
}
```

The child spans all three parent columns and adopts those same column tracks. Its grandchildren can align to the parent's columns, which is useful for aligning headings, descriptions and buttons across multiple cards. For example, the demo shows course cards whose titles, descriptions and footers line up even when text lengths differ.

### Row subgrid

Subgrid works in both axes. `grid-template-rows: subgrid` lets nested items align to parent rows. It is especially helpful for card lists where every card's footer button should sit on the same horizontal line. Subgrid reduces wrapper hacks and keeps nested content aligned with the page grid.

## 24.13 View Transitions API

The View Transitions API helps animate changes between interface states.

```css
::view-transition-old(root) {
    animation: fade-out 200ms ease both;
}

::view-transition-new(root) {
    animation: fade-in 200ms ease both;
}

@keyframes fade-out {
    to {
        opacity: 0;
    }
}

@keyframes fade-in {
    from {
        opacity: 0;
    }
}
```

JavaScript integration:

```javascript
function updatePage() {
    document.body.classList.toggle("dark");
}

if (document.startViewTransition) {
    document.startViewTransition(updatePage);
} else {
    updatePage();
}
```

`document.startViewTransition()` captures the old and new states and animates between them using `::view-transition-old()` and `::view-transition-new()`. The fallback runs `updatePage()` immediately when the API is unsupported. Applications include theme switching, page transitions and product gallery navigation. Always keep the state change itself fast and accessible, and honor reduced-motion preferences by disabling view-transition animations where needed.

## Mini-Project: Modern Selectors & Scroll Snap Carousel

Build a course picker that uses modern selectors and a horizontally snapping course carousel.

### Requirements

- A `:where()` reset for heading/paragraph margins and a `:is()` grouping for headings.
- Selectable course cards using `.course-option:has(input:checked)`.
- A horizontal scroll-snap carousel with `scroll-snap-type: x mandatory` and `scroll-snap-align: center`.
- Focus-visible outlines and keyboard-operable checkboxes.
- Native nesting inside the component for state styles.
- A narrow-screen layout with no page-level horizontal overflow.

### HTML

```html
<main class="course-picker">
    <header class="picker-header">
        <p class="eyebrow">Phase 6 Practice</p>
        <h1>Choose your next CSS track</h1>
        <p>Select a card and swipe the carousel to compare topics.</p>
    </header>

    <section class="option-list" aria-label="Course options">
        <label class="course-option">
            <input type="checkbox" name="track" value="css" checked>
            <span class="option-title">Select CSS course</span>
            <span class="option-copy">Layouts, responsive design and modern selectors.</span>
        </label>

        <label class="course-option">
            <input type="checkbox" name="track" value="js">
            <span class="option-title">Select JavaScript course</span>
            <span class="option-copy">Functions, DOM events and async patterns.</span>
        </label>
    </section>

    <section class="carousel" aria-label="Topic cards">
        <article class="slide">
            <h2>HTML</h2>
            <p>Semantic structure and accessible forms.</p>
        </article>
        <article class="slide">
            <h2>CSS</h2>
            <p>Responsive layouts and visual effects.</p>
        </article>
        <article class="slide">
            <h2>JavaScript</h2>
            <p>Interactivity and browser APIs.</p>
        </article>
        <article class="slide">
            <h2>React</h2>
            <p>Components, state and composition.</p>
        </article>
    </section>
</main>
```

### CSS

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #f8fafc;
    color: #0f172a;
}

.course-picker {
    width: min(92%, 980px);
    margin-inline: auto;
    padding-block: clamp(24px, 5vw, 56px);
}

:where(h1, h2, p) {
    margin: 0;
}

:is(h1, h2) {
    line-height: 1.15;
}

.picker-header {
    display: grid;
    gap: 10px;
    margin-bottom: 24px;
}

.eyebrow {
    color: #2563eb;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.picker-header h1 {
    font-size: clamp(1.8rem, 5vw, 3rem);
}

.picker-header p:last-child {
    color: #475569;
    line-height: 1.6;
}

.option-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 16px;
    margin-bottom: 28px;
}

.course-option {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 6px 12px;
    padding: 18px;
    background: white;
    border: 2px solid #e2e8f0;
    border-radius: 16px;
    cursor: pointer;

    input {
        grid-row: span 2;
        width: 20px;
        height: 20px;
        margin-top: 2px;
    }

    .option-title {
        font-weight: 700;
    }

    .option-copy {
        color: #475569;
        font-size: 0.9rem;
        line-height: 1.5;
    }

    &:has(input:checked) {
        background: #dbeafe;
        border-color: #2563eb;
    }

    &:has(input:focus-visible) {
        outline: 3px solid #60a5fa;
        outline-offset: 3px;
    }
}

.carousel {
    display: flex;
    gap: 16px;
    padding-bottom: 12px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
}

.slide {
    flex: 0 0 85%;
    scroll-snap-align: center;
    padding: 28px;
    background: #0f172a;
    color: #f8fafc;
    border-radius: 20px;
}

.slide h2 {
    margin-bottom: 8px;
}

.slide p {
    color: #cbd5e1;
    line-height: 1.6;
}

@media (min-width: 720px) {
    .slide {
        flex-basis: 46%;
    }
}
```

### Acceptance checklist

- [ ] The checked course card is highlighted; unchecking it removes the highlight.
- [ ] Keyboard focus on a checkbox shows a visible outline on its card.
- [ ] Scrolling the carousel snaps each slide to the centre.
- [ ] The page itself does not scroll horizontally.
- [ ] Nested styles compile visually to the intended descendant and state selectors.
- [ ] The layout remains readable at 320px viewport width.

## Key Points to Remember

- Native nesting groups related selectors; `&` references the parent selector.
- `:is()` groups selectors and takes the highest specificity in its list.
- `:where()` groups selectors with zero specificity, ideal for resets.
- `:has()` selects an element based on descendants or related elements matching a condition.
- `:not()` excludes elements matching its selector list.
- `:focus-visible` shows keyboard-appropriate focus; never remove focus indication without a replacement.
- `:focus-within` highlights a container when it or a descendant is focused.
- `:nth-child()` counts all siblings; `:nth-of-type()` counts siblings of the same element type.
- Scroll snapping uses `scroll-snap-type` on the container and `scroll-snap-align` on items.
- Scroll-driven animations use `animation-timeline: scroll()` or `view()` plus `@supports` fallbacks.
- Subgrid lets a nested grid inherit parent tracks for cross-card alignment.
- View Transitions animate state changes through `::view-transition-*` pseudo-elements and `startViewTransition()`.
- Check browser support and provide progressive enhancement for newer features.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Using `:where()` for a rule that must override component styles | Use `:is()` or a class selector; `:where()` has zero specificity |
| Forgetting that `:is()` takes the highest argument specificity | Keep argument selectors similarly scoped or use `:where()` for low-priority defaults |
| Expecting `:has()` to select a previous sibling | `:has()` looks at descendants and relative selectors from the subject; plan DOM structure accordingly |
| Using `:nth-child()` when you mean same-type position | Use `:nth-of-type()` |
| Using `:nth-of-type()` when other elements affect position | Use `:nth-child()` or check DOM order |
| Setting `scroll-snap-type` on slides instead of the scroll container | Put snap type on the scrolling container and align on children |
| Using `scroll-snap-type: mandatory` with tall, dense content | Consider `proximity` so users are not forced to snap abruptly |
| Applying scroll-driven animations without a fallback | Wrap in `@supports (animation-timeline: ...)` and keep content visible by default |
| Calling `document.startViewTransition` without feature detection | Fall back to applying the state change directly |
| Removing all focus outlines | Style `:focus-visible` with a clear, high-contrast indicator instead |

## Practice Tasks

1. Rewrite three traditional component rules using native CSS nesting and `&`.
2. Rewrite a grouped heading rule with `:is()` and compare its specificity to `:where()`.
3. Create a reset using `:where()` and override one heading's margin with a class.
4. Build a form group that turns red when it `:has(input:invalid)`.
5. Create a selectable card using `.option:has(input:checked)`.
6. Style all buttons except `.primary` with `:not()`.
7. Build a focus-visible ring and a `:focus-within` highlight for a search field.
8. Create a 15-item list demonstrating `:nth-child(odd)`, `even` and `3n`.
9. Compare `p:nth-child(2)` and `p:nth-of-type(2)` in a heading-plus-paragraph structure.
10. Complete the Modern CSS Selectors & Scroll Snap Carousel mini project.

## Interview Questions

**1. What is native CSS nesting?**  
A modern CSS feature that lets you write related selectors inside a parent rule, using `&` to refer to the parent, without a preprocessor.

**2. What does `&` mean in nested CSS?**  
It represents the parent selector, allowing compound selectors such as `&:hover`, `&.active` or `&::before`.

**3. What is the difference between `:is()` and `:where()`?**  
Both accept selector lists, but `:is()` takes the highest specificity of its arguments while `:where()` always contributes zero specificity.

**4. What does `:has()` do?**  
It selects an element if any relative selector in its argument matches, such as `.card:has(img)` or `.form-group:has(input:invalid)`.

**5. What is the difference between `:nth-child()` and `:nth-of-type()`?**  
`:nth-child()` counts all element siblings; `:nth-of-type()` counts only siblings of the same element type.

**6. How do you create a scroll-snapping carousel?**  
Set `overflow-x: auto`, `scroll-snap-type: x mandatory` and a flex layout on the container, then give each slide a `flex-basis` and `scroll-snap-align: center`.

**7. What are scroll-driven animations?**  
Animations whose progress is linked to a scroll timeline using `animation-timeline: scroll()` or `view()` instead of elapsed time.

**8. What is CSS Subgrid?**  
A Grid feature that lets a nested grid inherit and align to its parent grid's tracks using `grid-template-columns: subgrid` or `grid-template-rows: subgrid`.

**9. What is the View Transitions API?**  
A browser API that captures old and new UI states and animates between them using `::view-transition-old()` and `::view-transition-new()` pseudo-elements, invoked with `document.startViewTransition()`.

**10. Why is progressive enhancement important with modern CSS features?**  
Support varies by browser and version. Use `@supports` and sensible fallbacks so layouts, content and interactions remain usable when a newer feature is unavailable.

## Quick Revision Checklist

- [ ] I can write clean native nested CSS with `&`.
- [ ] I can explain the specificity of `:is()` and `:where()`.
- [ ] I can use `:has()`, `:not()`, `:focus-visible` and `:focus-within`.
- [ ] I can distinguish `:nth-child()` and `:nth-of-type()`.
- [ ] I can build a scroll-snapping carousel.
- [ ] I can add scroll-driven animations with feature detection.
- [ ] I can use Subgrid for aligned card layouts.
- [ ] I understand the View Transitions API and its fallback pattern.
- [ ] I completed the Modern CSS Selectors & Scroll Snap Carousel mini project.
