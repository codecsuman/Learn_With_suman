---
{
  "schemaVersion": 1,
  "id": "css-phase-3-layout-mastery-positioning-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 10: Positioning — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 3",
    "Chapter 10",
    "Positioning",
    "Z-Index",
    "Stacking Context"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 10: Positioning",
  "difficulty": "intermediate",
  "estimatedMinutes": 18
}
---
CSS positioning determines where an element is placed within a webpage and how it participates in document flow. The `position` property supports five major values, and the offset properties `top`, `right`, `bottom` and `left` move positioned boxes. The `z-index` property then controls stacking within a stacking context.

| Value      | Description                     |
| ---------- | ------------------------------- |
| `static`   | Normal document flow            |
| `relative` | Offset from normal position     |
| `absolute` | Relative to containing block    |
| `fixed`    | Usually relative to viewport    |
| `sticky`   | Sticks at a scrolling threshold |

## 10.1 Static positioning

Static positioning is the default positioning behaviour.

```css
.box {
    position: static;
    top: 20px;
    left: 30px;
}
```

The `top` and `left` properties have no positioning effect here. Static boxes remain in normal document flow and are laid out by block, inline, flex or grid formatting rules. `z-index` also has no effect on a static element that does not participate in another stacking context.

## 10.2 Relative positioning

Relative positioning moves an element relative to its original position.

```css
.box {
    position: relative;
    top: 20px;
    left: 30px;
}
```

The original layout space remains reserved even after the element moves visually. This makes `relative` useful for small visual nudges and, very commonly, as a containing block for absolutely positioned children. Offsets do not affect sibling layout, so a large relative move can cause visual overlap.

If both `top` and `bottom` are specified, one is ignored depending on the writing mode and containing block; the same applies to `left` and `right`. Prefer `inset` or one offset per axis to avoid ambiguity.

## 10.3 Absolute positioning

An absolutely positioned element is removed from normal document flow. It is positioned relative to its containing block, commonly the nearest ancestor with a non-static position. If no positioned ancestor exists, the containing block is usually the initial containing block (the viewport-based block), so the element can behave like a page-level overlay.

**HTML:**

```html
<div class="product">
    <span class="badge">20% OFF</span>
    <h2>Product Name</h2>
</div>
```

**CSS:**

```css
.product {
    position: relative;
    width: 250px;
    height: 180px;
    background: lightblue;
}

.badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background: red;
    color: white;
    padding: 5px 10px;
}
```

The `.product` box is positioned relatively so it becomes the containing block for `.badge`. The badge is taken out of flow and pinned to the top-right corner of the product box. Applications include notification badges, tooltips, overlays, dropdown menus and close buttons. Because the element leaves normal flow, ancestors no longer reserve space for it, so check for overlap and accessibility.

## 10.4 Fixed positioning

Fixed elements are removed from normal flow and are usually positioned relative to the viewport.

```css
.chat-button {
    position: fixed;
    bottom: 20px;
    right: 20px;
}
```

Applications include floating chat buttons, fixed navigation bars and back-to-top buttons. The element stays in the same viewport position while the page scrolls. Fixed elements can obscure content on small screens, so add padding to the page or hide the button when needed.

Certain ancestor properties, such as `transform`, `perspective` or `filter` with a non-none value, can change the containing block of a fixed element. In that case, the fixed element behaves more like absolute positioning relative to that ancestor. CSS containment and some other properties can also establish a containing block.

## 10.5 Sticky positioning

Sticky positioning combines relative positioning with scroll-dependent offset behavior.

```css
.navbar {
    position: sticky;
    top: 0;
    z-index: 100;
}
```

The element remains in normal flow but sticks at the specified threshold, subject to its containing block and scroll container. It behaves like relative positioning until the scroll position reaches the offset, then remains pinned within its scrolling ancestor until its containing block scrolls past. A sticky element must have a threshold such as `top: 0` (or `bottom`, `left`, `right`) to stick. Common pitfalls include an ancestor with `overflow: hidden`, `auto` or `scroll` that prevents sticking to the viewport, and a parent that is too short for the sticky element to travel.

In an interactive positioning demonstration, scroll the preview to see Element B stick at the top while the surrounding content continues to scroll. This illustrates that sticky elements stay in flow and only pin within the available scroll range.

## 10.6 top, right, bottom and left

These properties control the offsets of positioned elements.

```css
.overlay {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
}
```

Modern shorthand:

```css
.overlay {
    position: absolute;
    inset: 0;
}
```

