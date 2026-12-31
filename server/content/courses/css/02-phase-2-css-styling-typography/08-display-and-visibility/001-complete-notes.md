---
{
  "schemaVersion": 1,
  "id": "css-phase-2-styling-typography-display-and-visibility-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 8: Display & Visibility — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 2",
    "Chapter 8",
    "Display",
    "Visibility",
    "Overflow"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 8: Display & Visibility",
  "difficulty": "beginner",
  "estimatedMinutes": 15
}
---
The `display` property determines how an element participates in layout and how its children are arranged. Visibility properties such as `visibility` and `opacity` also affect what users see, but they behave differently from `display: none`. This chapter compares block, inline and inline-block formatting, explains hidden states and covers horizontal and vertical overflow control.

## 8.1 display: block

A block-level element normally starts on a new line and occupies the available width when its width is automatic.

```css
div {
    display: block;
}
```

Examples: `div`, `p`, `h1`, `section` and `article`. Block boxes accept explicit width, height, vertical margins and padding in normal flow. A block element in a normal flow layout flows from top to bottom, and a width smaller than its container leaves space on the inline end unless margins distribute it.

## 8.2 display: inline

Inline elements occupy space within a line of text.

```css
span {
    display: inline;
}
```

Examples: `span`, `a`, `strong` and `em`.

Ordinary non-replaced inline elements do not support explicit width and height in the same way as block elements. Horizontal margins and padding apply, but vertical padding and margins can extend the painted area without changing line height in the same predictable way. Inline boxes also break across lines when needed.

## 8.3 display: inline-block

`inline-block` combines inline-level placement with block-like sizing.

```css
.button {
    display: inline-block;
    width: 120px;
    height: 40px;
}
```

An inline-block element sits alongside other inline content, wraps when space runs out, and accepts width, height and block-like vertical margins and padding.

### Visual comparison

**Block:** Element 1, Element 2 and Element 3 each appear on their own line and stretch to the available width by default.

**Inline:** Element 1, Element 2 and Element 3 sit next to one another on the same line unless they wrap.

**Inline-block:** Element 1, Element 2 and Element 3 sit on a shared line like inline elements, but each can have its own width, height and box spacing.

| Feature                 | Block    | Inline       | Inline-block |
| ----------------------- | -------- | ------------ | ------------ |
| Starts new line         | Yes      | No           | No           |
| Width and height        | Yes      | Generally no | Yes          |
| Horizontal margin       | Yes      | Yes          | Yes          |
| Vertical layout spacing | Yes      | Limited      | Yes          |
| Common use              | Sections | Text styling | Buttons      |

Modern layout usually replaces inline-block button rows with Flexbox or Grid, but `inline-block` remains useful for elements that must flow with text and accept dimensions.

## 8.4 display: none

`display: none` removes an element's box from the layout.

```css
.hidden {
    display: none;
}
```

The element normally becomes unavailable to assistive technology as well, and it does not occupy space. Its descendants are also not rendered unless their ancestor display is restored. Toggling `display` between `none` and another value is common for menus, dialogs and conditional UI, but changing display on an already focusable element can affect focus management.

## 8.5 visibility

`visibility` controls whether an element is visible while generally preserving its layout space.

```css
.hidden {
    visibility: hidden;
}

.visible {
    visibility: visible;
}
```

An element with `visibility: hidden` is not painted but still occupies space in the layout. Unlike `display: none`, its descendants can opt back into visibility with `visibility: visible` when they are separate boxes. Hidden elements are removed from the accessibility tree and are not focusable in the same way as visible controls.

## 8.6 opacity

`opacity` controls the transparency of an entire element, including its contents.

```css
.box {
    opacity: 0.5;
}
```

Values range from `0` to `1` (or percentages): `0` is fully transparent, `0.25` is very faint, `0.5` is half transparent, `0.75` is mostly opaque and `1` is fully opaque. Opacity affects the whole element as a group, including child text and images.

An element with `opacity: 0` is invisible but still occupies layout space, remains in the accessibility tree in many cases, and can still receive pointer events unless disabled separately. It also creates a stacking context when its value is below `1`.

### Difference between display, visibility and opacity

Normal rendering shows all elements.

| Property             | Visible | Occupies space | Normally clickable |
| -------------------- | ------- | -------------- | ------------------ |
| `display: none`      | No      | No             | No                 |
| `visibility: hidden` | No      | Yes            | No                 |
| `opacity: 0`         | No      | Yes            | Yes                |

