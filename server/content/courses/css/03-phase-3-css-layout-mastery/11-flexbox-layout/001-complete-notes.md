---
{
  "schemaVersion": 1,
  "id": "css-phase-3-layout-mastery-flexbox-layout-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 11: Flexbox Layout — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 3",
    "Chapter 11",
    "Flexbox",
    "Flex Container",
    "Flex Items"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 11: Flexbox Layout",
  "difficulty": "intermediate",
  "estimatedMinutes": 22
}
---
Flexbox stands for Flexible Box Layout. It is a one-dimensional layout system used to arrange elements in a row or column. It distributes space along a main axis and aligns items along a cross axis, making it one of the most important CSS concepts for frontend development.

## 11.1 Flex container and flex items

```html
<div class="container">
    <div class="item">1</div>
    <div class="item">2</div>
    <div class="item">3</div>
</div>
```

```css
.container {
    display: flex;
}
```

The parent becomes the flex container, and its in-flow direct children become flex items. Absolute-positioned children and children that are not rendered do not become flex items in the same way. Text nodes that are direct children of a flex container are wrapped in anonymous flex items.

Only direct children are flex items; grandchildren are laid out by their own display rules unless they become flex containers themselves.

## 11.2 Main axis and cross axis

For `flex-direction: row` in a typical horizontal writing mode, the main axis is horizontal and the cross axis is vertical. Main-start is the left side and main-end is the right side; cross-start is the top and cross-end is the bottom.

For `flex-direction: column`, the axes are reversed: the main axis runs vertically from top to bottom, and the cross axis runs horizontally. Alignment properties always refer to the current main or cross axis, so `justify-content` aligns along the main axis and `align-items` aligns along the cross axis.

## 11.3 justify-content

`justify-content` controls alignment along the main axis. Common values are:

| Value | Free space distribution |
| --- | --- |
| `flex-start` | Items pack at the main-start |
| `flex-end` | Items pack at the main-end |
| `center` | Items gather in the center |
| `space-between` | First and last items touch the edges; space is placed between items |
| `space-around` | Each item receives space on both sides, so edge gaps are half-sized |
| `space-evenly` | Equal space is placed before, between and after items |

```css
.container {
    display: flex;
    justify-content: space-between;
}
```

For example, a three-item row with `justify-content: space-between` places the first item at the left, the last at the right and the middle item centered in the remaining space. `justify-content` has no effect on a single line when there is no positive free space along the main axis.

## 11.4 align-items

`align-items` controls alignment along the cross axis.

```css
.container {
    display: flex;
    align-items: center;
}
```

Common values:

- `flex-start`: align items at the cross-start.
- `center`: center items along the cross axis.
- `flex-end`: align items at the cross-end.
- `stretch`: stretch items with auto cross size to fill the flex line.
- `baseline`: align items using their first text baselines.

The default is `stretch`, which is why flex items can appear to have equal heights even without an explicit height. Set `align-items: center` to vertically center items of different heights in a row.

## 11.5 align-content

`align-content` controls how multiple flex lines are distributed along the cross axis when additional space is available.

```css
.container {
    display: flex;
    flex-wrap: wrap;
    align-content: space-between;
    height: 400px;
}
```

Unlike `align-items`, it does not align individual items within a single flex line. It only has an effect on multi-line flex containers with free cross-axis space. Values include `flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly` and `stretch`.

## 11.6 flex-direction

`flex-direction` defines the direction of the main axis.

```css
.container {
    display: flex;
    flex-direction: row;
}
```

| Value | Main axis | Main-start to main-end |
| --- | --- | --- |
| `row` | Horizontal | Left to right in LTR writing mode |
| `row-reverse` | Horizontal | Right to left |
| `column` | Vertical | Top to bottom |
| `column-reverse` | Vertical | Bottom to top |

Visual reversal changes the order users perceive; avoid `row-reverse` and `column-reverse` when they would create a mismatch between reading order and keyboard focus order.

## 11.7 flex-wrap

`flex-wrap` determines whether items can wrap onto additional flex lines.

```css
.container {
    display: flex;
    flex-wrap: wrap;
}
```

| Value          | Meaning                           |
| -------------- | --------------------------------- |
| `nowrap`       | Single flex line                  |
| `wrap`         | Multiple lines when necessary     |
| `wrap-reverse` | Reverses cross-axis line stacking |

The default is `nowrap`. With wrapping enabled, items that do not fit on one line move to a new line instead of shrinking indefinitely. Also consider `flex-flow`, a shorthand for `flex-direction` and `flex-wrap`.

## 11.8 gap

`gap` creates spacing between flex items and flex lines.

```css
.container {
    display: flex;
    gap: 20px;
}
```

Separate gaps:

```css
row-gap: 10px;
column-gap: 20px;
```

Unlike margins, `gap` creates space only between items and does not add extra space at the outer edges of the container. It works for both single-line and multi-line flex containers.

### Interactive Flexbox playground reference

Start with these values and modify one at a time:

```css
.container {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    align-content: stretch;
    gap: 10px;
}
```

This playground starts with three items. Try changing `flex-direction` to `column`, enabling wrapping, and testing `align-content` after giving the container extra height.

## 11.9 flex-grow

`flex-grow` determines how flex items share positive remaining space.

```css
.item1 {
    flex-grow: 1;
}

.item2 {
    flex-grow: 2;
}

.item3 {
    flex-grow: 1;
}
```

If their flex bases are zero and no minimum-size constraints interfere, the available space is distributed in a 1:2:1 ratio. `flex-grow` is a factor, not a percentage: if only one item has a positive grow value, it receives all remaining space. Percentages are invalid for `flex-grow`.

## 11.10 flex-shrink

`flex-shrink` determines how items shrink when there is insufficient space.

```css
.item {
    flex-shrink: 1;
}

.logo {
    flex-shrink: 0;
}
```

The default shrink factor is `1`. Setting `0` prevents an item from shrinking, which is useful for logos, icons and fixed-size controls. The actual shrink amount depends on both the shrink factor and the flex base size, so larger items generally absorb more shrinkage for the same factor.

## 11.11 flex-basis

`flex-basis` defines the initial main-axis size of a flex item before flexible space distribution.

```css
.item {
    flex-basis: 200px;
}
```

`flex-basis` can be a length, percentage, `content`, `auto` or `0`. When it is `auto`, the browser falls back to the item's main-size property (`width` for rows, `height` for columns), or to content size. A basis of `0` makes growth ratios easier to predict.

### Flex shorthand

```css
.item {
    flex: 1 1 200px;
}
```

Equivalent to:

```css
.item {
    flex-grow: 1;
    flex-shrink: 1;
    flex-basis: 200px;
}
```

The `flex` shorthand is preferred for readability. `flex: 1` expands to `flex-grow: 1`, `flex-shrink: 1` and `flex-basis: 0%`. `flex: auto` means `1 1 auto`, and `flex: none` means `0 0 auto`.

### Interactive flex-grow demonstration reference

With three items using grow values `1`, `2` and `1`, and all flex bases set to `0`, the available space is divided in the ratio 1:2:1. Item 2 receives twice as much space as Item 1 and Item 3.

## 11.12 align-self

`align-self` overrides the container's `align-items` property for an individual flex item.

```css
.container {
    display: flex;
    align-items: flex-start;
}

.special {
    align-self: flex-end;
}
```

It accepts the same alignment values as `align-items` plus `auto`, which inherits the container's `align-items` value. This is useful when one item needs to sit differently without changing every item in the line.

## 11.13 order

`order` changes the visual order of flex items.

```css
.item1 {
    order: 3;
}

.item2 {
    order: 1;
}

.item3 {
    order: 2;
}
```

Visual output: Item 2 → Item 3 → Item 1. The default `order` is `0`, and items with equal order keep their source/DOM order. The DOM order remains unchanged. Avoid using visual reordering when it would make keyboard navigation or screen reader order confusing, because focus and reading order still follow the DOM unless separately managed.

## Mini-Project: Flexbox Navbar (11.14 Practical Project)

### HTML

```html
<nav class="navbar">

    <a class="logo" href="/">LWS</a>

    <ul class="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/courses">Courses</a></li>
        <li><a href="/about">About</a></li>
    </ul>

    <button class="login">Login</button>

</nav>
```

### CSS

```css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    background: #0f172a;
}

.logo {
    color: #60a5fa;
    font-size: 24px;
    font-weight: 700;
    text-decoration: none;
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 24px;
    list-style: none;
    margin: 0;
    padding: 0;
}

.nav-links a {
    color: white;
    text-decoration: none;
}

.login {
    background: #2563eb;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 8px;
}
```

### How it works

The `.navbar` is a flex container that distributes the logo, links and login button horizontally with space between them. The `.nav-links` list is itself a flex container so its items sit in a row with a consistent gap. `align-items: center` vertically centers the three groups.

### Extensions and accessibility

```css
.nav-links a:focus-visible,
.login:focus-visible,
.logo:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 3px;
}

.login {
    cursor: pointer;
}

.login {
    flex-shrink: 0;
}
```

On small screens, wrap the navigation or switch the links to a vertical layout. The supplied example is a foundational desktop navbar; responsive behavior is developed in Chapters 14 and 15.

### Acceptance checklist

