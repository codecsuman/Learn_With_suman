---
{
  "schemaVersion": 1,
  "id": "css-phase-2-styling-typography-text-and-typography-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 6: Text & Typography — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 2",
    "Chapter 6",
    "Typography",
    "Fonts",
    "Google Fonts"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 6: Text & Typography",
  "difficulty": "beginner",
  "estimatedMinutes": 18
}
---
Typography is the technique of styling and arranging text so a website is readable, attractive and user-friendly. CSS typography controls the font family, font size, font weight, text alignment, spacing, decoration and other text-related properties. This chapter covers the core text properties, font fallback behaviour, font sizing units, web fonts and the `font` shorthand.

## 6.1 CSS color

The `color` property defines the foreground colour of an element, primarily its text.

**Syntax:**

```css
selector {
    color: value;
}
```

**Example:**

```css
h1 {
    color: blue;
}

p {
    color: #334155;
}

span {
    color: rgb(255, 0, 0);
}
```

Different ways of defining colours:

| Color format | Example                   |
| ------------ | ------------------------- |
| Color name   | `red`                     |
| HEX          | `#FF0000`                 |
| RGB          | `rgb(255, 0, 0)`          |
| RGBA         | `rgba(255, 0, 0, 0.5)`    |
| HSL          | `hsl(0, 100%, 50%)`       |
| HSLA         | `hsla(0, 100%, 50%, 0.5)` |
| Modern RGB   | `rgb(255 0 0 / 50%)`      |

The `color` property is inherited by child elements unless overridden. Use `color` for text and foreground details such as borders that use `currentColor`; use `background-color` for backgrounds.

```css
.article {
    color: #1e293b;
}

.article .note {
    color: #64748b;
}
```

Always check contrast between text and its background so content remains readable for low-vision users and in bright environments.

## 6.2 font-family

The `font-family` property specifies the typeface used to display text.

```css
body {
    font-family: Arial, Helvetica, sans-serif;
}
```

### How it works

The browser reads the font list from left to right. It first checks whether Arial is available. If not, it checks Helvetica. If neither is available, it uses a generic fallback such as the system's default `sans-serif` font. Always end a font stack with an appropriate generic family so the browser has a dependable final choice.

### Types of font families

| Family type | Characteristics | Common use |
| --- | --- | --- |
| Serif | Traditional fonts with decorative strokes | Books, articles and editorial layouts |
| Sans-serif | Clean fonts without decorative strokes | Modern websites and user interfaces |
| Monospace | Every character occupies equal width | Programming and code examples |
| Cursive | Handwriting-style fonts | Invitations and decorative accents |
| Fantasy | Decorative fonts for creative designs | Display headings and playful designs |

```css
.heading {
    font-family: Georgia, serif;
}

.paragraph {
    font-family: Arial, sans-serif;
}

.code {
    font-family: "Courier New", monospace;
}
```

Font names containing spaces should generally be enclosed in quotation marks, as shown with `"Courier New"`. Generic family keywords such as `serif` and `sans-serif` are not quoted.

## 6.3 font-size

The `font-size` property controls the size of text.

```css
h1 {
    font-size: 36px;
}

h2 {
    font-size: 2rem;
}

p {
    font-size: 16px;
}
```

### Font-size units

| Unit  | Description                                            |
| ----- | ------------------------------------------------------ |
| `px`  | CSS pixels                                             |
| `em`  | Relative to inherited font size when setting font-size |
| `rem` | Relative to the root element's font size               |
| `%`   | Percentage of inherited font size                      |
| `vw`  | Relative to viewport width                             |
| `vh`  | Relative to viewport height                            |

### Example of em and rem

```css
html {
    font-size: 16px;
}

.parent {
    font-size: 20px;
}

.child1 {
    font-size: 2em;
}

.child2 {
    font-size: 2rem;
}
```

Output:

- `child1` = 2 × 20 = 40px
- `child2` = 2 × 16 = 32px

Using `rem` helps maintain consistent and scalable typography across a website. When a user changes their browser's default font size, `rem` sizes scale from the root while fixed `px` declarations may not.

## 6.4 font-weight

The `font-weight` property controls the thickness of text.

```css
h1 {
    font-weight: 700;
}

h2 {
    font-weight: 600;
}

p {
    font-weight: 400;
}
```

| Value | Meaning     |
| ----- | ----------- |
| 100   | Thin        |
| 200   | Extra light |
| 300   | Light       |
| 400   | Normal      |
| 500   | Medium      |
| 600   | Semi-bold   |
| 700   | Bold        |
| 800   | Extra bold  |
| 900   | Black       |

