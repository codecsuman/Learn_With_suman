---
{
  "schemaVersion": 1,
  "id": "css-phase-2-styling-typography-css-box-model-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 7: CSS Box Model — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 2",
    "Chapter 7",
    "Box Model",
    "Box Sizing",
    "Spacing"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 7: CSS Box Model",
  "difficulty": "beginner",
  "estimatedMinutes": 18
}
---
The CSS box model describes how HTML elements are represented as rectangular boxes and how their dimensions and spacing are calculated. Every ordinary CSS box consists of four areas. Understanding this model explains why widths add up unexpectedly, why margins collapse and how padding, borders and overflow affect layout.

| Area    | Description                              |
| ------- | ---------------------------------------- |
| Content | Actual text, image or other content      |
| Padding | Space inside the border                  |
| Border  | Boundary surrounding content and padding |
| Margin  | Space outside the border                 |

From inside to outside, the box model is: **content → padding → border → margin**. Margins sit outside the border and are transparent, so they show the parent or page background.

## 7.1 Content

The content area contains the actual information displayed inside an element.

```css
.box {
    width: 200px;
    height: 100px;
}
```

Under `content-box` sizing, these properties define the dimensions of the content area. The content box holds text, images, form controls or child elements; padding is added around it and border surrounds the padding.

```html
<div class="box">CSS Box Model</div>
```

```css
.box {
    width: 200px;
    height: 100px;
    background: #dbeafe;
    border: 1px solid #2563eb;
}
```

With the default `content-box` sizing, the visible border-box width is wider than `200px` once padding and border are added.

## 7.2 Padding

Padding creates space between the content and the border.

```css
.box {
    padding-top: 10px;
    padding-right: 20px;
    padding-bottom: 30px;
    padding-left: 40px;
}
```

Padding takes the background colour of the element, cannot be negative, and is part of the clickable area of a control.

### Padding shorthand

```css
padding: 20px;
```

All four sides receive `20px`.

```css
padding: 10px 20px;
```

Top and bottom receive `10px`; left and right receive `20px`.

```css
padding: 10px 20px 30px;
```

Top receives `10px`, left and right receive `20px`, and bottom receives `30px`.

```css
padding: 10px 20px 30px 40px;
```

The order is clockwise: **top → right → bottom → left**. Padding cannot have negative values. Logical shorthands such as `padding-inline` and `padding-block` are covered in Chapter 16.

## 7.3 Border

The border surrounds an element's content and padding.

```css
.box {
    border-width: 2px;
    border-style: solid;
    border-color: blue;
}
```

Shorthand:

```css
.box {
    border: 2px solid blue;
}
```

A border needs a style to become visible; `border-style` values include `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset` and `none`. Border adds to the element's size unless `box-sizing: border-box` is used. Individual sides can use `border-top`, `border-right`, `border-bottom` and `border-left`.

## 7.4 Margin

Margin creates space outside an element's border.

```css
.box {
    margin-top: 20px;
    margin-right: 10px;
    margin-bottom: 20px;
    margin-left: 10px;
}
```

Shorthand:

```css
.box {
    margin: 20px 10px;
}
```

Like padding, the four-value order is top, right, bottom, left. Margins can be negative and can be set to `auto`.

### Centering an element using margin

```css
.container {
    width: 80%;
    max-width: 1200px;
    margin: 0 auto;
}
```

The browser distributes available horizontal space between the left and right margins when the element has a definite width smaller than its containing block. `margin-inline: auto` is the modern logical equivalent.

### Negative margin

```css
.box {
    margin-top: -20px;
}
```

Negative margins can pull elements closer together or cause overlapping. Use them deliberately, for example for decorative overlap, and test whether they create clipping or inaccessible overlaps.

### Margin collapsing

Vertical margins of certain block elements in normal document flow can collapse.

```css
.box1 {
    margin-bottom: 30px;
}

.box2 {
    margin-top: 20px;
}
```

| Layout | Result |
| --- | --- |
| Without collapsing | 30px + 20px = 50px total gap |
| With collapsing | The larger margin wins: 30px gap |

