---
{
  "schemaVersion": 1,
  "id": "css-phase-8-projects-practical-css-projects-project-4-admin-dashboard",
  "slug": "project-4-admin-dashboard",
  "title": "Project 4: Admin Dashboard",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 8",
    "Project 4",
    "Admin Dashboard",
    "CSS Grid",
    "Responsive Layout"
  ],
  "role": "lesson",
  "topicGroup": "Practical CSS Projects",
  "difficulty": "intermediate",
  "estimatedMinutes": 40
}
---
## Objective

Build a scalable admin interface with sidebar navigation, statistic cards, charts, tables and theme settings. The layout demonstrates mobile-first Grid areas, dynamic sidebar placement, fluid content padding and responsive analytics.

## Difficulty

**Intermediate to Advanced**

## Skill Focus

- CSS Grid `grid-template-areas`
- Mobile-first responsive layout with media queries
- RGB channel custom properties for themes
- `minmax(0, 1fr)` and `min-width: 0` to prevent overflow
- Auto-fitting statistic card grids
- Scalable admin navigation and theme foundations

## Required Sections and Features

- Header with dashboard title and brand area
- Sidebar navigation: Overview, Users, Orders, Analytics, Settings
- Summary statistic cards: Revenue **₹84K**, Users **1,284**, Orders **356**
- Monthly revenue and user analytics panels
- Recent orders table with sample orders:
  - `#1001` — ₹2,499 — Completed
  - `#1002` — ₹1,299 — Pending
  - `#1003` — ₹3,999 — Completed
- Theme settings foundation (light/dark token overrides)
- Responsive layout that stacks navigation above content on mobile and switches to a sidebar from 768px
- Wider analytics columns from 1200px

This is an illustrative dashboard with sample data. Real charts, API data, user management and persistent settings require React and a backend integration.

## Suggested Folder Structure

```plaintext
admin-dashboard/
├── index.html
├── style.css
└── assets/
    └── icons/
```

For a React implementation:

```plaintext
admin-dashboard/
├── src/
│   ├── components/
│   │   ├── Sidebar/
│   │   ├── Header/
│   │   ├── StatCard/
│   │   └── OrdersTable/
│   ├── styles/
│   │   ├── tokens.css
│   │   └── dashboard.css
│   └── App.jsx
```

## Preview Goal

A dark admin shell displays the title **Admin Dashboard**, a profile avatar marked **AD**, and sidebar links for Overview, Users, Orders, Analytics and Settings. The content area shows three summary cards, a monthly revenue chart panel, a user analytics panel and a recent orders table. On mobile the sidebar appears as a wrapping link row above the content; at 768px it becomes a 240px left column.

## HTML

```html
<div class="dashboard">
    <header class="header">
        <h1>Admin Dashboard</h1>
    </header>

    <aside class="sidebar">
        <nav>
            <a href="#">Overview</a>
            <a href="#">Users</a>
            <a href="#">Orders</a>
            <a href="#">Settings</a>
        </nav>
    </aside>

    <main class="content">
        <section class="stats">
            <article class="card">Revenue</article>
            <article class="card">Users</article>
            <article class="card">Orders</article>
        </section>

        <section class="analytics">
            <article class="card">Revenue Chart</article>
            <article class="card">User Analytics</article>
        </section>
    </main>
</div>
```

## CSS

```css
:root {
    --bg: 18 18 18;
    --surface: 30 31 35;
    --sidebar: 23 24 28;
    --text: 241 245 249;
    --border: 57 57 57;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: rgb(var(--bg));
    color: rgb(var(--text));
}

.dashboard {
    display: grid;
    min-height: 100dvh;

    grid-template-columns: minmax(0, 1fr);

    grid-template-areas:
        "header"
        "sidebar"
        "content";
}

.header {
    grid-area: header;
    padding: 20px;
    background: rgb(var(--surface));
    border-bottom: 1px solid rgb(var(--border));
}

.sidebar {
    grid-area: sidebar;
    padding: 20px;
    background: rgb(var(--sidebar));
}

.sidebar nav {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.sidebar a {
    padding: 12px;
    color: inherit;
    text-decoration: none;
    border-radius: 8px;
}

.sidebar a:hover {
    background: rgb(255 255 255 / 8%);
}

.content {
    grid-area: content;
    padding: clamp(16px, 3vw, 32px);
    min-width: 0;
}

.stats {
    display: grid;
    grid-template-columns:
        repeat(auto-fit, minmax(min(100%, 180px), 1fr));
    gap: 20px;
}

.card {
    background: rgb(var(--surface));
    padding: 24px;
    border: 1px solid rgb(var(--border));
    border-radius: 14px;
}

.analytics {
    display: grid;
    gap: 20px;
    margin-top: 24px;
}

@media (min-width: 768px) {
    .dashboard {
        grid-template-columns: 240px minmax(0, 1fr);
        grid-template-rows: auto 1fr;

        grid-template-areas:
            "header header"
            "sidebar content";
    }

    .sidebar nav {
        flex-direction: column;
    }
}

@media (min-width: 1200px) {
    .analytics {
        grid-template-columns: 2fr 1fr;
    }
}
```