The actual appearance depends on which weights the loaded font supports. If a font only provides regular and bold faces, intermediate numbers may be mapped to the nearest available weight or synthesized by the browser. Keywords such as `normal` and `bold` are also valid.

## 6.5 font-style

`font-style` controls the style of the font.

```css
.normal {
    font-style: normal;
}

.italic {
    font-style: italic;
}

.oblique {
    font-style: oblique;
}
```

Italic usually uses a specially designed italic typeface, whereas oblique uses a slanted form of the typeface. Some font families ship true italics with different letter shapes; others are slanted synthetically.

## 6.6 text-align

The `text-align` property controls the horizontal alignment of inline content inside a block.

```css
h1 {
    text-align: center;
}

p {
    text-align: justify;
}
```

Illustration using the sentence "CSS is a stylesheet language used to design beautiful and responsive websites for different devices.":

| Value | Visual result |
| --- | --- |
| `left` | Lines line up at the left edge with a ragged right edge |
| `center` | Each line is centered inside the block |
| `right` | Lines line up at the right edge with a ragged left edge |
| `justify` | Words are spaced so lines stretch to both edges, except the last line |

Other values include `start` and `end`, which adapt to the writing direction. In a left-to-right language, `start` behaves like `left`; in a right-to-left language, it behaves like `right`.

**Important:** `text-align: center` centers inline content inside the block, not necessarily the block element itself. To center a fixed-width block horizontally you still need horizontal margins such as `margin-inline: auto`.

## 6.7 text-decoration

`text-decoration` adds decorative lines to text.

```css
a {
    text-decoration: none;
}

.heading {
    text-decoration: underline;
}

.price {
    text-decoration: line-through;
}

.title {
    text-decoration: overline;
}
```

Visual result:

| Value | Output |
| --- | --- |
| `none` | Learn CSS |
| `underline` | Learn CSS with a line underneath |
| `line-through` | Learn CSS with a line through the middle |
| `overline` | Learn CSS with a line above |

Advanced text decoration:

```css
a {
    text-decoration-line: underline;
    text-decoration-color: blue;
    text-decoration-style: wavy;
    text-decoration-thickness: 2px;
    text-underline-offset: 5px;
}
```

`text-decoration-line` can also combine values such as `underline overline`. Other styles include `solid`, `double`, `dotted`, `dashed` and `wavy`. Removing link underlines with `text-decoration: none` should be paired with another clear affordance, such as colour, weight or a visible hover/focus style.

## 6.8 text-transform

`text-transform` changes the displayed capitalization of text without changing the original HTML content.

```css
.heading {
    text-transform: uppercase;
}
```

| Value        | Output                |
| ------------ | --------------------- |
| `none`       | learn css programming |
| `uppercase`  | LEARN CSS PROGRAMMING |
| `lowercase`  | learn css programming |
| `capitalize` | Learn Css Programming |

Because only the presentation changes, the underlying text copied from the page or read by some tools reflects the HTML. Use uppercase headings sparingly and consider adding letter spacing for readability.

## 6.9 text-indent

`text-indent` adds indentation to the first line of a text block.

```css
p {
    text-indent: 40px;
}
```

It is commonly used in articles, books and editorial websites. Only the first formatted line is indented unless special values such as `each-line` or `hanging` are used.

## 6.10 letter-spacing

`letter-spacing` controls the space between characters.

```css
h1 {
    letter-spacing: 3px;
}
```

Positive values increase spacing, while negative values decrease spacing. Small amounts of tracking often improve uppercase labels, while large negative values reduce legibility.

## 6.11 word-spacing

`word-spacing` controls the space between words.

```css
p {
    word-spacing: 10px;
}
```

Word spacing affects the gaps between words, not the gaps between letters. Use it sparingly and avoid using it to fake justified text.

## 6.12 line-height

`line-height` controls the height of a line box and the vertical spacing between lines of text.

```css
p {
    font-size: 16px;
    line-height: 1.5;
}
```

Calculated line height:

\[ 16 \times 1.5 = 24px \]

A unitless line height is generally recommended because it scales with the element's font size and inherits as a multiplier rather than a fixed computed length. Body text commonly uses a value around `1.5` to `1.7`, while large headings often use a tighter value such as `1.1` to `1.2`.

### Interactive typography playground reference

When experimenting with the typography playground, start with these values and edit one property at a time:

```css
.preview {
    font-family: Arial;
    font-size: 22px;
    font-weight: 400;
    line-height: 1.5;
    letter-spacing: 0px;
    word-spacing: 0px;
    text-align: left;
}
```

Try changing `font-size` and watch the line height recalculate, then change `letter-spacing`, `word-spacing` and alignment to see their distinct effects.

