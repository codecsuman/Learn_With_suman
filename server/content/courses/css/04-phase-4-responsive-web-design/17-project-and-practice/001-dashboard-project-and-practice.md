---
{
  "schemaVersion": 1,
  "id": "css-phase-4-responsive-design-project-and-practice-dashboard-project-and-practice",
  "slug": "dashboard-project-and-practice",
  "title": "Phase 2–4: Complete Responsive Course Dashboard & Practice",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 2",
    "Phase 3",
    "Phase 4",
    "Responsive Design",
    "Dashboard",
    "Project",
    "Interview Questions",
    "Practice Exercises"
  ],
  "role": "lesson",
  "topicGroup": "Phase 2–4: Course Dashboard Project & Practice",
  "difficulty": "intermediate",
  "estimatedMinutes": 35
}
---
This workshop combines Phases 2–4 in one practical build. You will create a responsive course dashboard using typography, the box model, borders and shadows, positioning, Flexbox, Grid, media queries, fluid typography and modern responsive CSS. The article finishes with 19 practice exercises and 30 interview questions with answers.

## Project Overview: Complete Responsive Course Dashboard

The dashboard has:

- A sticky top header with a brand title and profile link.
- A sidebar navigation with Home, Courses, Revision, Favorites and Settings.
- A main area with a course statistics row and responsive course cards.
- A mobile layout with a single-column grid, a wrapping navigation row and fluid padding.
- A tablet/desktop layout from 768px with a 220px sidebar and a main column.
- A large desktop layout from 1280px with a 250px sidebar and wider main padding.
- Accessible focus indicators for interactive elements.

The course pages and profile links are static frontend links. Dynamic progress would require JavaScript or backend integration.

### HTML

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>Learn With Suman</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <header class="header">
        <h1>Learn With Suman</h1>
        <a href="/profile">Profile</a>
    </header>

    <div class="layout">

        <aside class="sidebar">
            <nav aria-label="Main navigation">
                <a href="/">Home</a>
                <a href="/courses">Courses</a>
                <a href="/revision">Revision</a>
                <a href="/favorites">Favorites</a>
                <a href="/settings">Settings</a>
            </nav>
        </aside>

        <main class="main">

            <h2>My Courses</h2>

            <section class="stats">

                <div class="stat-card">
                    <h3>12</h3>
                    <p>Total Courses</p>
                </div>

                <div class="stat-card">
                    <h3>8</h3>
                    <p>Completed</p>
                </div>

                <div class="stat-card">
                    <h3>4</h3>
                    <p>In Progress</p>
                </div>

            </section>

            <section class="courses">

                <article class="course-card">
                    <h3>HTML</h3>
                    <p>Learn website structure.</p>
                    <a href="/courses/html">Continue</a>
                </article>

                <article class="course-card">
                    <h3>CSS</h3>
                    <p>Learn modern web design.</p>
                    <a href="/courses/css">Continue</a>
                </article>

                <article class="course-card">
                    <h3>JavaScript</h3>
                    <p>Learn web programming.</p>
                    <a href="/courses/javascript">Continue</a>
                </article>

                <article class="course-card">
                    <h3>React</h3>
                    <p>Build modern applications.</p>
                    <a href="/courses/react">Continue</a>
                </article>

            </section>

        </main>

    </div>

</body>
</html>
```

### CSS

```css
/* 1. CSS Reset */

*,
*::before,
*::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #0f172a;
    color: #f1f5f9;
    line-height: 1.6;
}

/* 2. Typography */

h1,
h2,
h3,
p {
    margin: 0;
}

h1 {
    font-size: clamp(1.25rem, 3vw, 1.75rem);
}

h2 {
    font-size: clamp(1.5rem, 4vw, 2rem);
}

a {
    color: inherit;
    text-decoration: none;
}

/* 3. Header using Flexbox */