## How It Works

- `:root` defines theme tokens as space-separated RGB channels, consumed with `rgb(var(--surface))` so surfaces, borders and text stay consistent.
- `.dashboard` is a Grid with named areas. The mobile layout stacks `header`, `sidebar` and `content` vertically in one column.
- On mobile the sidebar navigation uses Flexbox with wrapping links, turning a conventional sidebar into a usable horizontal navigation strip.
- At 768px the dashboard becomes a two-column grid with a 240px sidebar and a flexible content column, and the `grid-template-areas` string places header across both columns, sidebar on the left and content on the right.
- `.content` uses `min-width: 0` so wide tables or charts can shrink instead of forcing the grid column to overflow. Padding uses `clamp(16px, 3vw, 32px)` for fluid spacing.
- Statistic cards auto-fit using `repeat(auto-fit, minmax(min(100%, 180px), 1fr))`, which stacks on narrow screens and distributes across available width.
- At 1200px the analytics section becomes a `2fr 1fr` grid, giving charts more room than the secondary panel.

## Responsive Behaviour

| Viewport | Expected behaviour |
| --- | --- |
| 320px | Header, sidebar link row and content stack; stat cards form one column; content padding stays compact; no horizontal scroll |
| 600px | Statistic cards can form two columns as space allows |
| 768px and above | 240px left sidebar with vertical navigation; header spans the top; content fills remaining width |
| 1200px and above | Analytics panels split into a 2:1 ratio |
| Wide tables/charts | `min-width: 0` on content lets children scroll internally instead of widening the page |

## Accessibility Checklist

- [ ] Use semantic landmarks: `header`, `nav`, `main` and `aside` with an accessible navigation label.
- [ ] Keep one logical page `<h1>` and use section headings for stats, analytics and orders.
- [ ] Give navigation links clear text and mark the current page with `aria-current="page"` in a complete implementation.
- [ ] Ensure sidebar links, buttons and table controls have visible `:focus-visible` styles.
- [ ] Use `<table>` with `<caption>`, `<thead>`, `<th scope="col">` for the recent orders table.
- [ ] Do not rely on color alone for order statuses such as Completed and Pending; include text labels or icons.
- [ ] Verify contrast of muted text and hover backgrounds in the dark theme.
- [ ] Make charts accessible with summaries or data tables; do not communicate data only through color or canvas graphics.
- [ ] Ensure theme switching preserves readable contrast and respects user preferences.

## Validation Checklist

- [ ] Grid areas render correctly at 320px, 768px and 1200px.
- [ ] Sidebar navigation wraps neatly on mobile and becomes a vertical column on tablet/desktop.
- [ ] Statistic cards wrap without overflow at every width.
- [ ] Recent orders table remains usable; horizontal scrolling is contained if the table is wide.
- [ ] All sample figures and order rows match the supplied content.
- [ ] Header and content do not overlap the sidebar.
- [ ] Keyboard focus is visible on every link and interactive element.
- [ ] No horizontal page scroll appears at 320px.

## Deliverables

1. Responsive admin dashboard shell with header, sidebar navigation, stat cards, analytics panels and orders table.
2. A populated recent orders table with the sample data and status labels.
3. Theme tokens in `:root` and a documented dark/light override strategy.
4. Notes identifying which pieces are static sample data and what React/backend integration is needed next.
5. A brief accessibility review covering landmarks, focus states, table semantics and chart alternatives.

## Extension Challenge

This layout can also serve as a foundation for your learning platform's admin interface. Add real charts, API data, user management and persistent settings using React and your backend.

Suggested steps:

1. Add a profile avatar marked **AD**, a notification area and a mobile menu toggle that controls the sidebar.
2. Create a light theme by overriding the RGB tokens under a `.light` class or `data-theme` attribute.
3. Build accessible bar/line charts with labelled summaries and optional data tables.
4. Replace static order rows with API data, loading skeletons and empty/error states.
5. Add a Settings route with saved preferences and keyboard-accessible form controls.

## Key Points to Remember

- `grid-template-areas` makes page-level admin layouts readable and easy to rearrange at breakpoints.
- Mobile-first CSS starts with stacked areas and adds the sidebar columns at 768px.
- `minmax(0, 1fr)` and `min-width: 0` prevent grid and flex children from overflowing.
- Auto-fit `minmax()` grids make stat cards responsive without media queries.
- RGB channel tokens enable consistent themes and alpha overlays.
- Fluid padding with `clamp()` adapts spacing smoothly.
- Sample dashboard data is illustrative; real administration needs accessible charts, API states and persistent settings.
