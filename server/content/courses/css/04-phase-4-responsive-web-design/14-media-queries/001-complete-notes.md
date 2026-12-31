---
{
  "schemaVersion": 1,
  "id": "css-phase-4-responsive-design-media-queries-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 14: Media Queries — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 4",
    "Chapter 14",
    "Media Queries",
    "Breakpoints",
    "Mobile First"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 14: Media Queries",
  "difficulty": "intermediate",
  "estimatedMinutes": 18
}
---
Responsive web design lets a website adapt its layout, typography, images and components to different screen sizes and device capabilities. Media queries are the core CSS mechanism for applying styles conditionally based on viewport characteristics.

## 14.1 What is responsive web design?

Responsive web design is an approach that allows websites to adapt their layouts, typography, images and components according to different screen sizes and device capabilities. It combines flexible grids, fluid images/typography and media queries.

### Viewport meta tag

Always include the following inside the HTML head for responsive pages.

```html
<meta name="viewport"
      content="width=device-width, initial-scale=1.0">
```

Without an appropriate viewport declaration, mobile browsers may render pages using a wider virtual layout viewport (often around 980px wide) and then scale the page down. That makes text tiny and media queries based on device width behave unexpectedly. `width=device-width` matches the layout viewport to the device width, and `initial-scale=1.0` sets the initial zoom to 100%.

## 14.2 Mobile-first approach

Mobile-first design starts with styles for small screens and progressively adds styles for larger screens.

```css
.container {
    display: grid;
    grid-template-columns: 1fr;
}

@media (min-width: 768px) {
    .container {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 1024px) {
    .container {
        grid-template-columns: repeat(3, 1fr);
    }
}
```

Working principle:

| Screen width | Columns |
| --- | --- |
| 375px | 1       |
| 640px | 1       |
| 768px | 2       |
| 1024px | 3      |
| 1440px | 3      |

Mobile-first design is generally a good starting point for new responsive applications. Base styles are the simplest/smallest layout, then `min-width` queries layer on enhancements for larger viewports.

## 14.3 Desktop-first approach