.header {
    position: sticky;
    top: 0;
    z-index: 100;

    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;

    padding: 16px 24px;
    background: #1e293b;
    border-bottom: 1px solid #334155;
}

/* 4. Main layout using Grid */

.layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-height: 100vh;
}

/* 5. Sidebar */

.sidebar {
    padding: 16px;
    background: #1e293b;
}

.sidebar nav {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.sidebar a {
    padding: 10px 14px;
    border-radius: 8px;
}

.sidebar a:hover {
    background: #334155;
}

/* 6. Main content */

.main {
    min-width: 0;
    padding: clamp(16px, 3vw, 32px);
}

/* 7. Statistics */

.stats {
    display: grid;

    grid-template-columns:
        repeat(auto-fit, minmax(min(100%, 150px), 1fr));

    gap: 16px;
    margin-block: 24px;
}

.stat-card {
    padding: 20px;
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 12px;
}

.stat-card h3 {
    font-size: 30px;
    color: #60a5fa;
}

.stat-card p {
    color: #cbd5e1;
}

/* 8. Responsive course cards */

.courses {
    display: grid;

    grid-template-columns:
        repeat(auto-fit, minmax(min(100%, 240px), 1fr));

    gap: 20px;
}

.course-card {
    display: flex;
    flex-direction: column;
    gap: 12px;

    padding: 24px;
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 16px;

    box-shadow: 0 8px 24px rgb(0 0 0 / 15%);
}

.course-card h3 {
    font-size: 22px;
    font-weight: 600;
}

.course-card p {
    color: #cbd5e1;
    line-height: 1.6;
}

.course-card a {
    margin-top: auto;
    padding: 12px;
    background: #2563eb;
    color: white;
    text-align: center;
    border-radius: 8px;
}

/* 9. Accessible focus indicators */

a:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 3px;
}

/* 10. Tablet and desktop layout */

@media (min-width: 768px) {

    .layout {
        grid-template-columns: 220px minmax(0, 1fr);
    }

    .sidebar nav {
        flex-direction: column;
    }

}

/* 11. Large desktop */

@media (min-width: 1280px) {

    .layout {
        grid-template-columns: 250px minmax(0, 1fr);
    }

    .main {
        padding: 40px;
    }

}
```

## How the Dashboard Works

| Part | Techniques used | Why it matters |
| --- | --- | --- |
| CSS reset | `box-sizing: border-box` on all elements and pseudo-elements | Widths and padding stay predictable across cards, navigation and form-like controls |
| Page typography | Base sans-serif font, unitless `line-height`, `clamp()` for `h1`/`h2`, zero margins on headings and paragraphs | Text scales smoothly and vertical rhythm is controlled explicitly |
| Sticky header | `position: sticky`, `top: 0`, `z-index: 100`, Flexbox with `justify-content: space-between` | Brand and profile stay visible while scrolling, with a layer above page content |
| Page layout | CSS Grid with `minmax(0, 1fr)` and a single mobile column | The page starts as a one-column mobile layout and prevents grid blowout |
| Sidebar | Flexible wrapping navigation on mobile; vertical flex column from 768px | Navigation remains usable on narrow screens and compact on desktop |
| Main area | `min-width: 0` and fluid `clamp()` padding | Prevents overflow in the grid column and adapts spacing to viewport width |
| Statistics cards | Auto-fit Grid with `minmax(min(100%, 150px), 1fr)` and block margin | Cards automatically wrap into available columns with consistent gaps |
| Course cards | Auto-fit Grid, Flexbox column, `margin-top: auto` on links, border, radius and shadow | Cards align visually, links sit at the bottom and the grid adapts without media queries |
| Focus indicators | `:focus-visible` with high-contrast outline and offset | Keyboard users can track focus on links and controls |
| Breakpoints | `@media (min-width: 768px)` and `@media (min-width: 1280px)` | Sidebar width and main padding increase in mobile-first layers |

### Responsive behavior check

| Viewport | Layout behavior |
| --- | --- |
| 320px | Single column; header wraps if needed; sidebar links wrap; stat and course cards stack in one column; fluid heading sizes stay within bounds |
| 768px | Two-column page grid with 220px sidebar; sidebar links stack vertically; stats and course cards fill multiple columns based on available width |
| 1024px | Two-column layout continues; card grids choose additional tracks as space permits |
| 1280px and above | Sidebar grows to 250px and main padding becomes 40px |

### Quality and accessibility notes

- The `h1` brand is inside the header and page sections use `h2` and `h3` in a logical order; for a production site, ensure only one main page heading and use a div/strong for the brand if another `h1` is added in main content.
- Navigation has an `aria-label`, and links have clear text labels.
- Focus outlines are visible and offset, and the outlined link remains usable with keyboard navigation.
- Color contrast is generally strong against the dark background, but verify the exact blue `#2563eb` link button text and focus ring contrast with a contrast checker before production use.
- The sidebar is not sticky in this example; it remains in normal grid flow. Chapter 10 explains how to add sticky behavior carefully.
- Because the layout is static HTML and CSS, course counts and progress are placeholders; integrate application data and routes when moving into React or backend development.

