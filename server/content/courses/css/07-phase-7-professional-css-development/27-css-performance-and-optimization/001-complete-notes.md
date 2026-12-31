---
{
  "schemaVersion": 1,
  "id": "css-phase-7-professional-css-performance-and-optimization-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 27: CSS Performance & Optimization — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 7",
    "Chapter 27",
    "Performance",
    "Reflow",
    "Repaint",
    "Critical CSS"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 27: CSS Performance & Optimization",
  "difficulty": "advanced",
  "estimatedMinutes": 22
}
---
CSS performance affects how quickly a page renders and how smoothly it responds. Understanding the browser rendering pipeline helps you choose efficient properties, reduce unused styles, deliver smaller files and debug rendering work in DevTools.

## 27.1 Browser rendering process

The browser converts HTML and CSS into visible content through several stages.

| Stage | Function |
| --- | --- |
| DOM | Represents HTML structure |
| CSSOM | Represents CSS rules |
| Render tree | Combines relevant structure and styles |
| Layout | Calculates sizes and positions |
| Paint | Draws visual details |
| Compositing | Combines rendered layers |

### How the pipeline works

1. The browser parses HTML into the DOM and CSS into the CSSOM.
2. It combines DOM nodes and computed styles into a render tree, skipping elements that do not generate boxes.
3. Layout calculates geometry: widths, heights and positions.
4. Paint fills in pixels for backgrounds, borders, text, shadows and images.
5. Compositing combines painted layers into the final image on screen.

A change near the top of this pipeline costs more than a change near the bottom. Changing layout properties forces layout and paint; changing a property handled during compositing can be much cheaper.

### Practical application

This pipeline explains why animating `transform` and `opacity` is generally smoother than animating `width`, `height`, `top` or `margin`. It also explains why large blur filters, complicated selectors and huge unused stylesheets can slow down rendering.

## 27.2 Reflow and repaint

**Reflow**, also called layout, recalculates element geometry when layout-affecting properties change.

Examples include `width`, `height`, `margin`, `padding` and `font-size`.

**Repaint** updates visual appearance without necessarily recalculating layout.

Examples include `color`, `background-color` and `box-shadow`.

### Reflow vs repaint

| Change | Layout needed? | Paint needed? | Typical cost |
| --- | --- | --- | --- |
| `width`, `height`, `margin`, `padding`, `font-size` | Yes | Yes | Higher |
| `color`, `background-color`, `box-shadow` | Usually no | Yes | Moderate |
| `transform`, `opacity` | No | Often composited | Lower for animations |

Reflow can cascade to descendants and siblings because changing one element's size can move everything after it. Reading layout properties such as `offsetWidth` or `getBoundingClientRect()` in JavaScript immediately after writing styles can force synchronous layout. Batch reads and writes when possible.

### Practical guidance

- Animate `transform` and `opacity` for movement and fades.
- Avoid repeatedly changing layout properties in scroll or resize handlers.
- Use `contain` carefully on large independent regions when appropriate.
- Do not use layout-triggering properties in looping animations unless unavoidable.

## 27.3 Optimizing animations

Less efficient for many movement animations:

```css
@keyframes move {
    from {
        left: 0;
    }

    to {
        left: 200px;
    }
}
```

Often more efficient:

```css
@keyframes move {
    from {
        transform: translateX(0);
    }

    to {
        transform: translateX(200px);
    }
}
```

| Property | Typical rendering cost |
| --- | --- |
| `transform` | Often compositing |
| `opacity` | Often compositing |
| `background-color` | Paint |
| `box-shadow` | Paint |
| `width` | Layout and paint |
| `height` | Layout and paint |
| `margin` | Layout and paint |

Actual rendering behavior depends on the browser and surrounding styles. `transform` and `opacity` can often be promoted to their own compositor layer, avoiding layout and sometimes paint on every frame. Animating `left` changes layout and forces the browser to recalculate positions.

### Caveats

- `transform` still creates a containing block and stacking context that can affect descendants.
- Too many promoted layers can consume memory.
- `will-change` should be used sparingly (see 27.8).
- Always test on lower-powered devices and with DevTools Performance.

## 27.4 Removing unused CSS

Unused styles increase stylesheet size and can slow down parsing and matching.

Methods include:

- Chrome DevTools **Coverage** panel to inspect used and unused bytes.
- Production build optimization such as tree-shaking, PurgeCSS or framework source detection.
- Removing unused components and dead stylesheets.
- Using framework source detection correctly so classes in dynamic content are preserved.

Avoid deleting classes that are generated dynamically unless your build system accounts for them. For example, string concatenation such as `"btn-" + color` can be invisible to static scanners. Review coverage after interacting with the page, because styles used only in modals, dropdowns or error states are not covered on initial load.

## 27.5 CSS minification

Original CSS:

```css
.button {
    background-color: blue;
    color: white;
    padding: 10px;
}
```

Minified CSS:

```css
.button{background-color:blue;color:white;padding:10px}
```

Minification removes unnecessary whitespace and other redundant syntax. It reduces transfer size and parsing work. Vite and similar production build tools can automate this process. Do not hand-edit minified files in source control; generate them during the production build.

### Other size optimizations

- Remove unused rules and duplicate declarations.
- Prefer modern color and shorthand syntax where appropriate.
- Split large stylesheets by route or component so pages load only what they need.
- Enable compression such as Brotli or gzip on the server or CDN.

## 27.6 CSS caching

Browsers can cache stylesheet files to avoid downloading them on every page visit.

Production builds often generate filenames such as:

```plaintext
index-B7X82K.css
```

When the file content changes, its generated filename changes. This enables effective cache invalidation. The browser can keep the old file cached for a long time, while the new HTML references the new hashed filename after a deployment. Configure long-lived cache headers for hashed assets and no-cache or short caching for HTML entry documents.

### Practical guidance

- Use content hashes in production asset filenames.
- Serve hashed assets with long `Cache-Control: max-age=31536000, immutable` headers.
- Keep HTML uncached or revalidated so users discover new asset names.
- Avoid renaming assets without changing content if you rely on long-term caching.

## 27.7 Critical CSS

Critical CSS contains styles required to render important initial viewport content.

```html
<head>
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
        }

        .header {
            background: #0f172a;
            color: white;
        }
    </style>

    <link rel="stylesheet" href="style.css">
</head>
```

Inlining critical CSS helps the initial viewport render without waiting for the full external stylesheet. It is often combined with preloading or asynchronously loading the remaining CSS. Critical CSS can improve initial rendering when implemented with an appropriate strategy for loading noncritical styles.

### Trade-offs and workflow

- Extract only above-the-fold styles; inlining the entire stylesheet duplicates bytes and delays HTML parsing.
- Keep critical CSS small and regenerate it when the page structure changes.
- Load the full stylesheet without blocking render where appropriate, while avoiding a flash of unstyled content.
- Be careful with dynamic themes and user preference backgrounds; ensure critical inline styles do not bypass accessibility or theme tokens.

## 27.8 will-change

`will-change` provides the browser with a hint that a property may change.

```css
.animated-element {
    will-change: transform;
}
```

The browser may use this hint to prepare optimizations such as compositor layers before an animation begins. Do not apply it to every element. Excessive use can increase memory consumption and rendering complexity.

### Best practices

- Apply `will-change` only to elements that will actually animate frequently.
- Add it shortly before an interaction or animation and consider removing it afterward.
- Prefer `transform` and `opacity` hints instead of layout properties.
- Do not use `will-change` as a substitute for optimizing expensive styles.
- Respect `prefers-reduced-motion`; if animation is disabled, the hint is usually unnecessary.

## 27.9 Debugging performance

Useful Chrome DevTools panels:

| Panel | Purpose |
| --- | --- |
| Elements | Inspect styles and layout |
| Performance | Analyze rendering work |
| Network | Check stylesheet loading |
| Coverage | Identify unused CSS |
| Rendering | Inspect paint and rendering behavior |
| Lighthouse | Audit performance and accessibility |

### Suggested debugging workflow

1. Open DevTools and record a **Performance** trace while reproducing the interaction or animation.
2. Inspect the main thread for long tasks, style recalculation, layout, paint and composite work.
3. Use **Rendering** to enable Paint Flashing and Layer Borders to see what repaints or becomes a layer.
4. Use **Coverage** to find unused CSS on initial load and after interactions.
5. Check **Network** for stylesheet size, caching headers and render-blocking requests.
6. Run **Lighthouse** for an overview, then verify findings manually.
7. Fix the largest bottleneck first and re-measure; do not optimize by guesswork.