`inset: 0` is equivalent here to setting all four offsets to zero, making the absolutely positioned overlay fill its containing block. Logical equivalents are `inset-inline` and `inset-block`. For centered absolutely positioned elements, setting `inset: 0`, a definite width/height and `margin: auto` can center on both axes.

## 10.7 z-index

The `z-index` property controls the stacking order of elements within a stacking context.

```css
.box1 {
    position: absolute;
    z-index: 1;
}

.box2 {
    position: absolute;
    z-index: 2;
}

.box3 {
    position: absolute;
    z-index: 3;
}
```

In this example, Blue `box1` is at the bottom, Green `box2` is above it, and Purple `box3` is on top when the boxes overlap and share a stacking context. Higher values paint above lower values; negative values paint behind the stacking context's in-flow content in many cases. `z-index` applies to positioned elements and to flex/grid items even when `position: static`, and its effect is always bounded by the element's stacking context.

## 10.8 Stacking context

A stacking context is an independent group of elements that are stacked together. Inside it, child `z-index` values are compared; the whole group is then placed inside its parent stacking context as a unit.

Common properties that create stacking contexts include `opacity` below `1`, non-none `transform`, `isolation: isolate`, fixed or sticky positioning, and certain elements with non-auto `z-index` (positioned elements, flex and grid items). The root element also forms the base stacking context.

For example:

```css
.parent1 {
    position: relative;
    z-index: 1;
}

.child {
    position: absolute;
    z-index: 9999;
}

.parent2 {
    position: relative;
    z-index: 2;
}
```

Even though the child has a `z-index` of 9999, it cannot escape its parent's lower stacking context to appear above `parent2`. The child is compared inside `.parent1`, then `.parent1` as a whole is compared against `.parent2`. This is why increasing `z-index` sometimes appears to do nothing: an ancestor's stacking context may be trapping it below another layer.

## Mini-Project: Sticky Course Header with Notification Badge

Build a sticky navigation bar and an absolutely positioned notification badge inside a relatively positioned control.

### Requirements

- Use a sticky header with a top threshold and `z-index`.
- Position a notification badge inside a `position: relative` button using `position: absolute`.
- Add a fixed help button in the bottom-right corner.
- Keep a safe bottom padding so the fixed button does not cover content.
- Use `inset` for at least one overlay or decorative layer.

### HTML

```html
<header class="site-header">
    <a class="brand" href="/">Learn With Suman</a>
    <button class="icon-button" type="button" aria-label="Notifications, 3 unread">
        Bell
        <span class="count" aria-hidden="true">3</span>
    </button>
</header>

<main class="content">
    <h1>Sticky Positioning Demo</h1>
    <p>Scroll this page to see the header remain at the top.</p>
    <div class="spacer">More course content continues below.</div>
</main>

<button class="help-button" type="button">Help</button>
```

### CSS

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 180vh;
    padding-bottom: 80px;
    font-family: Arial, sans-serif;
    background: #f8fafc;
    color: #0f172a;
}

.site-header {
    position: sticky;
    top: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 24px;
    background: #0f172a;
    color: white;
}

.brand {
    color: inherit;
    font-weight: 700;
    text-decoration: none;
}

.icon-button {
    position: relative;
    padding: 8px 12px;
    border: 1px solid #475569;
    border-radius: 8px;
    background: transparent;
    color: white;
    cursor: pointer;
}

.icon-button:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}

.count {
    position: absolute;
    top: -8px;
    right: -8px;
    display: grid;
    place-items: center;
    min-width: 22px;
    height: 22px;
    padding: 0 5px;
    border-radius: 999px;
    background: #dc2626;
    color: white;
    font-size: 12px;
    font-weight: 700;
}

.content {
    max-width: 720px;
    margin-inline: auto;
    padding: 24px;
}