## Phase 2–4 Practice Exercises

Track your progress as you complete each exercise. Target: 19 of 19 completed.

### Phase 2 — Styling & Typography

- [ ] 1. Create a professional article using typography properties.
- [ ] 2. Design a product card using the CSS box model.
- [ ] 3. Create five different button styles.
- [ ] 4. Create a login form using borders, padding and shadows.
- [ ] 5. Demonstrate display, visibility and opacity differences.

### Phase 3 — Layout Mastery

- [ ] 6. Create a navigation bar using Flexbox.
- [ ] 7. Center an element horizontally and vertically using Flexbox.
- [ ] 8. Create a notification badge using absolute positioning.
- [ ] 9. Create a sticky website header.
- [ ] 10. Build a six-card product gallery using Grid.
- [ ] 11. Create a dashboard using `grid-template-areas`.
- [ ] 12. Wrap text around an image using float.

### Phase 4 — Responsive Design

- [ ] 13. Convert a desktop website into a responsive layout.
- [ ] 14. Create mobile, tablet and desktop breakpoints.
- [ ] 15. Build a responsive product grid using `auto-fit` and `minmax()`.
- [ ] 16. Create responsive typography using `clamp()`.
- [ ] 17. Create a responsive table with horizontal scrolling.
- [ ] 18. Build a reusable card using container queries.
- [ ] 19. Create a complete responsive portfolio layout.

### Self-check tips

| Exercise | Quick check |
| --- | --- |
| 1. Professional article | Font stack, readable line height, clear heading hierarchy and comfortable line length |
| 2. Product card | Predictable `border-box` sizing, image fit, spacing, border/shadow and button |
| 3. Five buttons | Primary, secondary, outline, ghost and danger styles with hover/focus/disabled states |
| 4. Login form | Labels, full-width fields, border-radius, subtle shadow, visible focus and touch-friendly controls |
| 5. Visibility demo | Show that `display: none` removes space, `visibility: hidden` keeps space and `opacity: 0` stays clickable |
| 6. Flex navbar | Brand, links and action aligned with `justify-content`, `align-items` and `gap` |
| 7. Center with Flexbox | Parent uses `display: flex`, `justify-content: center` and `align-items: center` with adequate height |
| 8. Notification badge | Parent is `position: relative`; badge is absolute at a corner with readable count/icon |
| 9. Sticky header | Header has `position: sticky`, `top: 0`, z-index and works inside the actual scroll container |
| 10. Six-card gallery | Grid displays six cards with `gap`, consistent tracks and responsive wrapping |
| 11. Grid areas dashboard | Named areas create a rectangular layout and stack cleanly on mobile |
| 12. Float article | Image floats left/right, text wraps, container contains float with `flow-root` or clearfix |
| 13. Responsive conversion | Mobile layout has no horizontal scroll and content remains readable |
| 14. Three breakpoints | Mobile, tablet and desktop layouts change at content-driven breakpoints |
| 15. Responsive grid | Cards use `repeat(auto-fit, minmax(min(100%, 250px), 1fr))` without overflow |
| 16. Responsive typography | Heading uses `clamp()` with a sensible minimum, preferred value and maximum |
| 17. Responsive table | Table sits in an `overflow-x: auto` wrapper with `min-width`; page does not scroll sideways |
| 18. Container query card | Card switches layout based on its wrapper width, not the viewport |
| 19. Portfolio layout | Responsive hero, projects, about, contact and accessible navigation on all screen sizes |

