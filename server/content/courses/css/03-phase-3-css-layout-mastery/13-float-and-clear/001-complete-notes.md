---
{
  "schemaVersion": 1,
  "id": "css-phase-3-layout-mastery-float-and-clear-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 13: Float & Clear — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 3",
    "Chapter 13",
    "Float",
    "Clear",
    "Layout Alternatives"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 13: Float & Clear",
  "difficulty": "intermediate",
  "estimatedMinutes": 14
}
---
Floats were historically used to build multi-column page layouts, and they remain useful for wrapping text around images and small inline shapes. This chapter explains `float`, `clear`, float containment, clearfix techniques and modern alternatives such as Flexbox, Grid and `display: flow-root`.

## 13.1 float: left

Moves an element toward the left side and allows surrounding inline content to wrap around it.

```css
img {
    float: left;
    width: 150px;
    margin-right: 20px;
}
```

A floated element is taken out of normal block flow for its siblings' block boxes, but surrounding inline content such as text wraps around it. The float shifts toward the left edge of its containing block and stays within that block. Subsequent block elements may overlap the float area unless they establish their own formatting context or clear it.

Floated elements are blockified when they are inline-level, and their width shrinks to fit content unless an explicit width is set. That is why setting a width and margin on floated images is common.

## 13.2 float: right

Moves an element toward the right side.

```css
img {
    float: right;
    width: 150px;
    margin-left: 20px;
}
```

The surrounding text wraps to the left of a right-floated image. The visual result of `float: left` versus `float: right` differs mainly in which side the image occupies and which side the text flows around. Use margins on the side facing the text so content does not touch the image.

## 13.3 clear

Prevents an element from appearing alongside relevant floated elements.

```css
.footer {
    clear: both;
}
```

| Value   | Meaning             |
| ------- | ------------------- |
| `none`  | No clearing         |
| `left`  | Clears left floats  |
| `right` | Clears right floats |
| `both`  | Clears both sides   |

`clear` adds clearance above an element so it moves below the relevant preceding floats. `clear: both` is common after old float-based columns so the footer starts below both columns.

## 13.4 Float-based layouts

Before Flexbox and Grid, developers commonly used floats to create multi-column layouts.

```css
.sidebar {
    float: left;
    width: 25%;
}

.main {
    float: right;
    width: 75%;
}

.footer {
    clear: both;
}
```

This approach is harder to maintain for modern responsive websites. Floats require explicit widths, careful clearfix handling, extra clearing elements or pseudo-elements, and responsive stacking often needs additional rules. However, understanding float layouts helps when maintaining legacy codebases and older email templates.

## 13.5 Clearing floats

A parent containing only floated children may not expand to contain them as expected, because floats are taken out of normal flow. This is called collapsed-parent behavior and can cause the next section to overlap or wrap around content.

Traditional clearfix solution:

```css
.container::after {
    content: "";
    display: block;
    clear: both;
}
```

Modern solution:

```css
.container {
    display: flow-root;
}
```

`flow-root` creates a new block formatting context that contains its floats. Other ways to establish a block formatting context include `overflow: hidden` or `overflow: auto`, but those can clip shadows or add unwanted scrollbars. `display: flow-root` is explicitly intended for containing floats without those side effects.

### Complete float containment example

```html
<section class="article flow-container">
    <img class="article-image" src="css.jpg" alt="CSS code on a screen">
    <h2>Learning CSS Layout</h2>
    <p>
        Text wraps around this floated image. The container contains the float
        because it establishes a new block formatting context with flow-root.
    </p>
</section>

<div class="footer">Footer starts below the floated content.</div>
```

```css
.flow-container {
    display: flow-root;
    max-width: 720px;
    margin-inline: auto;
    padding: 20px;
    background: #f8fafc;
}

.article-image {
    float: left;
    width: min(40%, 200px);
    height: auto;
    margin: 0 20px 12px 0;
    border-radius: 12px;
}

.footer {
    clear: both;
    padding: 16px;
    background: #0f172a;
    color: white;
}
```

## 13.6 Modern alternatives

Use Flexbox for row-based or column-based components, Grid for complex layouts and Float primarily for wrapping text around images.

| Need | Recommended tool |
| --- | --- |
| Text wrapping around an image | `float` |
| Row/column navigation or toolbar | Flexbox |
| Two-dimensional page or card layout | CSS Grid |
| Page layout with sidebar and main | Grid or Flexbox |
| Legacy float layout containment | `display: flow-root` or clearfix |

## Mini-Project: Magazine Article with Floated Image

Build a responsive article where an image floats beside text and the article container properly contains the float.

### Requirements

- Float an image to the left with spacing between the image and text.
- Wrap the article in a `display: flow-root` container.
- Add a caption and a clear footer below the article.
- Create a second float-right example and compare the two layouts.
- Ensure the image has a meaningful `alt` attribute and never causes horizontal scrolling.

### HTML

```html
<main class="page">
    <article class="story">
        <img class="photo photo-left"
             src="css-layout.jpg"
             alt="Diagram of a CSS layout">
        <h1>Understanding Float</h1>
        <p>
            Floats let inline content wrap around an element. They are ideal for
            magazine-style images, pull quotes and small decorative shapes inside
            flowing text.
        </p>
        <p>
            With <code>display: flow-root</code> on the article container, the
            article expands to include its floated image without requiring an
            empty clearing element.
        </p>
    </article>

    <article class="story">
        <img class="photo photo-right"
             src="css-clear.jpg"
             alt="Diagram of clearing floats">
        <h2>Clearing Floats</h2>
        <p>
            A right-floated image demonstrates the opposite wrap direction.
            A footer with <code>clear: both</code> starts beneath both floated
            examples and keeps the document flow predictable.
        </p>
    </article>

    <footer class="footer">End of article collection</footer>
</main>
```