.spacer {
    height: 1400px;
    margin-top: 24px;
    padding: 24px;
    border-radius: 12px;
    background: linear-gradient(#dbeafe, #f8fafc);
}

.help-button {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 200;
    padding: 12px 16px;
    border: 0;
    border-radius: 999px;
    background: #2563eb;
    color: white;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 8px 24px rgb(37 99 235 / 30%);
}
```

### Acceptance checklist

- [ ] The header sticks to the top while scrolling and is not hidden behind other content.
- [ ] The badge is positioned relative to the bell button, not the page.
- [ ] The fixed help button stays in the bottom-right corner and does not cover important text.
- [ ] Keyboard focus is visible on both buttons.
- [ ] The badge uses `aria-hidden` while the button's accessible name includes the unread count.

## Key Points to Remember

- `static` is the default; offsets and `z-index` have no effect on a static element.
- `relative` offsets visually from the original position while preserving space and can establish a containing block.
- `absolute` is removed from normal flow and positions against the nearest positioned/containing-block ancestor.
- `fixed` is removed from flow and is usually positioned against the viewport, unless an ancestor creates a containing block for it.
- `sticky` stays in flow and pins at a threshold within its scroll container and containing block.
- `inset: 0` sets all four offsets to zero.
- `z-index` orders elements only within the same stacking context.
- A stacking context is created by positioned elements with non-auto `z-index`, opacity below 1, transforms, `isolation: isolate`, fixed/sticky positioning and other properties.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Setting `top`/`left` on a `position: static` element | Set a positioning value such as `relative` or `absolute` when offsets are required |
| Expecting `position: relative` to free the element's original layout space | Remember that relative positioning preserves the original slot |
| Forgetting `position: relative` on the parent of an absolute overlay | Add `position: relative` (or another containing block) to the intended parent |
| Applying a huge `z-index` and wondering why it does not rise above another section | Check ancestor stacking contexts; the parent group may be lower |
| Using sticky without an offset like `top: 0` | Specify the threshold that should activate sticking |
| Putting a sticky header inside a short or scroll-hidden ancestor | Check ancestor overflow and height; sticky is limited by its containing block |
| Relying on fixed elements that cover mobile content | Add padding or hide the fixed element on small screens |
| Ignoring accessibility when adding overlays and tooltips | Ensure focus order, labels and dismissal behaviour are usable |

## Practice Tasks

1. Create a static box and add `top: 20px`; verify that nothing moves.
2. Move a relatively positioned card by offsets and confirm its original space remains reserved.
3. Build a product card with an absolutely positioned discount badge.
4. Build an overlay using `inset: 0` inside a relatively positioned image container.
5. Create a fixed back-to-top button and account for it with page padding.
6. Build a sticky sidebar heading inside a tall scroll container.
7. Create three overlapping absolutely positioned boxes with different `z-index` values.
8. Reproduce the stacking context trap where a child with `z-index: 9999` cannot escape a parent with `z-index: 1`.
9. Create a tooltip shown on hover/focus using relative parent and absolute child positioning.
10. Complete the Sticky Course Header with Notification Badge mini project.

## Interview Questions

**1. What are the five values of the `position` property?**  
`static`, `relative`, `absolute`, `fixed` and `sticky`.

**2. What is the difference between relative and absolute positioning?**  
Relative positioning offsets an element from its normal position while preserving its space; absolute positioning removes it from flow and positions it relative to its containing block.

**3. What is a containing block?**  
It is the reference rectangle used to position an element and resolve percentage offsets/sizes. For absolutely positioned elements it is commonly the nearest ancestor with a non-static position, while fixed elements usually use the viewport.

**4. How does `position: fixed` differ from `position: absolute`?**  
Fixed elements are normally tied to the viewport and stay in place during scrolling, while absolute elements are tied to an ancestor containing block and scroll with the page.

**5. When does `position: fixed` not use the viewport?**  
When an ancestor creates a containing block through properties such as `transform`, `perspective` or `filter`, among other cases.

**6. How does `position: sticky` work?**  
It behaves relatively until the scroll position reaches the specified threshold, then sticks within its containing block and scroll container.

**7. Why might `position: sticky` not work?**  
A threshold may be missing, an ancestor may use overflow in a way that changes the scroll container, or the containing block may not have enough height/room for the element to stick.

**8. What does `z-index` do?**  
It controls stacking order among elements within the same stacking context.

**9. What is a stacking context?**  
An independent group of elements that are painted together as a unit within their parent stacking context. Properties like opacity below 1, transforms, `isolation: isolate` and positioned elements with non-auto z-index can create one.

**10. Why can a child with a huge `z-index` still appear below another element?**  
Because the child is confined to its parent's stacking context. The parent's own stacking level is what compares against sibling contexts.

## Quick Revision Checklist

- [ ] I can explain all five `position` values.
- [ ] I know how offsets and `inset` affect positioned boxes.
- [ ] I can choose the correct containing block for absolute elements.
- [ ] I can build a sticky header and a fixed action button safely.
- [ ] I understand `z-index` and stacking order.
- [ ] I can identify at least four properties that create a stacking context.
- [ ] I can debug z-index issues by tracing ancestor stacking contexts.
- [ ] I completed the Sticky Course Header with Notification Badge mini project.
