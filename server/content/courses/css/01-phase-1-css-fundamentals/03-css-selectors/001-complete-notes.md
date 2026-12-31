---
{
  "schemaVersion": 1,
  "id": "css-phase-1-fundamentals-css-selectors-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 3: CSS Selectors — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 1",
    "Chapter 3",
    "Selectors",
    "Pseudo-classes",
    "Pseudo-elements"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 3: CSS Selectors",
  "difficulty": "beginner",
  "estimatedMinutes": 18
}
---
CSS selectors are patterns used to select HTML elements that need to be styled. Choosing the right selector keeps styles precise, reusable and easy to override later.

## 3.1 Universal Selector

The universal selector `*` selects all elements within its matching scope.

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
```

It is commonly used in CSS resets. Because it matches many elements, use it deliberately; prefer component-level rules for complex pages instead of applying heavy styles globally.

## 3.2 Element Selector

Selects elements according to their HTML tag name.

```css
h1 {
    color: blue;
}

p {
    font-size: 18px;
}

button {
    background-color: green;
}
```

Element selectors are simple but can affect every matching tag in the document. Scope them with a class when styling a specific component.

## 3.3 Class Selector

Selects elements with a specific class attribute. It starts with a dot (`.`).

```html
<p class="highlight">First paragraph</p>
<p>Second paragraph</p>
<p class="highlight">Third paragraph</p>
```

```css
.highlight {
    color: red;
    font-weight: bold;
}
```

A class can be reused on multiple elements, and one element can have multiple space-separated classes. Classes are the preferred hook for reusable component styles.

## 3.4 ID Selector

Selects an element using its ID attribute. It starts with `#`.

```html
<h1 id="main-title">Learn CSS</h1>
```

```css
#main-title {
    color: purple;
    font-size: 32px;
}
```

An ID should be unique within an HTML document. IDs have higher specificity than classes, so avoid using IDs for ordinary styling and reserve them for specific anchors, labelling relationships or when necessary.

## 3.5 Grouping Selector

Applies the same styles to multiple selectors using commas.

```css
h1, h2, h3 {
    color: navy;
    font-family: Arial, sans-serif;
}
```

This reduces unnecessary code duplication. One invalid selector in a comma-separated list can invalidate the entire selector list in older CSS behaviour, so test carefully.

## 3.6 Descendant Selector

Selects matching elements nested anywhere inside another matching element.

```css
.container p {
    color: blue;
}
```

The selector matches every paragraph descendant of `.container`, regardless of nesting depth.

## 3.7 Child Selector

Selects only direct children using the `>` combinator.

```css
.container > p {
    color: red;
}
```

### Descendant vs Child Selector

```html
<div class="container">
    <p>Direct child paragraph</p>
    <section>
        <p>Nested descendant paragraph</p>
    </section>
</div>
```

```css
.container p {
    color: blue;
}

.container > p {
    color: red;
}
```

Output:

```text
Direct child paragraph      → red (matches both rules; child rule comes later)
Nested descendant paragraph → blue (matches only .container p)
```

Use the child combinator when the structure must be direct; use the descendant combinator for broader scope inside a component.

## 3.8 Adjacent Sibling Selector

Selects the immediately following sibling using `+`.

```css
h2 + p {
    color: red;
}
```

```html
<h2>Heading</h2>
<p>Selected paragraph</p>
<p>Not selected</p>
```

Only the first `p` immediately after the `h2` is selected.

## 3.9 General Sibling Selector

Selects all matching subsequent siblings using `~`.

```css
h2 ~ p {
    color: blue;
}
```

Both selectors require the elements to share the same parent. Sibling combinators are useful for spacing or styling elements based on their neighbours without adding extra classes.

## 3.10 Attribute Selectors

Attribute selectors select elements according to their attributes or attribute values.