## Important Interview Questions — Phase 2 to Phase 4

**1. What is the CSS box model?**  
Every element is represented as a box with four layers: content, padding, border and margin. The content area holds text/images/children, padding adds inner space, border surrounds padding and margin adds outer space.

**2. What is the difference between padding and margin?**  
Padding is inside the border, shares the element background and cannot be negative. Margin is outside the border, is transparent, can be negative and can use `auto` for centering.

**3. Explain `content-box` and `border-box`.**  
With `content-box`, declared width/height apply only to content, so padding and border are added. With `border-box`, declared width/height include content, padding and border, making component sizing predictable.

**4. What is margin collapsing?**  
Adjoining vertical margins of block boxes in normal flow can combine, typically using the larger positive margin. Flex and Grid item margins do not collapse with each other.

**5. What is the difference between `em` and `rem`?**  
For font size, `em` is relative to the inherited font size, while `rem` is relative to the root font size. `rem` keeps sizing consistent across nested elements.

**6. Explain block, inline and inline-block.**  
Block elements start on a new line and accept width/height/vertical spacing. Inline elements flow in text and generally ignore width/height. Inline-block elements flow inline but accept dimensions and block-like spacing.

**7. Differentiate `display: none`, `visibility: hidden` and `opacity: 0`.**  
`display: none` removes the box from layout and accessibility; `visibility: hidden` hides it while preserving space and preventing clicks; `opacity: 0` makes it invisible while preserving space and usually still allowing clicks.

**8. What is the difference between border and outline?**  
A border affects layout dimensions, can be styled per side and follows border radius; an outline does not affect layout, surrounds all sides and supports `outline-offset`, making it useful for focus indicators.

**9. Explain the five CSS position values.**  
`static` is normal flow; `relative` offsets from the original position while preserving space; `absolute` is removed from flow and positioned against its containing block; `fixed` is usually positioned against the viewport; `sticky` stays in flow and pins at a scroll threshold within its scroll container.

**10. What is z-index?**  
A property that controls stacking order among elements within the same stacking context. Higher values paint above lower ones; its effect is bounded by ancestor stacking contexts.

**11. What is a stacking context?**  
An independent group of elements painted together as a unit. It is created by the root, positioned/flex/grid elements with non-auto z-index, opacity below 1, transforms, `isolation: isolate`, fixed/sticky positioning and other properties.

**12. What is Flexbox?**  
A one-dimensional layout system for arranging items in a row or column, distributing free space with flexibility and aligning items along main and cross axes.

**13. Differentiate `justify-content` and `align-items`.**  
`justify-content` distributes/aligns items along the main axis; `align-items` aligns items along the cross axis.

**14. Explain `align-items` and `align-content`.**  
`align-items` aligns items within each flex line; `align-content` distributes multiple flex lines along the cross axis when extra space exists in a wrapping container.

**15. Explain `flex-grow`, `flex-shrink` and `flex-basis`.**  
`flex-grow` is the factor for sharing positive free space, `flex-shrink` controls shrinking when space is insufficient and `flex-basis` sets the initial main-axis size before flexibility.

**16. What is CSS Grid?**  
A two-dimensional layout system that manages rows and columns simultaneously using tracks, lines, areas, spanning, gaps and flexible units.

