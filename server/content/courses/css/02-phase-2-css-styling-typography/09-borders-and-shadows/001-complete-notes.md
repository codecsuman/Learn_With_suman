---
{
  "schemaVersion": 1,
  "id": "css-phase-2-styling-typography-borders-and-shadows-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 9: CSS Borders & Shadows — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 2",
    "Chapter 9",
    "Borders",
    "Shadows",
    "Outline"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 9: CSS Borders & Shadows",
  "difficulty": "beginner",
  "estimatedMinutes": 18
}
---
Borders separate and frame elements, while shadows create depth and elevation. This chapter covers border styles, widths, colours, individual sides, rounded corners, box and text shadows, multiple shadow layers and the difference between borders and outlines. It finishes with a complete product card built from these properties.

## 9.1 Border styles

The `border-style` property defines the appearance of a border.

```css
.box {
    border-style: dashed;
}
```

Common values are `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, `none` and `hidden`. With `none`, the border width computes to zero even if a border width is specified. You can set different styles on each side or use the four-value shorthand.

```css
.box {
    border-style: solid dashed dotted double;
}
```

## 9.2 Border width and color

```css
.box {
    border-width: 3px;
    border-style: solid;
    border-color: purple;
}
```

Border shorthand:

```css
border: 3px solid purple;
```

`border-width` accepts keyword values such as `thin`, `medium`, `thick` as well as lengths. A border only shows when a visible style is set. `border-color` accepts all colour formats and defaults to the element's `currentColor` in many cases when omitted.

## 9.3 Individual borders

Each side of a border can be styled independently.

```css
.card {
    border-top: 4px solid blue;
    border-right: 2px dashed green;
    border-bottom: 3px solid red;
    border-left: 2px dotted orange;
}
```

A common application is notification styling.

```css
.success-message {
    border-left: 4px solid green;
    background-color: #dcfce7;
    padding: 15px;
}
```

Using only a left accent border keeps an alert visually light while still indicating status. Provide a text label or icon in addition to colour so meaning is not conveyed by colour alone.

## 9.4 Rounded corners

```css
.box {
    border-radius: 10px 20px 30px 40px;
}
```

The order is top-left, top-right, bottom-right and bottom-left. Individual corner properties:

```css
border-top-left-radius: 10px;
border-top-right-radius: 20px;
border-bottom-right-radius: 30px;
border-bottom-left-radius: 40px;
```

With a slash, you can set horizontal and vertical radii separately, for example `border-radius: 50% / 20%`. When the radius is larger than half of a side, the browser scales the radii down proportionally so the curves meet without overlapping.

## 9.5 box-shadow

The `box-shadow` property creates shadows around an element.

**Syntax:**

```css
box-shadow: offset-x offset-y blur spread color;
```

Example:

```css
.card {
    box-shadow: 5px 10px 20px 2px rgb(0 0 0 / 30%);
}
```

| Parameter | Meaning                      |
| --------- | ---------------------------- |
| Offset X  | Horizontal shadow position   |
| Offset Y  | Vertical shadow position     |
| Blur      | Softness of shadow           |
| Spread    | Expansion or contraction     |
| Color     | Shadow color                 |
| `inset`   | Places shadow inside the box |

`spread` is optional; a positive spread expands the shadow and a negative spread shrinks it. For an interactive generator starting point, try `offset-x: 0px`, `offset-y: 10px`, `blur: 25px`, `spread: 0px`, `border-radius: 12px` and colour opacity `25%`:

```css
.card {
    box-shadow: 0px 10px 25px 0px rgb(0 0 0 / 25%);
    border-radius: 12px;
}
```

A shadow does not affect layout size. If a parent has `overflow: hidden`, shadows can be clipped at its edges.

## 9.6 text-shadow

`text-shadow` adds a shadow to text.

```css
h1 {
    text-shadow: 2px 3px 5px rgb(0 0 0 / 40%);
}
```

Unlike `box-shadow`, `text-shadow` does not support spread radius or inset shadows. Its parameters are offset-x, offset-y, optional blur and colour. Use text shadows sparingly so text remains crisp and readable.

## 9.7 Multiple shadows

Multiple shadows are separated using commas.

```css
.card {
    box-shadow:
        0 2px 4px rgb(0 0 0 / 10%),
        0 8px 16px rgb(0 0 0 / 15%),
        0 16px 32px rgb(0 0 0 / 5%);
}
```

Multiple shadows create realistic depth and elevation. The first shadow is painted on top of later shadows. Keep shadow opacity subtle and consistent across components to avoid a noisy interface.

## 9.8 Outline vs Border

| Feature                | Border                 | Outline                   |
| ---------------------- | ---------------------- | ------------------------- |
| Affects box dimensions | Yes                    | No                        |
| Individual sides       | Supported              | Not supported             |
| Position               | Around padding         | Outside border by default |
| Offset                 | No outline-like offset | Supported                 |
| Main use               | Component design       | Focus indicators          |

Borders also participate in border-radius rendering and can be styled independently by side; outlines are generally drawn around the border box and support `outline-offset`. Modern browsers may draw outlines with rounded corners for rounded elements, but outlines are not a substitute for borders when building component boundaries.

## Mini-Project: Product Card (9.9 Practical Project)

Combine borders, radii, shadows, typography and spacing to build a polished product card.

### HTML

```html
<div class="product-card">

    <img src="headphones.jpg"
         alt="Wireless headphones">

    <h2>Wireless Headphones</h2>

    <p>Premium sound and comfortable design.</p>

    <div class="price">
        ₹1,999
        <del>₹2,999</del>
    </div>

    <button>Add to Cart</button>