| Selector | Meaning |
| --- | --- |
| `[disabled]` | Has the disabled attribute |
| `[type="text"]` | Exact attribute value |
| `[class~="active"]` | Contains a matching word |
| `[lang\|="en"]` | Matches `en` or an `en-` prefix |
| `[href^="https"]` | Starts with `https` |
| `[href$=".pdf"]` | Ends with `.pdf` |
| `[href*="google"]` | Contains `google` |

Matching modifiers such as `i` allow case-insensitive matching:

```css
input[type="email" i] {
    border-color: blue;
}
```

### Example

```css
input[type="email"] {
    border: 2px solid blue;
}

input[type="password"] {
    border: 2px solid purple;
}

button[disabled] {
    opacity: 0.5;
}
```

Attribute selectors are common for styling form inputs, external links, file links and disabled controls without adding extra classes.

## 3.11 Pseudo-classes

A pseudo-class selects an element based on a particular state or condition. It uses a single colon (`:`).

```css
button:hover {
    background-color: darkblue;
}

button:active {
    transform: scale(0.95);
}

input:focus {
    border-color: blue;
}
```

### Common pseudo-classes

| Pseudo-class | Purpose |
| --- | --- |
| `:hover` | Pointer hovering |
| `:active` | Element being activated |
| `:focus` | Element has focus |
| `:focus-visible` | Focus indicator is appropriate for the input method |
| `:checked` | Checked input |
| `:disabled` | Disabled element |
| `:first-child` | First child of its parent |
| `:last-child` | Last child of its parent |
| `:nth-child(2)` | Second child of its parent |
| `:not()` | Excludes matching elements |
| `:valid` | Valid form input |
| `:invalid` | Invalid form input |

Examples of structural and functional pseudo-classes:

```css
li:first-child {
    font-weight: bold;
}

li:nth-child(2n) {
    background-color: #f1f5f9;
}

button:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 2px;
}

button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
}
```

Never remove focus indicators without providing a visible replacement. Use `:focus-visible` to show focus rings for keyboard users while avoiding unnecessary rings for mouse clicks.

## 3.12 Pseudo-elements

Pseudo-elements style a particular part of an element or generate additional styled content. They generally use double colons (`::`).

```css
p::first-letter {
    font-size: 40px;
    color: red;
}

p::first-line {
    font-weight: bold;
}

input::placeholder {
    color: gray;
}
```

### Before and after pseudo-elements

```css
h2::before {
    content: "★ ";
    color: orange;
}

h2::after {
    content: " ★";
    color: orange;
}
```

For a heading containing `Learn CSS`, the generated result is:

```text
★ Learn CSS ★
```

Generated content using `::before` and `::after` is inserted into the rendered page. The `content` property is required for generated text; keep generated content decorative and avoid inserting meaningful information only through CSS.

### Pseudo-class vs Pseudo-element

| Pseudo-class | Pseudo-element |
| --- | --- |
| Selects a state or condition | Styles a specific part |
| Single colon | Double colon |
| `:hover` | `::before` |
| `:focus` | `::after` |
| `:checked` | `::first-letter` |

## Mini-Project: Interactive Navigation Bar

Create a navigation bar with three links, one disabled button and a heading with decorative stars.

Requirements:

1. Use an element selector for base link colour and a `.nav-link` class for layout.
2. Use `:hover` and `:focus-visible` states for keyboard and pointer feedback.
3. Use an adjacent sibling selector or attribute selector for an active indicator.
4. Add `::before` decoration to a section heading using `content`.
5. Style an external link with `a[href^="https"]` and a disabled button with `button:disabled`.

Acceptance checklist:

- All three links are keyboard reachable with a visible focus ring.
- Hover and focus styles are clearly distinguishable.
- Generated content does not replace essential link text.
- Selector choices are intentional; no unnecessary IDs are used for styling.
- The layout remains readable at narrow widths.

## Key Points to Remember