**17. Differentiate Flexbox and Grid.**  
Flexbox is one-dimensional and content-driven for rows or columns; Grid is two-dimensional and track/layout-driven for rows and columns together. Flexbox suits components like navbars; Grid suits page layouts and dashboards.

**18. What is the `fr` unit?**  
A flexible length representing a fraction of available space in a grid container after gaps and inflexible track sizes are accounted for.

**19. Explain `auto-fit` and `auto-fill`.**  
Both fit repeated tracks into the container. `auto-fill` keeps empty tracks; `auto-fit` collapses empty repeated tracks so occupied tracks can expand to fill space.

**20. What is the `minmax()` function?**  
A grid function defining a track's minimum and maximum size, such as `minmax(150px, 1fr)` or `minmax(min(100%, 250px), 1fr)`.

**21. Explain float and clear.**  
`float` moves an element left or right so inline content wraps around it. `clear` moves an element below preceding floats on the left, right or both sides; modern layouts use Flexbox/Grid, while floats remain useful for text wrapping around images.

**22. What is responsive web design?**  
An approach that makes layouts, typography, images and components adapt to different screen sizes and device capabilities using flexible grids, fluid media and media/container queries.

**23. Differentiate mobile-first and desktop-first design.**  
Mobile-first starts with small-screen base styles and adds enhancements with `min-width` queries. Desktop-first starts with wide layouts and scales down using `max-width` rules.

**24. What are media queries and breakpoints?**  
Media queries are conditional CSS rules based on media features such as width, height, orientation or type. Breakpoints are the conditions/widths where layout styles change to fit content.

**25. Explain the `clamp()` function.**  
It returns a preferred value constrained between a minimum and maximum: `clamp(min, preferred, max)`. It is widely used for fluid typography and spacing, such as `font-size: clamp(1.5rem, 4vw, 3.5rem)`.

**26. Differentiate media queries and container queries.**  
Media queries respond to viewport/device characteristics; container queries respond to an ancestor container's size, allowing reusable components to adapt to their available space regardless of viewport width.

**27. What are CSS logical properties?**  
Properties that use inline/block axes rather than physical directions, such as `margin-inline`, `padding-block`, `inline-size` and `block-size`. They adapt to writing mode and direction, including RTL layouts.

**28. Explain `aspect-ratio`.**  
It defines a preferred width-to-height ratio for an element, such as `aspect-ratio: 16 / 9`, so the other dimension can be calculated when one is set.

**29. Differentiate `object-fit: cover` and `contain`.**  
`cover` fills the element box and may crop overflow; `contain` shows the entire replaced content and may leave empty space. `object-position` controls where cropped content sits.

**30. How do you create a responsive website without a CSS framework?**  
Use semantic HTML, a viewport meta tag, fluid containers, Flexbox/Grid, relative units, `clamp()`, responsive images with `max-width: 100%`/`srcset`, mobile-first media queries, container queries for components, accessible forms/tables/navigation and testing across real viewport sizes.

## Complete CSS Course Progress

| Phase | Chapters | Coverage after this workshop |
| --- | --- | --- |
| 1. CSS Fundamentals | 1–5 | Covered |
| 2. Styling & Typography | 6–9 | Covered |
| 3. Layout Mastery | 10–13 | Covered |
| 4. Responsive Design | 14–16 | Covered |
| 5. Effects & Animations | 17–20 | Pending |
| 6. Advanced CSS | 21–25 | Pending |
| 7. Professional CSS | 26–29 | Pending |
| 8. Practical Projects | 5 projects | Pending |

**Syllabus coverage**

**53.3%**

16 of 30 learning sections covered, including the practical-project section in the total.

After completing these three phases, you should be able to build responsive navbars, product cards, login pages, dashboards, course pages, portfolio websites and professional frontend layouts using pure CSS without depending on Bootstrap or Tailwind CSS.

**Next: Phase 5 – CSS Effects & Animations.**