### CSS

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 24px;
    font: 16px/1.7 Arial, sans-serif;
    background: #f8fafc;
    color: #0f172a;
}

.page {
    max-width: 760px;
    margin-inline: auto;
}

.story {
    display: flow-root;
    margin-bottom: 20px;
    padding: 24px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
}

.photo {
    width: min(40%, 220px);
    height: auto;
    margin-bottom: 12px;
    border-radius: 12px;
}

.photo-left {
    float: left;
    margin-right: 20px;
}

.photo-right {
    float: right;
    margin-left: 20px;
}

.story h1,
.story h2 {
    margin-top: 0;
    line-height: 1.2;
}

.footer {
    clear: both;
    padding: 16px;
    background: #0f172a;
    color: white;
    text-align: center;
}
```

### Acceptance checklist

- [ ] Both floats wrap text around the image as expected.
- [ ] Each `.story` container contains its float because of `display: flow-root`.
- [ ] The footer clears both floats and starts below the articles.
- [ ] Images scale down on narrow screens without overflowing.
- [ ] The page has no horizontal scrollbar at 320px.

## Key Points to Remember

- `float: left` and `float: right` remove an element from normal block flow and let inline content wrap around it.
- Floats are placed within their containing block and stay on the specified side.
- `clear` moves an element below preceding floats; values are `none`, `left`, `right` and `both`.
- A parent with only floated children can collapse in height unless it establishes a new block formatting context.
- Modern containment uses `display: flow-root`; traditional clearfix uses a `::after` pseudo-element.
- Use floats mainly for text wrapping around images or small inline shapes.
- Use Flexbox and Grid for modern multi-column and responsive layout.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Using floats for whole-page responsive layouts | Use Grid or Flexbox; reserve floats for text wrapping and legacy maintenance |
| Forgetting to clear a footer after floated columns | Add `clear: both` to the footer or contain floats in a formatting context |
| Using a parent with only floats and expecting auto height | Add `display: flow-root` or an appropriate clearfix |
| Using `overflow: hidden` everywhere to contain floats | Prefer `display: flow-root` to avoid clipping and unwanted scrollbars |
| Floating a wide image without margins | Add margin on the side facing the text and constrain the width |
| Migrating float order assumptions to Flexbox/Grid | Rebuild layout with modern sizing and gap rules instead of relying on float clearing |
| Forgetting screen reader alternatives for graphic floats | Provide meaningful `alt` text or mark purely decorative images appropriately |

## Practice Tasks

1. Float an image left inside a paragraph and add spacing between text and image.
2. Float a second image right and compare the text wrapping.
3. Add a footer with `clear: both` below two float columns.
4. Build a sidebar/main float layout with percentages and clear the footer.
5. Reproduce the collapsed parent problem with floats and fix it with a clearfix.
6. Fix the same problem using `display: flow-root`.
7. Test a float layout at narrow widths and explain why modern layouts are easier.
8. Rebuild the Magazine Article mini project with one left and one right float.
9. Check the article for horizontal overflow at 320px.
10. List three layout tasks where Flexbox or Grid is a better choice than float.

## Interview Questions

**1. What does `float` do?**  
It moves an element to the left or right side of its containing block and allows surrounding inline content to wrap around it.

**2. What is the difference between `float: left` and `float: right`?**  
Left floats sit at the left edge with text wrapping on the right; right floats sit at the right edge with text wrapping on the left.

**3. What does `clear` do?**  
It moves an element below preceding floats on the specified side(s), using values `left`, `right`, `both` or `none`.

**4. Why can a parent collapse when it contains only floated children?**  
Floats are taken out of normal flow, so the parent's auto height calculation does not include them unless the parent establishes a formatting context or clears them.

**5. What is clearfix?**  
A technique that adds a pseudo-element after floated children with `content: ""`, `display: block` and `clear: both` so the parent expands to contain the floats.

**6. What is `display: flow-root`?**  
A display value that creates a new block formatting context, containing floats and preventing child margins from collapsing through the container without requiring clearfix hacks.

**7. How were floats used for layouts before Flexbox and Grid?**  
Columns were floated left or right with explicit percentage widths, and footers or following sections used `clear: both` to start below the columns.

**8. Why are floats harder for responsive layouts?**  
They require explicit widths and clearing, and changing multi-column layouts into stacked mobile layouts usually needs additional media queries and careful ordering.

**9. When is float still the right tool?**  
When inline content needs to wrap around an image, pull quote or small shape within an article.

**10. What is the modern alternative to float-based layouts?**  
Flexbox for one-dimensional rows/columns and CSS Grid for two-dimensional layouts.

## Quick Revision Checklist

- [ ] I can float an element left and right with appropriate margins.
- [ ] I can clear floats with `clear: both` and explain all `clear` values.
- [ ] I understand why a parent with floated children can collapse.
- [ ] I can use both clearfix and `display: flow-root`.
- [ ] I know when float is appropriate versus Flexbox or Grid.
- [ ] I can build a magazine-style article with wrapped text.
- [ ] I completed the Magazine Article with Floated Image mini project.
