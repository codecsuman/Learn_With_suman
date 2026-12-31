---
{
  "schemaVersion": 1,
  "id": "css-phase-3-layout-mastery-css-grid-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 12: CSS Grid — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 3",
    "Chapter 12",
    "CSS Grid",
    "Grid Layout",
    "Responsive Grid"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 12: CSS Grid",
  "difficulty": "intermediate",
  "estimatedMinutes": 22
}
---
CSS Grid is a two-dimensional layout system that allows developers to control rows and columns simultaneously. It is particularly useful for dashboards, galleries, product listings and complex website layouts.

## 12.1 Grid container and grid items

```html
<div class="container">
    <div>1</div>
    <div>2</div>
    <div>3</div>
    <div>4</div>
    <div>5</div>
    <div>6</div>
</div>
```

```css
.container {
    display: grid;
}
```

The element with `display: grid` or `inline-grid` becomes a grid container. Its direct children become grid items and are placed into grid cells. Items do not overlap by default; the browser auto-places them into implicit rows and columns if no explicit placement is specified.

## 12.2 grid-template-columns

Defines the number and sizes of columns.

```css
.container {
    display: grid;
    grid-template-columns: 100px 200px 100px;
}
```

This creates three columns. The number of values defines how many explicit column tracks exist. You can also name lines, use percentages, `minmax()`, `repeat()` or the flexible `fr` unit.

## 12.3 grid-template-rows

Defines the sizes of explicit rows.

```css
.container {
    grid-template-rows: 100px 150px;
}
```

Items beyond the explicitly defined rows are placed into implicit rows created by the grid browser; their size can be controlled with `grid-auto-rows`. Using `minmax(100px, auto)` often works better than a fixed row height when content may grow.

## 12.4 The fr unit

The `fr` unit represents a fraction of available grid space.

```css
.container {
    grid-template-columns: 1fr 2fr 1fr;
}
```

If `800px` is available for the tracks and no sizing constraints interfere:

\[ 1fr = \frac{800}{1 + 2 + 1} = 200px \]

The columns become `200px`, `400px` and `200px`. `fr` distributes free space after gaps and inflexible track sizes are accounted for. Unlike percentages, `fr` tracks also share space when the grid container size changes, and `minmax(0, 1fr)` can be used to allow tracks to shrink below the minimum content size when needed.

## 12.5 Grid lines, tracks, cells and areas

| Term       | Meaning                                         |
| ---------- | ----------------------------------------------- |
| Grid line  | Boundary between tracks                         |
| Grid track | Space between adjacent grid lines               |
| Grid cell  | Intersection of a row and column                |
| Grid area  | Rectangular region containing one or more cells |
| Grid gap   | Space between tracks                            |

Grid lines are numbered starting at `1` from the start edge; negative line numbers count from the end. Tracks are the columns or rows themselves; cells are single row/column intersections, and areas group multiple cells into a named or spanning rectangle.

## 12.6 grid-column

Controls horizontal placement and spanning.

```css
.item {
    grid-column: 1 / 3;
}
```

The item starts at column line `1` and ends at column line `3`, occupying two columns. Alternative:

```css
.item {
    grid-column: span 2;
}
```

`span 2` makes the item span two column tracks from its auto-placed position. `grid-column` is a shorthand for `grid-column-start` and `grid-column-end`; the same pattern applies to rows.

## 12.7 grid-row

Controls vertical placement and spanning.

```css
.item {
    grid-row: 1 / 3;
}
```

The item starts at row line `1` and ends at row line `3`, occupying two rows. Spanning rows is useful for featured cards, sidebars and media panels that should cover multiple bands of content.

## 12.8 grid-area

Allows developers to assign named layout regions.

```css
.layout {
    display: grid;
    grid-template-columns: 220px 1fr;

    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";
}

.header {
    grid-area: header;
}

.sidebar {
    grid-area: sidebar;
}

.main {
    grid-area: main;
}

.footer {
    grid-area: footer;
}
```

Complete example:

```html
<div class="layout">
    <header class="header">Header</header>
    <aside class="sidebar">Sidebar</aside>
    <main class="main">Main Content</main>
    <footer class="footer">Footer</footer>
</div>
```

The visual result is a header spanning both columns, a sidebar beside the main content, and a footer spanning both columns. Repeating a name across cells creates a rectangular area; a dot (`.`) represents an empty cell. Every named area must form a rectangle.

## 12.9 gap

Defines spacing between grid tracks.

```css
.container {
    display: grid;
    gap: 20px;
}
```

Separate row and column spacing:

```css
row-gap: 10px;
column-gap: 20px;
```

`gap` adds space only between tracks, not around the outer edge. It reduces the space available to `fr` tracks but does not apply inside the tracks themselves.

## 12.10 repeat()

Simplifies repeated track declarations.

```css
grid-template-columns: repeat(4, 1fr);
```

Equivalent to:

```css
grid-template-columns: 1fr 1fr 1fr 1fr;
```