When these positive margins collapse, the larger margin is used. Several rules matter:

- Both margins must be adjoining vertical margins in normal flow.
- Positive and negative margins combine by adding the most positive and most negative margins.
- Flexbox and Grid item margins do not collapse with each other.
- Margins do not collapse through containers that establish a new formatting context, such as `display: flow-root`.
- Horizontal margins never collapse in normal flow.

## 7.5 box-sizing

The `box-sizing` property determines how the browser calculates the width and height of an element.

### content-box

```css
.box {
    box-sizing: content-box;
    width: 200px;
    padding: 20px;
    border: 5px solid black;
}
```

Total border-box width:

\[ 200 + 20 + 20 + 5 + 5 = 250px \]

### border-box

```css
.box {
    box-sizing: border-box;
    width: 200px;
    padding: 20px;
    border: 5px solid black;
}
```

The total border-box width is 200px. Content width:

\[ 200 - 40 - 10 = 150px \]

### Box model calculator reference

For an element with `width: 200px`, `padding: 20px`, `border: 5px` and `margin: 15px`:

| Mode | Content width | Border-box width | Width with margins |
| --- | --- | --- | --- |
| `content-box` | 200px | 250px | 280px |
| `border-box` | 150px | 200px | 230px |

### Professional best practice

```css
*,
*::before,
*::after {
    box-sizing: border-box;
}
```

This makes component dimensions easier to predict: a `width: 200px` card remains 200px wide even after padding and border are added, although margins remain outside the box.

## 7.6 Width and height

The `width` and `height` properties define the dimensions of an element.

```css
.box {
    width: 300px;
    height: 200px;
}
```

Common sizing values:

| Value         | Meaning                                   |
| ------------- | ----------------------------------------- |
| `auto`        | Browser determines the size               |
| `300px`       | Fixed CSS pixel size                      |
| `50%`         | Percentage-based size                     |
| `100vw`       | Full viewport width                       |
| `100vh`       | Full viewport height                      |
| `min-content` | Minimum intrinsic size                    |
| `max-content` | Maximum intrinsic size                    |
| `fit-content` | Fits content within available constraints |

For block elements, `width: auto` normally fills the available inline space minus margins; for replaced elements or flex/grid items, `auto` behaves according to the layout context. Percentages for width resolve against the containing block; percentages for height require a definite containing-block height to resolve reliably.

## 7.7 min-width and max-width

`min-width` prevents an element from becoming narrower than a specified value.

```css
button {
    min-width: 120px;
}
```

`max-width` prevents an element from becoming wider than a specified value.

```css
.container {
    width: 100%;
    max-width: 1200px;
    margin-inline: auto;
}
```

This is useful for responsive layouts: the element shrinks on small screens but stops growing at the maximum size. If a fixed width and `max-width` conflict, `max-width` wins.

## 7.8 min-height and max-height

```css
.hero {
    min-height: 100vh;
}

.sidebar {
    max-height: 500px;
    overflow-y: auto;
}
```

`min-height` allows an element to grow if its content requires additional space. `max-height` limits its height, but overflowing content may still need to be handled. If content exceeds `max-height`, the content does not disappear unless overflow is set; it can overflow the box and overlap nearby content.

Be careful with `100vh` on mobile browsers where the viewport changes as the address bar shows or hides; modern units such as `dvh` can be considered, or use `min-height: 100vh` with testing.

## 7.9 Border radius

Border radius rounds the corners of an element.

```css
.card {
    border-radius: 12px;
}

.avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
}
```

Visual comparison: `0px` produces sharp corners, `8px` produces subtle rounding, `20px` produces strongly rounded corners and `50%` turns a square into a circle. You can also set elliptical radii with two values such as `border-radius: 20px 10px;` or per-corner longhands.

## 7.10 Box shadow

`box-shadow` adds a shadow around an element.

```css
.card {
    box-shadow: 0 8px 24px rgb(0 0 0 / 20%);
}
```

It is commonly used to create visual depth in cards, dropdowns, modals and buttons. The order is offset-x, offset-y, blur, optional spread and colour; `inset` creates an inner shadow. Shadows do not affect layout dimensions, and they may be clipped by an ancestor with `overflow: hidden`.