If an element must be animated in and out while preserving space, opacity is often used for visual transitions and paired with `pointer-events` or accessibility state. If it should disappear from layout, use `display: none` or an appropriate hidden attribute.

## 8.7 Overflow

Overflow is especially useful for containers with limited dimensions.

```css
.box {
    width: 240px;
    height: 120px;
    overflow: auto;
}
```

The main overflow values are:

| Value | Effect |
| --- | --- |
| `visible` | Content spills outside the box and remains visible |
| `hidden` | Content beyond the box is clipped |
| `scroll` | Scrollbars are shown and the box becomes a scroll container |
| `auto` | Scrollbars appear only when needed |
| `clip` | Content is clipped without creating a scroll container |

When experimenting with an overflow demonstration, resize the preview text and switch values one at a time. `auto` is usually the safest choice for panels whose content length varies.

## 8.8 overflow-x and overflow-y

These properties independently control horizontal and vertical overflow.

```css
.table-wrapper {
    overflow-x: auto;
}

.sidebar {
    max-height: 400px;
    overflow-y: auto;
}
```

Practical applications include scrollable tables, sidebars, chat messages, code editors and dropdown menus. If one axis is set to a scrolling value and the other remains `visible`, the browser computes the visible axis as `auto` in many cases; set both axes intentionally if the behaviour matters.

```html
<div class="table-wrapper">
    <table>
        <thead>
            <tr><th>Topic</th><th>Practice</th><th>Project</th></tr>
        </thead>
        <tbody>
            <tr><td>Box model</td><td>10 tasks</td><td>Pricing card</td></tr>
        </tbody>
    </table>
</div>
```

```css
.table-wrapper {
    max-width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
}

table {
    width: 100%;
    min-width: 600px;
    border-collapse: collapse;
}
```

The wrapper scrolls horizontally without forcing the entire page to overflow.

## Mini-Project: Visibility Comparison Panel

Build a small panel that demonstrates the three hiding methods side by side and documents the difference in behaviour.

### Requirements

- Render three identical cards labelled `display: none`, `visibility: hidden` and `opacity: 0`.
- Show a dashed placeholder or note explaining how each card still affects layout.
- Include a working toggle for a fourth visible card using a checkbox and `:checked` selector.
- Use `overflow-x: auto` for a wide comparison table below the cards.
- Ensure keyboard users can still reach all interactive controls.

### HTML

```html
<section class="demo">
    <h1>Display vs Visibility vs Opacity</h1>

    <div class="stage">
        <div class="box normal">Normal</div>
        <div class="box gone">display: none</div>
        <div class="box invisible">visibility: hidden</div>
        <div class="box transparent">opacity: 0</div>
    </div>

    <div class="toggle-wrap">
        <input id="tip-toggle" class="tip-toggle" type="checkbox" checked>
        <label class="toggle-label" for="tip-toggle">Show extra tip</label>
        <p class="tip">This tip is toggled with the checkbox state.</p>
    </div>
</section>
```

### CSS

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 24px;
    font-family: Arial, sans-serif;
    background: #f8fafc;
    color: #0f172a;
}

.stage {
    display: grid;
    gap: 12px;
    max-width: 420px;
}

.box {
    padding: 16px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    background: #dbeafe;
}

.gone {
    display: none;
}

.invisible {
    visibility: hidden;
}

.transparent {
    opacity: 0;
}

.normal {
    background: #dcfce7;
}

.toggle-wrap {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-top: 24px;
}

.tip-toggle {
    width: 18px;
    height: 18px;
    margin: 0;
    accent-color: #2563eb;
}

.toggle-label {
    padding: 10px 14px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background: white;
    cursor: pointer;
}

.tip-toggle:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 2px;
}

.tip {
    flex-basis: 100%;
    margin: 0;
    padding: 14px;
    border-radius: 8px;
    background: #fef3c7;
}