`repeat()` can repeat a track list, for example `repeat(2, 100px 1fr)`. It can also use auto-repetition with `auto-fit` or `auto-fill`. Use `repeat()` when the number of tracks is known or should be calculated automatically.

## 12.11 minmax()

Defines minimum and maximum grid track sizes.

```css
grid-template-columns:
    repeat(3, minmax(150px, 1fr));
```

Each track has a minimum size of `150px` and can expand using available fractional space. `minmax()` is often paired with `repeat()` and `auto-fit` to create responsive grids without media queries.

## 12.12 auto-fit and auto-fill

Both automatically calculate how many repeated tracks can fit into a grid container.

```css
grid-template-columns:
    repeat(auto-fit, minmax(100px, 1fr));
```

```css
grid-template-columns:
    repeat(auto-fill, minmax(100px, 1fr));
```

**auto-fill** creates as many tracks as fit, and empty tracks remain in the grid. If there are only two items in a wide container, the remaining empty tracks still consume space, so items stay at their track width.

**auto-fit** collapses empty repeated tracks to zero size, allowing the filled tracks to expand. With two items in the same container, the two occupied tracks stretch across the available space.

The difference is most visible when the number of items is smaller than the number of tracks that could fit. Both are useful; `auto-fit` is often chosen for card grids that should stretch to fill the row.

## 12.13 Responsive grid patterns

```css
.products {
    display: grid;

    grid-template-columns:
        repeat(auto-fit, minmax(min(100%, 250px), 1fr));

    gap: 20px;
}
```

This allows the number of columns to change automatically according to the available container width. `min(100%, 250px)` ensures the track minimum never exceeds the container width, preventing overflow on very narrow screens.

### Interactive CSS Grid playground reference

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: 65px;
    gap: 10px;
}
```

The first item spans two columns:

```css
.container > :first-child {
    grid-column: span 2;
}
```

In the playground, change the number of columns, gap and row height, and toggle the first item's two-column span to see how explicit tracks, auto rows and spanning interact.

## 12.14 Flexbox vs Grid

| Feature          | Flexbox              | Grid               |
| ---------------- | -------------------- | ------------------ |
| Dimension        | One-dimensional      | Two-dimensional    |
| Layout           | Row or column        | Rows and columns   |
| Main approach    | Flexible item sizing | Track-based sizing |
| Navigation bar   | Excellent            | Possible           |
| Dashboard        | Possible             | Excellent          |
| Product gallery  | Possible             | Excellent          |
| Button groups    | Excellent            | Possible           |
| Complex spanning | Limited              | Excellent          |

Professional developers frequently use Grid for the overall page layout and Flexbox inside individual components. They are complementary tools: Grid handles the two-dimensional structure, while Flexbox aligns content within a row or column.

## Mini-Project: Course Dashboard Grid

Build a dashboard shell with named areas and a responsive card row.

### Requirements

- Use `grid-template-areas` for header, sidebar, main and footer.
- Use a responsive auto-fit card grid inside the main area.
- Use `gap` instead of margins between cards.
- Ensure the first item spans two columns in a separate playground section or the stat card grid.
- Provide a narrow-screen layout where the sidebar stacks above the main content.

### HTML

```html
<div class="layout">
    <header class="header">Learn With Suman</header>
    <aside class="sidebar">
        <nav aria-label="Dashboard">
            <a href="/">Home</a>
            <a href="/courses">Courses</a>
            <a href="/settings">Settings</a>
        </nav>
    </aside>
    <main class="main">
        <h1>My Courses</h1>
        <section class="cards">
            <article class="card">HTML</article>
            <article class="card">CSS</article>
            <article class="card">JavaScript</article>
            <article class="card">React</article>
        </section>
    </main>
    <footer class="footer">© Learn With Suman</footer>
</div>
```

### CSS

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font: 16px/1.6 Arial, sans-serif;
    background: #f8fafc;
    color: #0f172a;
}

.layout {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-areas:
        "header"
        "sidebar"
        "main"
        "footer";
    min-height: 100vh;
}

.header {
    grid-area: header;
    padding: 16px 24px;
    background: #0f172a;
    color: white;
    font-weight: 700;
}

.sidebar {
    grid-area: sidebar;
    padding: 16px 24px;
    background: #e2e8f0;
}

.sidebar nav {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.sidebar a {
    color: #0f172a;
}

.main {
    grid-area: main;
    min-width: 0;
    padding: 24px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
    gap: 16px;
}

.card {
    display: grid;
    place-items: center;
    min-height: 110px;
    padding: 20px;
    background: white;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    font-weight: 700;
}

.footer {
    grid-area: footer;
    padding: 16px 24px;
    background: #0f172a;
    color: white;
}

@media (min-width: 768px) {
    .layout {
        grid-template-columns: 220px minmax(0, 1fr);
        grid-template-areas:
            "header header"
            "sidebar main"
            "footer footer";
    }

    .sidebar nav {
        flex-direction: column;
    }
}
```

### Acceptance checklist