## 7.11 Outline

An outline is drawn around an element without affecting its box dimensions.

```css
input:focus-visible {
    outline: 3px solid blue;
    outline-offset: 4px;
}
```

Outlines are particularly important for keyboard accessibility. Unlike a border, an outline is drawn around all sides as a single ring, can sit outside the border with `outline-offset`, and does not take up space in layout.

## 7.12 Overflow

`overflow` controls how content behaves when it exceeds the available space.

```css
.box {
    width: 200px;
    height: 100px;
    overflow: auto;
}
```

| Value     | Behavior                                  |
| --------- | ----------------------------------------- |
| `visible` | Content can extend outside                |
| `hidden`  | Excess content is clipped                 |
| `scroll`  | Creates a scroll container                |
| `auto`    | Scrolling when required                   |
| `clip`    | Clips without creating a scroll container |

`overflow: hidden` can hide content from sight but content may still be reachable by screen readers or keyboard; do not use it to hide important information. `overflow: auto` is useful for scrollable panels and tables. Overflow also interacts with floats and block formatting contexts.

## Mini-Project: Account Pricing Card

Build a pricing card whose dimensions stay predictable and whose content cannot overflow.

### Requirements

- Apply `box-sizing: border-box` globally with the universal selector and pseudo-elements.
- Create a card with `max-width: 360px`, padding, border, radius and shadow.
- Use logical and physical margin/padding shorthands where appropriate.
- Center the card with `margin-inline: auto`.
- Add a button with `min-width: 120px` and an accessible focus outline.
- Include a compact feature list and test at 320px and desktop widths.

### HTML

```html
<article class="plan-card">
    <p class="badge">Popular</p>
    <h2>Pro Plan</h2>
    <p class="price">₹499 <span>/ month</span></p>
    <ul>
        <li>All CSS chapters</li>
        <li>Practice projects</li>
        <li>Progress tracking</li>
    </ul>
    <button type="button">Start Learning</button>
</article>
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
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
    background: #f8fafc;
    color: #0f172a;
    font-family: Arial, sans-serif;
}

.plan-card {
    width: min(100%, 360px);
    margin-inline: auto;
    padding: 24px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgb(15 23 42 / 12%);
    overflow: hidden;
}

.badge {
    display: inline-block;
    margin: 0 0 12px;
    padding: 4px 10px;
    border-radius: 999px;
    background: #dbeafe;
    color: #1d4ed8;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
}

.plan-card h2 {
    margin: 0 0 8px;
    font-size: 1.5rem;
}

.price {
    margin: 0 0 16px;
    font-size: 2rem;
    font-weight: 700;
}

.price span {
    font-size: 0.875rem;
    font-weight: 400;
    color: #64748b;
}

.plan-card ul {
    margin: 0 0 24px;
    padding-inline-start: 20px;
    line-height: 1.8;
}

.plan-card button {
    width: 100%;
    min-width: 120px;
    padding: 12px 16px;
    border: 0;
    border-radius: 10px;
    background: #2563eb;
    color: white;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
}

.plan-card button:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 3px;
}
```

### Acceptance checklist

- [ ] `.plan-card` keeps a computed border-box width no larger than 360px.
- [ ] The card is centered and has consistent inner spacing.
- [ ] `button:focus-visible` shows a visible outline that does not shift layout.
- [ ] No content is clipped by `overflow: hidden` at 320px viewport width.
- [ ] You can explain the difference between content width and border-box width for this card.

## Key Points to Remember