</div>
```

### CSS

```css
* {
    box-sizing: border-box;
}

.product-card {
    width: 100%;
    max-width: 300px;
    padding: 20px;
    background: white;
    color: #1e293b;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    box-shadow: 0 8px 24px rgb(0 0 0 / 10%);
    font-family: Arial, sans-serif;
}

.product-card img {
    width: 100%;
    border-radius: 12px;
}

.product-card h2 {
    font-size: 22px;
    font-weight: 600;
}

.product-card p {
    color: #64748b;
    line-height: 1.6;
}

.price {
    font-size: 24px;
    font-weight: 700;
}

.price del {
    font-size: 16px;
    color: #64748b;
    font-weight: 400;
}

.product-card button {
    width: 100%;
    margin-top: 15px;
    padding: 12px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
}
```

### Extensions to try

- Add `:hover` and `:focus-visible` states for the button without removing keyboard focus.
- Wrap a wider layout and test how the card behaves at mobile and desktop widths.
- Replace the single shadow with a layered shadow and compare the visual depth.
- Add a subtle `border-left` accent for a sale or category badge.
- Use `object-fit: cover` and a fixed image height so product photos align consistently.

### Acceptance checklist

- [ ] The card has padding, border, radius and shadow without changing its declared maximum width.
- [ ] The image fits the card and has rounded corners.
- [ ] The old price uses `<del>` and remains readable.
- [ ] The button fills the available width and has clear focus styling when added.
- [ ] The card works without relying on colour alone.

## Key Points to Remember

- A border needs a visible style such as `solid` or `dashed`.
- The `border` shorthand sets width, style and colour in one declaration.
- Individual sides can carry different widths, styles and colours.
- `border-radius` order is top-left, top-right, bottom-right, bottom-left.
- `box-shadow` accepts offset-x, offset-y, blur, optional spread, colour and optional `inset`.
- `text-shadow` has no spread or inset values.
- Multiple shadows are comma-separated, with the first drawn on top.
- Borders take layout space; outlines do not and support `outline-offset`.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Writing `border-width` without `border-style` and expecting a visible border | Add a visible `border-style` or use the `border` shorthand |
| Using border radius with four values in the wrong order | Remember clockwise from top-left: TL, TR, BR, BL |
| Expecting `text-shadow` to accept spread | Use only offsets, optional blur and colour |
| Forgetting that box shadows may be clipped | Check ancestor `overflow` and padding |
| Making shadows too dark or large for every card | Use subtle, layered shadows for hierarchy |
| Removing focus outlines with `outline: none` | Replace with a clear `:focus-visible` style |
| Using an outline as a border replacement for one-side accents | Use `border-left` or a pseudo-element instead |
| Using only colour for alert status | Add text or an icon alongside the coloured border |

## Practice Tasks

1. Create boxes showing `solid`, `dashed`, `dotted` and `double` borders.
2. Style an alert with a left accent border and readable background contrast.
3. Create a card with four different corner radii using both shorthand and longhands.
4. Build a shadow generator demo and test changes to blur, spread and inset.
5. Add a readable text shadow to a hero heading.
6. Create a layered three-shadow card and reduce it to one shadow for comparison.
7. Add an accessible focus ring to a button with `outline-offset`.
8. Rebuild the Product Card mini project from scratch and test at 320px.
9. Add hover, focus and active states to the product button.
10. Explain two situations where an outline is better than a border.

## Interview Questions

**1. What is the difference between border and outline?**  
A border affects layout dimensions, supports individual sides and follows border-radius; an outline does not affect layout, wraps all sides and is commonly used for focus indicators with offset support.

**2. What is the order of values in `border-radius`?**  
Top-left, top-right, bottom-right, bottom-left, applied clockwise.

**3. What are the parts of a `box-shadow` declaration?**  
Offset-x, offset-y, optional blur, optional spread, colour and an optional `inset` keyword.

**4. How is `text-shadow` different from `box-shadow`?**  
`text-shadow` shadows only the text, has no spread and no inset value; `box-shadow` shadows the element's box.

**5. How do you add multiple box shadows?**  
Separate each shadow with a comma; the first one is painted on top of later shadows.

**6. Why might a border not appear even after setting `border-width`?**  
Because `border-style` defaults to `none`; set a visible style or use the `border` shorthand.

**7. What does `inset` do in `box-shadow`?**  
It draws the shadow inside the element rather than outside, creating a recessed look.

**8. How do you add an accessible focus indicator?**  
Use `:focus-visible` with a visible `outline`, sufficient contrast and optional `outline-offset`.

**9. What happens when a border-radius is larger than half the element's size?**  
The browser scales the corner radii down proportionally so they fit the box.

**10. How can you make a product card look elevated without heavy shadows?**  
Combine a subtle border, rounded corners and low-opacity layered shadows, then reserve stronger elevation for important interactive states.

## Quick Revision Checklist

- [ ] I can set border style, width and colour using shorthand and longhands.
- [ ] I can style individual border sides for notifications and cards.
- [ ] I can apply four-value corner radii correctly.
- [ ] I can create outer, inset, layered and text shadows.
- [ ] I can explain border versus outline and use `outline-offset`.
- [ ] I can build a product card with a polished frame and button.
- [ ] I checked focus states and contrast in my component.
- [ ] I completed the Product Card mini project.