Desktop-first design starts with larger-screen layouts and modifies them for smaller screens.

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 1023px) {
    .container {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 767px) {
    .container {
        grid-template-columns: 1fr;
    }
}
```

| Mobile-first                 | Desktop-first                              |
| ---------------------------- | ------------------------------------------ |
| Starts with mobile           | Starts with desktop                        |
| Uses mainly `min-width`      | Uses mainly `max-width`                    |
| Progressive enhancement      | Progressive simplification                 |
| Good for new responsive apps | Useful for adapting existing desktop sites |

With desktop-first CSS, narrow-screen rules must override wider rules, and cascade order matters. Mobile-first typically results in simpler, additive overrides.

## 14.4 @media syntax

```css
@media media-type and (condition) {
    /* CSS declarations */
}
```

Example:

```css
@media screen and (min-width: 768px) {
    body {
        font-size: 18px;
    }
}
```

Common media types:

| Type     | Purpose              |
| -------- | -------------------- |
| `all`    | All media types      |
| `screen` | Screen-based devices |
| `print`  | Printed documents    |

Print example:

```css
@media print {
    .navbar,
    .sidebar {
        display: none;
    }

    body {
        color: black;
        background: white;
    }
}
```

Print styles can hide navigation, remove decorative backgrounds and expose link URLs with `::after` where useful. The `all` type is the default when no media type is specified, so `@media (min-width: 768px)` is common.

## 14.5 Width-based breakpoints

Breakpoints are conditions at which the website layout changes.

| Label | Example width |
| --- | --- |
| Small mobile | 320px |
| Mobile | 480px |
| Large mobile | 640px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1280px |
| Large desktop | 1536px |

These are common example breakpoints, not mandatory device boundaries. Choose breakpoints based on when your content needs to change — add a breakpoint when a line becomes too long, cards become too cramped or navigation needs to wrap.

## 14.6 Height-based media queries

Media queries can also respond to viewport height.

```css
@media (max-height: 600px) {
    .hero {
        min-height: auto;
        padding-block: 30px;
    }
}
```

This is useful for short laptop screens and mobile landscape layouts where tall hero sections would push important content off screen. Height-based queries are often combined with width or orientation conditions.

## 14.7 Orientation media queries

Detects whether the viewport is wider or taller.

```css
@media (orientation: portrait) {
    .container {
        grid-template-columns: 1fr;
    }
}

@media (orientation: landscape) {
    .container {
        grid-template-columns: 1fr 1fr;
    }
}
```

`portrait` means the viewport height is greater than or equal to its width; `landscape` means width is greater than height. Orientation queries are useful for mobile landscape adjustments, though they should not replace content-first breakpoints.

## 14.8 Combining media queries

The `and` operator combines multiple conditions.

```css
@media (min-width: 768px)
       and (max-width: 1023px) {

    .sidebar {
        width: 180px;
    }
}
```

Modern range syntax:

```css
@media (768px <= width < 1024px) {
    .sidebar {
        width: 180px;
    }
}
```

A comma represents alternative queries (logical OR).

```css
@media (max-width: 600px),
       (max-height: 400px) {

    .header {
        padding: 10px;
    }
}
```

`not` negates an entire media query, and `only` can prevent older browsers from applying non-media-aware rules. Use range syntax only when your target browser support allows it.

## 14.9 Responsive navigation

```css
.nav-links {
    display: none;
}

.menu-button {
    display: block;
}

@media (min-width: 768px) {
    .nav-links {
        display: flex;
        gap: 24px;
    }

    .menu-button {
        display: none;
    }
}
```

JavaScript is commonly used to manage the mobile menu's open and closed states and accessibility attributes such as `aria-expanded` and `aria-controls`. When the menu is hidden visually, ensure it is not focusable unless open, and return focus appropriately when closing it.

### Static responsive layout reference

The interactive website simulator illustrates how a course dashboard changes across viewport widths. At `1280px` the desktop layout displays the brand, navigation links and profile area with a multi-column course grid. Dragging between `320`, `768`, `1024` and `1440` changes the scaled preview labels (Mobile, Tablet, Laptop, Desktop) and the number of columns. The simulator is a teaching illustration; real layouts depend on content and breakpoints rather than exact device widths.

| Preview width | Typical layout |
| --- | --- |
| 320px | Single-column mobile layout with compact navigation |
| 768px | Tablet/medium layout, often two columns |
| 1024px | Laptop layout, often three columns |
| 1440px | Desktop layout with wide container and three or more columns |

## Mini-Project: Mobile-First Course Landing Page

Build a landing page that is designed for small screens first, then enhanced at wider breakpoints.

### Requirements

- Include the responsive viewport meta tag.
- Use mobile-first CSS with `min-width` media queries.
- Show one feature column on mobile, two at 768px and three at 1024px.
- Hide the mobile menu button and reveal horizontal navigation from 768px upward.
- Add print styles that hide navigation and decorative backgrounds.
- Respect short-viewport and reduced-motion preferences where relevant.

### HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Learn With Suman — CSS Course</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="header">
        <a class="brand" href="/">LWS</a>
        <button class="menu-button" type="button" aria-expanded="false" aria-controls="primary-nav">
            Menu
        </button>
        <nav id="primary-nav" class="nav-links" aria-label="Primary">
            <a href="/">Home</a>
            <a href="/courses">Courses</a>
            <a href="/about">About</a>
            <a href="/profile">Profile</a>
        </nav>
    </header>

    <main class="page">
        <section class="hero">
            <h1>Learn CSS by building real layouts</h1>
            <p>Master typography, layout, responsive design and modern CSS.</p>
            <a class="cta" href="/courses/css">Start CSS Course</a>
        </section>

        <section class="features">
            <article class="feature">
                <h2>Mobile First</h2>
                <p>Start with simple styles for small screens.</p>
            </article>
            <article class="feature">
                <h2>Layout Systems</h2>
                <p>Use Flexbox and Grid with confidence.</p>
            </article>
            <article class="feature">
                <h2>Responsive Details</h2>
                <p>Adapt typography, images and components cleanly.</p>
            </article>
        </section>
    </main>
</body>
</html>
```

### CSS

```css
*,
*::before,
*::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    line-height: 1.6;
    color: #0f172a;
    background: #f8fafc;
}

.header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 16px 20px;
    background: #0f172a;
    color: white;
}

.brand {
    color: #60a5fa;
    font-size: 1.4rem;
    font-weight: 700;
    text-decoration: none;
}

.menu-button {
    padding: 8px 14px;
    border: 1px solid #475569;
    border-radius: 8px;
    background: transparent;
    color: white;
    font: inherit;
    cursor: pointer;
}

.menu-button:focus-visible,
.brand:focus-visible,
.nav-links a:focus-visible,
.cta:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 3px;
}

.nav-links {
    display: none;
    width: 100%;
    flex-direction: column;
    gap: 8px;
    padding-top: 8px;
}

.nav-links.is-open {
    display: flex;
}

.nav-links a {
    color: white;
    text-decoration: none;
    padding: 6px 0;
}

.page {
    width: min(100% - 32px, 1120px);
    margin-inline: auto;
    padding-block: 32px;
}

.hero {
    padding: 32px 20px;
    border-radius: 16px;
    background: linear-gradient(135deg, #dbeafe, #f8fafc);
}

.hero h1 {
    margin-top: 0;
    font-size: clamp(1.75rem, 6vw, 3rem);
    line-height: 1.15;
}

.cta {
    display: inline-block;
    padding: 12px 18px;
    border-radius: 10px;
    background: #2563eb;
    color: white;
    font-weight: 700;
    text-decoration: none;
}

.features {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: 24px;
}

.feature {
    padding: 20px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
}

@media (min-width: 768px) {
    .menu-button {
        display: none;
    }

    .nav-links {
        display: flex;
        width: auto;
        flex-direction: row;
        align-items: center;
        gap: 24px;
        padding-top: 0;
    }

    .features {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 1024px) {
    .features {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media (max-height: 600px) {
    .hero {
        padding-block: 20px;
    }
}

@media print {
    .header,
    .cta {
        display: none;
    }

    .page {
        width: 100%;
        padding: 0;
    }

    body {
        background: white;
        color: black;
    }

    .feature {
        border: 1px solid #999;
    }
}
```

A complete menu toggle would use a small JavaScript listener to toggle the `is-open` class and update `aria-expanded`. The CSS above already supports it and keeps the desktop navigation visible without JavaScript.

### Acceptance checklist

- [ ] The viewport meta tag is present in the head.
- [ ] The features grid goes from one column to two at 768px and three at 1024px.
- [ ] The navigation is hidden on small screens and horizontal from 768px upward.
- [ ] Print styles remove the header and call-to-action and set a white background.
- [ ] Focus indicators remain visible on links and buttons.

## Key Points to Remember

- Responsive web design adapts layout, typography, images and components to different screens and capabilities.
- Include `width=device-width, initial-scale=1.0` in the viewport meta tag.
- Mobile-first CSS starts with small-screen styles and adds enhancements with `min-width`.
- Desktop-first CSS starts with large-screen styles and simplifies with `max-width`.
- `@media` combines a media type and conditions; `and` joins conditions and a comma acts as OR.
- Breakpoints should follow content needs, not fixed devices.
- Height and orientation queries handle short screens and portrait/landscape layouts.
- Range syntax (`768px <= width < 1024px`) is a modern alternative to paired min/max conditions.
- Responsive navigation should manage focus and accessible expanded state when toggled.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Omitting the viewport meta tag and testing on mobile | Add the viewport meta tag and retest in device mode |
| Writing desktop-first overrides that fight mobile-first cascade order | Choose one approach and order min/max queries from small to large or vice versa consistently |
| Using device names as fixed breakpoint rules | Add breakpoints where the content actually breaks |
| Forgetting `screen and` vs print default | Remember `@media print` overrides screen styles, and omit media type when styles apply to all media |
| Writing overlapping min/max ranges incorrectly | Use non-overlapping bounds or modern range syntax |
| Hiding mobile menu links with `display: none` but leaving focus problems | Manage focus/`aria-expanded` and ensure hidden content is not focusable |
| Using JS only to toggle display with no accessible attributes | Update `aria-expanded`, handle Escape/focus and maintain keyboard usability |
| Relying on orientation instead of layout needs | Use orientation as a refinement alongside width/content breakpoints |

## Practice Tasks

1. Add a viewport meta tag to an HTML page and compare mobile rendering with and without it.
2. Build a three-column grid that becomes one, two and three columns using mobile-first queries.
3. Rebuild the same grid desktop-first and compare the CSS complexity.
4. Add a print stylesheet that hides navigation and removes page backgrounds.
5. Add a short-height media query for a hero section.
6. Create orientation-specific styles for a two-column card layout.
7. Use both `and` conditions and modern range syntax for a sidebar width.
8. Use a comma-separated query to apply compact header padding on narrow or short screens.
9. Build a responsive navigation pattern with accessible toggle attributes.
10. Complete the Mobile-First Course Landing Page mini project.

## Interview Questions

**1. What is responsive web design?**  
An approach that makes websites adapt to different screen sizes and device capabilities using flexible layouts, fluid media and media queries.

**2. Why is the viewport meta tag important?**  
It tells mobile browsers to use the device width as the layout viewport and set the initial zoom, which makes responsive CSS match the actual device dimensions.

**3. What is mobile-first design?**  
Starting with styles for small screens and progressively adding styles for larger screens using `min-width` media queries.

**4. Differentiate mobile-first and desktop-first design.**  
Mobile-first starts small and adds complexity upward with `min-width`; desktop-first starts large and simplifies downward with `max-width`.

**5. What is a breakpoint?**  
A viewport condition where the layout changes to suit content needs, such as when a card grid or navigation no longer fits.

**6. What are media queries?**  
CSS conditional rules that apply styles when media features such as width, height, orientation or media type match.

**7. How do you combine media queries?**  
Use `and` to require multiple conditions, commas for alternative matches (OR), and `not`/`only` modifiers as needed.

**8. What is the difference between `@media` and `@media screen`?**  
`@media` applies to all media by default; `@media screen` restricts the rules to screen media types.

**9. How do you write a print style?**  
Use `@media print` to override colors, hide navigation/decorations and optimize the page for paper output.

**10. What is a range syntax media query?**  
A modern form such as `@media (768px <= width < 1024px)` that expresses a min/max width range more compactly.

## Quick Revision Checklist

- [ ] I include the viewport meta tag in responsive pages.
- [ ] I can write mobile-first and desktop-first media queries.
- [ ] I can combine conditions with `and`, comma and range syntax.
- [ ] I can use width, height, orientation and print queries.
- [ ] I choose breakpoints based on content rather than specific devices.
- [ ] I can build responsive navigation with accessible state handling.
- [ ] I completed the Mobile-First Course Landing Page mini project.