## 6.13 Google Fonts

Google Fonts provides web fonts that developers can integrate into websites.

**Step 1:** Visit [Google Fonts](https://fonts.google.com/).

**Step 2:** Select a font, such as Poppins.

**Step 3:** Add the font link inside the HTML head.

```html
<link rel="preconnect"
      href="https://fonts.googleapis.com">

<link rel="preconnect"
      href="https://fonts.gstatic.com"
      crossorigin>

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
      rel="stylesheet">
```

**Step 4:** Use the font in CSS.

```css
body {
    font-family: "Poppins", sans-serif;
}
```

Popular fonts:

| Font             | Best use                    |
| ---------------- | --------------------------- |
| Poppins          | Modern websites             |
| Inter            | Dashboards and applications |
| Roboto           | General user interfaces     |
| Montserrat       | Headings                    |
| Open Sans        | Paragraphs                  |
| Fira Code        | Programming content         |
| Playfair Display | Editorial websites          |

Only request the weights and styles you actually use. `display=swap` lets text render with a fallback font first and swap when the web font arrives. Because web fonts are external resources, always provide a local fallback stack and test offline/privacy-sensitive environments.

## 6.14 Web-safe fonts

Web-safe fonts are fonts commonly available across different operating systems.

```css
body {
    font-family: Arial, Helvetica, sans-serif;
}
```

Examples include Arial, Verdana, Georgia, Times New Roman, Tahoma and Courier New. Unlike externally loaded fonts, commonly installed system fonts do not require additional font downloads. However, availability still varies by operating system and installed software, so finish every stack with a generic family.

| Approach | Example | Trade-off |
| --- | --- | --- |
| System/web-safe stack | `Arial, Helvetica, sans-serif` | Fast and offline-friendly, but appearance varies slightly by platform |
| External web font | Google Fonts `Poppins` | Consistent branding, but needs network loading and fallback testing |

## 6.15 Font shorthand

Multiple font properties can be written in one declaration.

```css
p {
    font: italic 600 18px/1.5 Arial, sans-serif;
}
```

| Part                | Meaning     |
| ------------------- | ----------- |
| `italic`            | Font style  |
| `600`               | Font weight |
| `18px`              | Font size   |
| `1.5`               | Line height |
| `Arial, sans-serif` | Font family |

Font size and font family are required when using this form of shorthand. Other omitted values reset to their initial values, so the shorthand is useful for compact declarations but can unexpectedly overwrite properties such as `font-variant`.

## Mini-Project: Editorial Article Header

Build a readable article header that demonstrates font stacks, relative sizing, spacing, alignment, decoration and inheritance.

### Requirements

- Use a serif heading stack and a sans-serif body stack.
- Set the root font size to `16px` and use `rem` for heading sizes.
- Use `font-weight: 700` for the title and `600` for the category label.
- Apply uppercase to the category label with added `letter-spacing`.
- Use a unitless `line-height` for body copy and a tighter one for the title.
- Style a link with a custom wavy underline and a `:focus-visible` outline.
- Use the `font` shorthand at least once.

### HTML

```html
<article class="article">
    <p class="category">CSS Typography</p>
    <h1>Designing Readable Web Text</h1>
    <p class="intro">
        Good typography helps readers scan, understand and enjoy content.
    </p>
    <p>
        Read the <a href="#guide">complete typography guide</a> for more examples.
    </p>
</article>
```

### CSS

```css
html {
    font-size: 16px;
}

body {
    margin: 0;
    padding: 24px;
    background: #f8fafc;
    color: #1e293b;
    font-family: Arial, Helvetica, sans-serif;
}

.article {
    max-width: 680px;
    margin-inline: auto;
    padding: clamp(20px, 4vw, 40px);
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
}

.category {
    margin: 0 0 8px;
    color: #2563eb;
    font: 600 0.75rem/1.4 Arial, sans-serif;
    text-transform: uppercase;
    letter-spacing: 0.12em;
}

.article h1 {
    margin: 0 0 16px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 2.25rem;
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: -0.02em;
}

.article p {
    font-size: 1rem;
    line-height: 1.7;
    word-spacing: 0.02em;
}

.intro {
    color: #475569;
    font-style: italic;
}

.article a {
    color: #2563eb;
    text-decoration-line: underline;
    text-decoration-color: #93c5fd;
    text-decoration-style: wavy;
    text-decoration-thickness: 2px;
    text-underline-offset: 4px;
}

.article a:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 3px;
}

@media (min-width: 768px) {
    .article h1 {
        font-size: 3rem;
    }
}
```

### Acceptance checklist

- [ ] The page uses a serif heading stack and a sans-serif body stack with generic fallbacks.
- [ ] Relative `rem` sizing and unitless line heights scale predictably.
- [ ] The category label is uppercase with visible letter spacing.
- [ ] The link has a custom underline and a clear keyboard focus indicator.
- [ ] Text remains readable at 320px viewport width without horizontal scrolling.

## Key Points to Remember

- `color` sets foreground/text colour and inherits unless overridden.
- `font-family` is a fallback list read left to right; always end with a generic family.
- `rem` is relative to the root font size; `em` for `font-size` is relative to the inherited font size.
- Numeric `font-weight` values only render distinctly when the font supplies those weights.
- `text-align` aligns inline content inside a block; it does not center the block itself.
- `text-transform` changes appearance only; the HTML text remains unchanged.
- Unitless `line-height` is preferred because it scales with font size.
- Font shorthand requires font size and font family and resets omitted font properties.
- Web fonts need reliable fallback stacks and careful weight selection.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Ending a font stack with a named font only | Add a generic family such as `sans-serif`, `serif` or `monospace` |
| Forgetting quotes around multi-word font names | Quote names such as `"Courier New"` or `"Open Sans"` |
| Expecting `em` and `rem` to produce the same heading size | Remember `em` depends on the inherited font size; `rem` uses the root size |
| Using `px` line-height for scalable body text | Use a unitless multiplier such as `1.5` |
| Expecting `text-align: center` to center a fixed-width box | Use `margin-inline: auto` for block centering |
| Requesting every Google Font weight | Request only the weights and styles used |
| Removing underlines from links without another cue | Add colour/weight/hover/focus styling so links stay recognizable |
| Using `font` shorthand without size or family | Include both required parts; check resets of omitted values |

## Practice Tasks

1. Create a font stack that tries a custom font, then a web-safe font, then a generic family.
2. Build a three-level heading scale using `rem` and compare it with an `em` version.
3. Style a paragraph with `text-align: justify` and inspect the final line.
4. Create four links demonstrating `none`, `underline`, `line-through` and `overline`.
5. Use advanced `text-decoration-*` properties to build a wavy underline with an offset.
6. Demonstrate all four `text-transform` values with the same HTML text.
7. Build a paragraph with `line-height: 1.5` and verify the computed line height at `16px`.
8. Load one Google Font with only two weights and compare it with a system font stack.
9. Rewrite the article heading styles using the `font` shorthand.
10. Complete the Editorial Article Header mini project and test it with keyboard navigation.

## Interview Questions

**1. What is CSS typography?**  
It is the use of CSS properties to control how text is displayed, including font family, size, weight, style, alignment, spacing, decoration and line height.

**2. How does the browser choose a font from `font-family`?**  
It checks the listed fonts from left to right and uses the first available match. If none match, it falls back to a generic family or the browser default.

**3. What is the difference between `em` and `rem` for font size?**  
`em` is relative to the inherited font size of the element, while `rem` is relative to the root element's font size.

**4. Why is `rem` often recommended for typography?**  
It keeps sizing consistent across nested elements and respects changes to the root font size, which helps accessibility and scalable layouts.

**5. What is the difference between `italic` and `oblique`?**  
`italic` usually selects a specially designed italic face, while `oblique` produces a slanted version of the regular face.

**6. Does `text-transform: uppercase` change the HTML text?**  
No. It changes only the displayed capitalization; the underlying document text remains the same.

**7. What does `line-height` control, and why use a unitless value?**  
It controls the height of line boxes and spacing between lines. A unitless value inherits as a multiplier, so it scales with each element's font size.

**8. Why not rely only on a Google Font?**  
External fonts may fail to load or be blocked. A local fallback stack preserves readable text and avoids layout instability.

**9. What is the difference between `text-align: center` and `margin: 0 auto`?**  
`text-align: center` centers inline content within a block; `margin: 0 auto` centers a block with a definite width inside its containing block.

**10. What does the `font` shorthand require?**  
It requires at least a font size and font family, for example `font: 600 18px/1.5 Arial, sans-serif;`. Omitted font properties reset to initial values.

## Quick Revision Checklist

- [ ] I can set text colour using named, HEX, RGB/RGBA or HSL/HSLA values.
- [ ] I can write reliable font stacks with generic fallbacks.
- [ ] I understand `px`, `em`, `rem`, `%` and viewport units for text.
- [ ] I can control weight, style, alignment, decoration and capitalization.
- [ ] I can adjust `text-indent`, `letter-spacing`, `word-spacing` and `line-height`.
- [ ] I can add a Google Font with preconnect links and a fallback stack.
- [ ] I can use the `font` shorthand correctly.
- [ ] I completed the Editorial Article Header mini project.