- [ ] The logo, links and login button are aligned in one row at wide widths.
- [ ] `justify-content: space-between` separates the three groups.
- [ ] The links are evenly spaced with `gap` and have no list bullets.
- [ ] Focus indicators are visible for links and buttons.
- [ ] The navbar does not overflow at narrow widths after adding responsive behavior.

## Key Points to Remember

- Flexbox is a one-dimensional layout system for rows or columns.
- A flex container is created with `display: flex` or `inline-flex`; its in-flow direct children become flex items.
- `justify-content` aligns along the main axis; `align-items` aligns items on the cross axis.
- `align-content` distributes multiple flex lines, not individual items on one line.
- `flex-direction` sets the main axis; `flex-wrap` allows multiple lines.
- `gap` spaces items without edge margins.
- `flex-grow` shares positive free space; `flex-shrink` handles negative free space; `flex-basis` sets the initial main size.
- The `flex` shorthand combines grow, shrink and basis.
- `align-self` overrides `align-items` for one item; `order` changes visual order only.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Applying flex item properties to the container | Put `justify-content`, `align-items` and `gap` on the flex container; put `flex`, `align-self` and `order` on items |
| Confusing the main axis and cross axis | Identify `flex-direction` first; `justify-content` always acts on the main axis |
| Expecting `align-items: center` to work without a defined container height | Cross-axis alignment needs free space in the cross axis; give the container an appropriate height or line size |
| Using `align-content` on a single-line flex container | Enable `flex-wrap: wrap` and ensure multiple lines and extra cross-axis space exist |
| Forgetting that `flex-shrink` defaults to `1` | Set `flex-shrink: 0` on fixed-size logos/icons to prevent squashing |
| Using `flex-grow` percentages | Use unitless non-negative numbers for grow/shrink factors |
| Expecting `order` to change DOM/keyboard order | Remember visual order can differ from keyboard and screen reader order; use carefully |
| Adding `gap` and margins to space items | Use `gap` for consistent spacing between items and avoid double spacing |

## Practice Tasks

1. Create a flex container with three differently sized items and compare `justify-content` values.
2. Change `flex-direction` between `row`, `row-reverse`, `column` and `column-reverse`.
3. Test `align-items` values on items with different heights using a tall container.
4. Enable wrapping and test `align-content` with several lines.
5. Create a fixed-width logo plus flexible search bar using `flex-shrink: 0` and `flex: 1`.
6. Compare `flex: 1`, `flex: auto` and `flex: none` on three items.
7. Use `align-self` to move one item to the bottom of its line.
8. Reorder three items visually with `order` and test keyboard navigation.
9. Build the flex navbar mini project and add visible focus styles.
10. Add a responsive wrap or column layout to the navbar for narrow screens.

## Interview Questions

**1. What is Flexbox?**  
It is a one-dimensional CSS layout system for arranging and distributing items in a row or column with flexible sizing and alignment.

**2. What is the difference between a flex container and a flex item?**  
A flex container is an element with `display: flex` or `inline-flex`; its in-flow direct children become flex items.

**3. What are the main axis and cross axis?**  
The main axis is the direction defined by `flex-direction`; the cross axis runs perpendicular to it.

**4. Differentiate `justify-content` and `align-items`.**  
`justify-content` spaces or aligns items along the main axis; `align-items` aligns items along the cross axis.

**5. Explain `align-items` and `align-content`.**  
`align-items` aligns individual items within a flex line; `align-content` distributes multiple flex lines along the cross axis when extra space exists.

**6. Explain `flex-grow`, `flex-shrink` and `flex-basis`.**  
`flex-grow` shares extra space, `flex-shrink` controls shrinking when space is insufficient and `flex-basis` sets the initial main-axis size before flexible sizing.

**7. What does `flex: 1` mean?**  
It is shorthand for `flex-grow: 1; flex-shrink: 1; flex-basis: 0%`.

**8. Why does a logo sometimes get squashed in a flex row?**  
Flex items can shrink by default because `flex-shrink` defaults to `1`. Set `flex-shrink: 0` to preserve its size.

**9. What does `align-self` do?**  
It overrides the container's `align-items` value for one specific flex item.

**10. What is the risk of using `order`?**  
It changes only visual order, so keyboard focus and screen reader reading order may differ from what sighted users see. Avoid confusing reorderings.

## Quick Revision Checklist

- [ ] I can identify flex containers, flex items, main axis and cross axis.
- [ ] I can use `justify-content`, `align-items` and `align-content` correctly.
- [ ] I know all `flex-direction` and `flex-wrap` values.
- [ ] I can space items with `gap`.
- [ ] I can explain the `flex` shorthand.
- [ ] I can keep fixed items from shrinking with `flex-shrink: 0`.
- [ ] I can align one item with `align-self` and understand `order` risks.
- [ ] I completed the Flexbox Navbar mini project.