### Real-world checklist

- Use `transform` and `opacity` for frequent animation.
- Avoid animating layout properties.
- Limit heavy blur, backdrop filters and large shadows.
- Remove unused CSS and minify production builds.
- Hash and cache assets correctly.
- Inline only truly critical CSS.
- Use `will-change` sparingly.
- Test on representative mobile hardware and throttled network conditions.

## Mini-Project: Performance-Friendly Animated Course Card

Build a course card whose hover and entrance effects use only compositor-friendly properties and demonstrate performance checks.

### Requirements

- Entrance animation using `opacity` and `transform` only.
- Hover lift using `transform: translateY()` and a shadow change with a short transition.
- No animated `width`, `height`, `margin`, `padding` or `left`/`top`.
- `will-change: transform` applied only during hover via a focused rule where useful, or omitted with a comment explaining the choice.
- `prefers-reduced-motion` support that removes animation and transforms.
- A documented DevTools check list for Performance and Coverage.

### HTML

```html
<main class="catalog">
    <h1 class="catalog__title">Performance-Friendly Cards</h1>

    <section class="catalog__grid" aria-label="Sample courses">
        <article class="perf-card">
            <p class="perf-card__eyebrow">CSS</p>
            <h2 class="perf-card__title">Transitions & Transforms</h2>
            <p class="perf-card__copy">Animate opacity and transform for smooth rendering.</p>
            <a class="perf-card__link" href="#transitions">Open lesson</a>
        </article>

        <article class="perf-card">
            <p class="perf-card__eyebrow">CSS</p>
            <h2 class="perf-card__title">Rendering Pipeline</h2>
            <p class="perf-card__copy">Understand layout, paint and compositing costs.</p>
            <a class="perf-card__link" href="#rendering">Open lesson</a>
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
    min-height: 100vh;
    padding: clamp(20px, 5vw, 56px);
    font-family: Arial, sans-serif;
    background: #f8fafc;
    color: #0f172a;
}

.catalog {
    width: min(100%, 900px);
    margin-inline: auto;
}

.catalog__title {
    margin: 0 0 24px;
    font-size: clamp(1.8rem, 4vw, 2.8rem);
}

.catalog__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
    gap: 20px;
}

.perf-card {
    padding: 24px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    opacity: 0;
    transform: translateY(16px);
    animation: card-in 480ms ease-out forwards;
}

.perf-card:nth-child(2) {
    animation-delay: 90ms;
}

.perf-card:hover {
    will-change: transform;
    transform: translateY(-6px);
}

.perf-card:hover,
.perf-card:focus-within {
    box-shadow: 0 14px 30px rgb(15 23 42 / 12%);
}

.perf-card__eyebrow {
    margin: 0 0 8px;
    color: #1d4ed8;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.perf-card__title {
    margin: 0 0 8px;
    font-size: 1.2rem;
}

.perf-card__copy {
    margin: 0 0 18px;
    color: #475569;
    line-height: 1.6;
}

.perf-card__link {
    color: #1d4ed8;
    font-weight: 700;
}

.perf-card__link:focus-visible {
    outline: 3px solid #1d4ed8;
    outline-offset: 3px;
}

@keyframes card-in {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .perf-card {
        opacity: 1;
        transform: none;
        animation: none;
    }

    .perf-card:hover {
        will-change: auto;
        transform: none;
    }
}
```

### Acceptance checklist

- [ ] Entrance and hover motion affect only `opacity` and `transform`.
- [ ] Shadow styling does not trigger layout shifts.
- [ ] Reduced-motion mode shows cards immediately without transforms.
- [ ] DevTools Performance recording shows no repeated layout thrashing during hover.
- [ ] Coverage panel review identifies no obviously unused major rule blocks.
- [ ] Links have visible keyboard focus.

## Key Points to Remember