.tip-toggle:not(:checked) ~ .tip {
    display: none;
}
```

The checkbox, label and tip paragraph share `.toggle-wrap` as their parent, so the general sibling selector can hide the tip whenever the checkbox is unchecked. No JavaScript is required for this simple demonstration.

### Acceptance checklist

- [ ] Each of the three hiding methods produces the expected visual result.
- [ ] The layout makes clear that `display: none` removes space, while the other two preserve it.
- [ ] The extra tip can be shown and hidden with the checkbox.
- [ ] Keyboard focus is visible on the checkbox.
- [ ] The demo works with long content and without horizontal page scroll.

## Key Points to Remember

- Block elements start on new lines and accept width, height and vertical spacing.
- Inline elements flow within text and generally ignore width/height on non-replaced elements.
- `inline-block` participates in inline flow while accepting dimensions.
- `display: none` removes the box from layout and the accessibility tree.
- `visibility: hidden` preserves layout space; descendants can override visibility.
- `opacity: 0` keeps layout space and still accepts pointer events unless disabled.
- `opacity` below `1` creates a stacking context.
- `overflow` values control clipping and scroll containers.
- `overflow-x` and `overflow-y` control the two axes separately.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Setting width/height on a plain inline `span` and expecting it to resize | Use `display: inline-block`, `block` or a flow layout |
| Using `display: none` for screen-reader-only text | Use an accessible visually-hidden utility that preserves the accessibility tree |
| Expecting `visibility: hidden` to remove layout space | Use `display: none` when space should collapse |
| Using `opacity: 0` and assuming the element is unclickable | Disable pointer events or remove it from interaction when necessary |
| Forgetting that opacity fades child content too | Apply opacity to a pseudo-element/background if only the backdrop should fade |
| Setting only `overflow-x` and forgetting the other axis | Set both axes intentionally when clipping/scroll behaviour matters |
| Wrapping a wide table in `body { overflow-x: hidden }` | Put `overflow-x: auto` on a dedicated table wrapper |
| Toggling `display` on an element that holds keyboard focus | Manage focus after hiding so focus does not get lost |

## Practice Tasks

1. Place three boxes in a row using `display: inline-block` and give each a fixed width and height.
2. Change the same boxes to `block` and then `inline`; note the differences.
3. Build a card that can be hidden with `display: none`, `visibility: hidden` and `opacity: 0`; record which preserve space and clickability.
4. Add a hover-revealed overlay with `opacity` and a transition; disable pointer events while hidden.
5. Create a fixed-height text panel with `overflow: auto`.
6. Build a scrollable table wrapper with `overflow-x: auto` and `min-width` on the table.
7. Create a sidebar with `overflow-y: auto` and a sticky heading inside it.
8. Test `overflow: hidden` around a rounded image and explain why shadows may be clipped.
9. Complete the Visibility Comparison Panel mini project.
10. Explain the three hiding differences in a short written summary.

## Interview Questions

**1. What is the difference between `block`, `inline` and `inline-block`?**  
Block elements start on new lines and accept dimensions; inline elements flow in text and usually ignore width/height; inline-block elements sit in text flow but accept width, height and block-like spacing.

**2. Explain `display: none`, `visibility: hidden` and `opacity: 0`.**  
`display: none` removes the element from layout and accessibility; `visibility: hidden` hides it while preserving space and does not allow clicks; `opacity: 0` makes it transparent while preserving space and usually still allowing pointer interaction.

**3. Does `opacity: 0` make an element unclickable?**  
No, by default it still receives pointer events. You must add `pointer-events: none`, `visibility: hidden`, `disabled` or remove it from interactivity if that is the goal.

**4. What is an inline-block used for?**  
For elements that must sit inline like text but need dimensions, padding and vertical spacing, such as buttons, badges or small cards.

**5. What does `visibility: hidden` do to layout?**  
It hides the element visually but keeps its box in layout so surrounding content does not reflow.

**6. What is the difference between `overflow: hidden` and `overflow: clip`?**  
Both clip overflow visually, but `overflow: clip` does not create a scroll container, so programmatic scrolling is not possible for that box.

**7. What does `overflow: auto` do on a table wrapper?**  
It adds horizontal scrollbars only when the table is wider than the wrapper, preventing the whole page from overflowing.

**8. Why might `display: none` affect accessibility?**  
The element is normally removed from the rendered accessibility tree and cannot be focused or read by assistive technology, which is desirable for truly hidden content but harmful for visually hidden labels.

**9. How can you visually hide content while keeping it available to screen readers?**  
Use a visually-hidden CSS utility that clips the element to a tiny area rather than using `display: none` or `visibility: hidden`.

**10. Does `opacity` affect child elements?**  
Yes. Opacity applies to the entire element group, including all descendants and the element's background, border and text.

## Quick Revision Checklist

- [ ] I can compare block, inline and inline-block in a table.
- [ ] I can use `display: none`, `visibility: hidden` and `opacity: 0` correctly.
- [ ] I know which hidden elements keep layout space and pointer events.
- [ ] I can build an accessible show/hide interaction.
- [ ] I can choose between `overflow: hidden`, `auto`, `scroll` and `clip`.
- [ ] I can independently control `overflow-x` and `overflow-y`.
- [ ] I can wrap a wide table in a scroll container.
- [ ] I completed the Visibility Comparison Panel mini project.