- The box model has four layers: content, padding, border and margin.
- Padding is inside the border, accepts no negative values and shares the element background.
- Margin is outside the border, accepts negative values and can center a sized block with `auto`.
- Adjacent vertical margins in normal flow can collapse; Flexbox and Grid item margins do not collapse with each other.
- `content-box` adds padding/border to declared width; `border-box` includes them in declared width.
- A global `box-sizing: border-box` reset makes component sizing predictable.
- `min-width`/`max-width` and `min-height`/`max-height` constrain responsive dimensions.
- Outlines do not affect layout and are essential for visible keyboard focus.
- `overflow` determines clipping and scrolling when content exceeds the box.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Forgetting that padding and border add to `content-box` width | Use `box-sizing: border-box` or account for the extra pixels |
| Setting `padding: -10px` | Use non-negative padding; use negative margins only when intended |
| Expecting two stacked 20px margins to produce 40px | Remember vertical margin collapsing: positive margins use the larger value |
| Using `margin: 0 auto` on an element with no width | Give the block a width or max-width so auto margins can distribute space |
| Expecting `margin: auto` to vertically center in normal flow | Use Flexbox/Grid or careful layout techniques for vertical centering |
| Using `height` on text containers that may grow | Prefer `min-height` so content is not clipped or overlapped |
| Using `outline: none` without a replacement | Provide a clearly visible `:focus-visible` style |
| Assuming `overflow: hidden` makes hidden content inaccessible | It only clips visually; avoid hiding meaningful content this way |
| Applying `border-radius: 50%` to a non-square element and expecting a circle | A percentage radius on a rectangle produces an ellipse |

## Practice Tasks

1. Create a box with `width: 200px`, `padding: 20px` and `border: 5px solid` in both `content-box` and `border-box`; compare computed widths.
2. Build a component with separate padding and margin values on each side, then rewrite both shorthands.
3. Create two stacked blocks with vertical margins and observe margin collapsing; then place them in a flex container and compare.
4. Center a `width: 80%` container with `max-width: 1200px` and `margin-inline: auto`.
5. Create a sidebar with `max-height: 400px` and `overflow-y: auto`.
6. Build square, moderately rounded and circular avatars with `border-radius`.
7. Add a card shadow and compare spread, blur and inset variations.
8. Style a form input hover and focus state with an outline offset.
9. Recreate the pricing card mini project and test it at narrow and wide widths.
10. Explain the box model calculations for the pricing card in your own words.

## Interview Questions

**1. What is the CSS box model?**  
It is the model that defines an element's rectangular box as content, padding, border and margin, and determines how its size and spacing are calculated.

**2. What is the difference between padding and margin?**  
Padding is space inside the border around content and takes the element background; margin is space outside the border, is transparent and separates the element from neighbours.

**3. Explain `content-box` and `border-box`.**  
With `content-box`, width/height apply to the content area and padding/border are added outside. With `border-box`, width/height include content, padding and border.

**4. What is margin collapsing?**  
Vertical margins of adjoining block boxes in normal flow can combine into one margin, usually the larger positive margin. Flex and Grid items do not collapse margins with each other.

**5. Can padding or margin have negative values?**  
Padding cannot be negative. Margins can be negative and may pull elements together or overlap them.

**6. How do you center a block element horizontally?**  
Give it a width or max-width and set left and right margins to `auto`, commonly with `margin-inline: auto`.

**7. What is the difference between `min-width` and `max-width`?**  
`min-width` sets the smallest width an element can reach; `max-width` sets the largest. They constrain responsive sizing alongside `width`.

**8. Why does `height` often cause overflow problems?**  
A fixed height does not grow automatically when content is taller, so content can overflow, be clipped or overlap other elements. `min-height` lets the box grow.

**9. What is the difference between border and outline?**  
A border takes up layout space and can be styled per side; an outline does not affect layout, surrounds all sides and supports `outline-offset`.

**10. What does `overflow: auto` do?**  
It adds scrollbars only when content exceeds the box, allowing the container to scroll instead of overflowing visibly.

## Quick Revision Checklist

- [ ] I can label content, padding, border and margin on a box.
- [ ] I can write padding and margin shorthands in clockwise order.
- [ ] I understand margin collapsing and when it does not apply.
- [ ] I can calculate content and border-box widths.
- [ ] I use `box-sizing: border-box` in component styles.
- [ ] I can constrain sizes with `min-*` and `max-*` properties.
- [ ] I can round corners and add shadows.
- [ ] I use `:focus-visible` outlines for keyboard accessibility.
- [ ] I can choose the right `overflow` value for a scroll container.
- [ ] I completed the Account Pricing Card mini project.