- The rendering pipeline runs DOM → CSSOM → render tree → layout → paint → compositing.
- Reflow (layout) recalculates geometry when properties like `width`, `height`, `margin`, `padding` or `font-size` change.
- Repaint redraws pixels when visual properties like `color`, `background-color` or `box-shadow` change.
- Animating `transform` and `opacity` is typically cheaper than animating layout properties.
- Remove unused CSS using Coverage and production tooling while preserving dynamically generated classes.
- Minification strips redundant syntax in production builds.
- Content-hashed filenames enable long-term caching and safe cache invalidation.
- Critical CSS inlines above-the-fold styles only; avoid inlining the whole stylesheet.
- Use `will-change` sparingly and only for properties that will genuinely animate.
- DevTools Elements, Performance, Network, Coverage, Rendering and Lighthouse each answer different performance questions.
- Always measure before and after optimizing.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Animating `left`, `top`, `width` or `height` for frequent motion | Animate `transform` and `opacity` instead |
| Applying `will-change` to every card or element | Limit it to elements that actually animate and remove hints when not needed |
| Deleting classes flagged as unused without checking dynamic generation | Search source and framework config; account for runtime class names |
| Inlining the entire stylesheet as "critical CSS" | Inline only small above-the-fold rules and load the rest separately |
| Assuming browser caching works without hashed filenames | Add content hashes and configure cache headers deliberately |
| Measuring only on a fast desktop and local network | Test with CPU and network throttling and on lower-powered devices |
| Treating Lighthouse score as the only truth | Use Lighthouse as a guide and confirm bottlenecks with Performance traces |
| Using heavy blur/backdrop filters on large animated regions | Reduce effect area or use static backdrops where possible |
| Forgetting reduced-motion users when removing animations | Keep content visible and useful without motion |

## Practice Tasks

1. List the six stages of the browser rendering pipeline and what each does.
2. Classify `width`, `color`, `transform`, `box-shadow` and `font-size` as layout, paint or composite work.
3. Rewrite a `left`-based animation using `transform: translateX()`.
4. Record a DevTools Performance trace while hovering a card and identify style/layout/paint events.
5. Use the Coverage panel to inspect unused CSS on a page you built.
6. Minify a small stylesheet with a production build and compare sizes.
7. Explain how a hashed filename such as `index-B7X82K.css` enables caching.
8. Inspect a page's `<head>` and identify which styles could be critical CSS.
9. Test a `will-change: transform` hover animation and remove the hint to compare.
10. Complete the Performance-Friendly Animated Course Card mini project.

## Interview Questions

**1. What are the main stages of browser rendering?**  
DOM construction, CSSOM construction, render tree creation, layout, paint and compositing.

**2. What is reflow?**  
Reflow, or layout, is the recalculation of element sizes and positions when layout-affecting properties or DOM changes occur.

**3. What is repaint?**  
Repaint is redrawing pixels for visual changes, such as color, background or shadow, without necessarily recalculating layout.

**4. Why are `transform` and `opacity` recommended for animations?**  
They can often be handled during compositing without triggering layout or paint each frame, making animations smoother.

**5. Which properties commonly trigger layout?**  
`width`, `height`, `margin`, `padding`, `font-size`, `top`, `left` and similar geometry-affecting properties.

**6. How do you find unused CSS?**  
Use Chrome DevTools Coverage, production build analysis and framework tooling, while checking dynamic classes that static scans may miss.

**7. What is CSS minification?**  
Removing unnecessary whitespace, comments and redundant syntax from CSS to reduce file size and parsing work, usually during a production build.

**8. How does hashed CSS caching work?**  
Production builds add a content hash to filenames. Browsers can cache hashed assets long-term, and a content change produces a new filename so the HTML requests the new file.

**9. What is critical CSS?**  
The minimal CSS needed to render above-the-fold content of the initial viewport, often inlined in the HTML head so first paint is not blocked by an external stylesheet.

**10. What does `will-change` do and how should it be used?**  
It hints to the browser that a property is likely to change so it can prepare optimizations such as compositor layers. Use it sparingly and only when it improves measured performance; excessive use wastes memory.

## Quick Revision Checklist

- [ ] I can explain the browser rendering pipeline stages.
- [ ] I can distinguish reflow from repaint and list properties that trigger each.
- [ ] I can rewrite an animation to use `transform` and `opacity`.
- [ ] I can find unused CSS using DevTools Coverage.
- [ ] I understand minification and production build optimization.
- [ ] I can explain hashed filenames and long-term caching.
- [ ] I can describe critical CSS and its trade-offs.
- [ ] I can use `will-change` responsibly.
- [ ] I can debug rendering work with DevTools Performance, Network, Coverage, Rendering and Lighthouse.
- [ ] I completed the Performance-Friendly Animated Course Card mini project.