- `*` selects all elements; element selectors select by tag; `.class` selects by class; `#id` selects one unique ID.
- Group selectors with commas to share declarations.
- Descendant (` `) selects any nested matching element; child (`>`) selects direct children only.
- Adjacent sibling (`+`) selects the immediate next sibling; general sibling (`~`) selects all following siblings with the same parent.
- Attribute selectors target attributes and attribute value patterns.
- Pseudo-classes (`:`) style states; pseudo-elements (`::`) style parts or generate content.
- Prefer reusable classes and low-specificity selectors for maintainable CSS.
- Preserve accessible `:focus-visible` styles and respect semantic HTML.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Styling everything with IDs | Use classes for reusable component styles and reserve IDs for uniqueness needs |
| Forgetting the `.` or `#` prefix | `.highlight` targets a class; `#main-title` targets an ID |
| Confusing `>` and the space combinator | `>` targets direct children only; space targets all descendants |
| Confusing `+` and `~` | `+` targets the next sibling; `~` targets all following siblings |
| Using one colon for pseudo-elements | Use `::before`, `::after`, `::first-letter` for pseudo-elements |
| Forgetting `content` on `::before` or `::after` | Add `content: "";` or real decorative text |
| Removing outlines without a replacement | Provide a clear `:focus-visible` style |
| Nesting selectors too deeply | Keep selectors short and component-scoped |
| Using `:hover` as the only interaction state | Also support keyboard focus and active states |

## Practice Tasks

1. Write selectors for all elements, one tag, one class, one ID and a grouped set of headings.
2. Create a parent container with a direct paragraph and a nested paragraph; style only the direct child with `>`.
3. Build a list where the first item is bold and every second item has a background colour.
4. Style all links beginning with `https` differently from internal links using attribute selectors.
5. Create a button with `:hover`, `:active`, `:focus-visible` and `:disabled` styles.
6. Use `::first-letter` and `::before`/`::after` to decorate a heading and paragraph.
7. Compare the output of `h2 + p` and `h2 ~ p` with three paragraphs after a heading.

## Interview Questions

**1. What is the difference between a class selector and an ID selector?**  
A class selector starts with `.` and can be reused on many elements. An ID selector starts with `#` and should be unique in the document; IDs also have higher specificity.

**2. What is the descendant selector?**  
A selector written as `A B` that matches any `B` nested anywhere inside `A`.

**3. What is the difference between `>` and a space in a selector?**  
Space selects any descendant at any depth; `>` selects only direct children.

**4. What is the difference between `+` and `~`?**  
`+` selects the immediately following sibling; `~` selects all following siblings that share the same parent.

**5. What is a pseudo-class? Give examples.**  
A pseudo-class selects an element in a particular state, such as `:hover`, `:focus`, `:checked`, `:first-child` and `:not()`.

**6. What is a pseudo-element? Give examples.**  
A pseudo-element styles a specific portion of an element or generates content, such as `::before`, `::after`, `::first-letter` and `::placeholder`.

**7. What is the difference between `:first-child` and `:first-of-type`?**  
`:first-child` requires the element to be the first child of its parent regardless of type; `:first-of-type` selects the first sibling of that element's type.

**8. How do attribute selectors work?**  
They match elements by the presence of an attribute or patterns in its value, such as exact match, prefix, suffix, substring or whitespace-separated word.

**9. What is the universal selector?**  
`*` matches all elements in scope and is often used in resets, though it should be used carefully in large projects.

**10. Why is `:focus-visible` preferred over removing outlines?**  
It keeps accessible keyboard focus indicators while usually avoiding a focus ring after a mouse click.

## Quick Revision Checklist

- [ ] I can use universal, element, class, ID and grouping selectors correctly.
- [ ] I can write descendant, child, adjacent sibling and general sibling selectors.
- [ ] I can match attributes by exact value, prefix, suffix, substring and word.
- [ ] I can explain the difference between pseudo-classes and pseudo-elements.
- [ ] I can style interaction states including hover and keyboard focus.
- [ ] I can generate decorative content with `::before` and `::after`.
- [ ] I avoid overusing IDs and overly deep selectors.
- [ ] I built the Interactive Navigation Bar mini project.