- [ ] `grid-template-areas` creates header, sidebar, main and footer regions.
- [ ] The layout stacks cleanly on small screens and uses two columns from 768px upward.
- [ ] The card grid wraps automatically with `auto-fit` and `minmax()`.
- [ ] There is no horizontal overflow at 320px.
- [ ] `gap` is used consistently for grid spacing.

## Key Points to Remember

- CSS Grid is a two-dimensional layout system for rows and columns.
- `grid-template-columns` and `grid-template-rows` define explicit tracks.
- The `fr` unit distributes free space in fractional shares.
- Grid lines are numbered from 1; negative values count from the end.
- `grid-column` and `grid-row` place items on lines or span tracks.
- `grid-template-areas` names rectangular layout regions.
- `gap` spaces tracks without adding outer margins.
- `repeat()` reduces track declarations; `minmax()` sets minimum and maximum sizes.
- `auto-fit` collapses empty repeated tracks; `auto-fill` keeps them.
- Grid is best for two-dimensional page/dashboard layout; Flexbox excels in one-dimensional component layout.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Forgetting `display: grid` | Set `display: grid` on the container before using grid track properties |
| Confusing columns and rows with lines and tracks | Use line numbers for placement; tracks are the spaces between adjacent lines |
| Expecting `1fr` to ignore content minimums | Use `minmax(0, 1fr)` or `min-width: 0` on items when tracks should shrink below min-content |
| Creating a non-rectangular named area | Keep each `grid-template-areas` name forming a rectangle |
| Using `auto-fit` and expecting an empty column to remain | Use `auto-fill` to preserve empty tracks |
| Using `repeat(auto-fit, minmax(250px, 1fr))` and causing overflow on narrow screens | Use `minmax(min(100%, 250px), 1fr)` |
| Relying on fixed row heights for text cards | Use `minmax(100px, auto)` or `grid-auto-rows: minmax(100px, auto)` |
| Using Grid everywhere including simple button rows | Use Flexbox for simple one-dimensional alignment; combine both tools |

## Practice Tasks

1. Create a six-item grid with three explicit columns and two rows.
2. Use `grid-template-columns` with `1fr 2fr 1fr` and verify the 1:2:1 widths.
3. Place a featured card across two columns and two rows.
4. Build the header/sidebar/main/footer layout using `grid-template-areas`.
5. Use `repeat(4, 1fr)` and then replace it with a responsive `auto-fit` pattern.
6. Compare `auto-fit` and `auto-fill` with only two items in a wide container.
7. Create a product grid with `minmax(min(100%, 250px), 1fr)` and test at narrow widths.
8. Recreate the playground behavior with three columns, `grid-auto-rows: 65px`, gap and a two-column first item.
9. Build the Course Dashboard Grid mini project.
10. Explain when you would choose Flexbox versus Grid for three different UI components.

## Interview Questions

**1. What is CSS Grid?**  
A two-dimensional layout system that arranges items into rows and columns with track-based sizing and placement.

**2. What is the difference between Flexbox and Grid?**  
Flexbox is one-dimensional and focuses on distributing items along a single row or column; Grid is two-dimensional and manages rows and columns together with explicit tracks and areas.

**3. What is the `fr` unit?**  
A flexible unit representing a fraction of the available free space in the grid container after accounting for gaps and inflexible sizes.

**4. Explain grid lines, tracks, cells and areas.**  
Lines are boundaries; tracks are rows/columns between lines; cells are intersections of one row and one column; areas are rectangular regions of one or more cells.

**5. How do you make an item span two columns?**  
Use `grid-column: 1 / 3` to start at line 1 and end at line 3, or `grid-column: span 2`.

**6. What does `grid-area` do?**  
It assigns an item to a named grid area (or sets row/column placement in shorthand) defined with `grid-template-areas`.

**7. Explain `auto-fit` and `auto-fill`.**  
Both repeat as many tracks as fit; `auto-fill` keeps empty tracks, while `auto-fit` collapses empty repeated tracks so filled tracks can expand.

**8. What is `minmax()`?**  
A function that defines the minimum and maximum size of a grid track, such as `minmax(150px, 1fr)`.

**9. Why use `minmax(min(100%, 250px), 1fr)`?**  
It keeps cards at least 250px wide when space permits, but never forces a minimum larger than the container width, preventing horizontal overflow on small screens.

**10. How are Flexbox and Grid used together in professional layouts?**  
Grid often defines the overall page and dashboard structure, while Flexbox aligns components such as navigation items, card contents and toolbars inside grid areas.

## Quick Revision Checklist

- [ ] I can create a grid container and place items in tracks.
- [ ] I can use explicit columns, rows and `fr` units.
- [ ] I can span items with `grid-column` and `grid-row`.
- [ ] I can build a named page layout with `grid-template-areas`.
- [ ] I can use `repeat()`, `minmax()`, `auto-fit` and `auto-fill`.
- [ ] I can create a responsive product/card grid.
- [ ] I can explain when to use Grid versus Flexbox.
- [ ] I completed the Course Dashboard Grid mini project.
