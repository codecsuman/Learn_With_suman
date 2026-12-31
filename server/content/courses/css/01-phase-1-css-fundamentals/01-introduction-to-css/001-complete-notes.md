---
{
  "schemaVersion": 1,
  "id": "css-phase-1-fundamentals-introduction-to-css-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 1: Introduction to CSS — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 1",
    "Chapter 1",
    "Introduction",
    "Syntax"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 1: Introduction to CSS",
  "difficulty": "beginner",
  "estimatedMinutes": 15
}
---
CSS controls the presentation of web pages. This chapter explains what CSS is, how a rule is written, how browsers turn HTML and CSS into pixels, how to document styles and how CSS has evolved into today's modular platform.

## 1.1 What is CSS?

**CSS** stands for **Cascading Style Sheets**. It is a stylesheet language used to control the appearance, presentation and layout of HTML documents.

HTML defines the structure and meaning of content, whereas CSS determines how that content looks and is arranged.

| Technology | Purpose |
| --- | --- |
| HTML | Structure and content |
| CSS | Styling and layout |
| JavaScript | Functionality and interactivity |

### Example: HTML without CSS vs with CSS

The same semantic HTML can be displayed with browser defaults or with custom styling.

**Without CSS**

```html
<h1>Learn With Suman</h1>
<p>Welcome to CSS learning.</p>
<button>Get Started</button>
```

Output with only browser default styles:

```text
Learn With Suman          (large bold heading)
Welcome to CSS learning.  (normal paragraph)
Get Started               (default system button)
```

**With CSS**

The same HTML is linked to a stylesheet that changes colours, typography, spacing and alignment:

```html
<h1>Learn With Suman</h1>
<p>Welcome to CSS learning.</p>
<button>Get Started</button>
```

```css
h1 {
    color: #2563eb;
    text-align: center;
}

p {
    color: #334155;
    font-size: 18px;
    text-align: center;
}

button {
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
    color: white;
    background-color: #059669;
}
```

The browser now presents a blue centred heading, a readable paragraph and a styled call-to-action button.

### Why is CSS used?

- To change text colours, fonts and sizes.
- To create attractive webpage layouts.
- To design responsive websites.
- To add animations and transitions.
- To create reusable styles.
- To separate content from presentation.
- To implement light and dark themes.
- To maintain consistent design across multiple pages.

Keeping content in HTML and presentation in CSS also improves maintainability: changing one stylesheet can restyle an entire site without rewriting every page.

## 1.2 CSS Syntax and Rules

A CSS rule consists of a **selector** and a **declaration block**.

### General syntax

```css
selector {
    property: value;
    property: value;
}
```

### Example

```css
h1 {
    color: blue;
    font-size: 32px;
    text-align: center;
}
```

| Component | Explanation |
| --- | --- |
| `h1` | Selector |
| `color` | Property |
| `blue` | Value |
| `color: blue;` | Declaration |
| `{ }` | Declaration block |
| `:` | Separates property and value |
| `;` | Separates declarations |

Rules to remember:

- Use a colon between the property and value.
- End each declaration with a semicolon, especially when several declarations are present.
- Wrap the declarations in curly braces.
- The selector chooses which elements receive the declarations.
- A missing brace or semicolon can invalidate a rule or the declarations that follow it.

## 1.3 How CSS Works with HTML

Consider the following HTML document:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>CSS Learning</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>Learn CSS</h1>
    <p>Welcome to frontend development.</p>

</body>
</html>
```

**style.css**

```css
body {
    background-color: lightblue;
}

h1 {
    color: darkblue;
    text-align: center;
}

p {
    color: black;
    font-size: 18px;
}
```

### Output

```text
Learn CSS
(centred, dark blue heading)

Welcome to frontend development.
(18px black text on a light blue page)
```

### How the browser processes CSS

1. The browser downloads the HTML document.
2. HTML is parsed to create the DOM (Document Object Model).
3. CSS is parsed to create the CSSOM (CSS Object Model).
4. The browser combines the relevant DOM and CSSOM information into a render tree.
5. Layout calculates element sizes and positions.
6. Painting draws the visual elements.
7. Compositing combines layers where necessary to display the webpage.

This pipeline explains why CSS file size, selector complexity and render-blocking stylesheets can affect page performance. It also explains why JavaScript changes can trigger style recalculation and layout.

## 1.4 CSS Declarations, Properties and Values

### CSS property

A property defines which characteristic of an HTML element should be styled. Examples include `color`, `width`, `height`, `padding` and `background-color`.

### CSS value

A value specifies how the property should be applied.

```css
color: red;
width: 300px;
padding: 20px;
```

### CSS declaration

A property and its corresponding value together form a declaration.

```css
color: red;
```

In this declaration, `color` is the property and `red` is the value.

### Common CSS properties

| Property | Example | Purpose |
| --- | --- | --- |
| `color` | `red` | Text colour |
| `background-color` | `blue` | Background colour |
| `font-size` | `20px` | Text size |
| `font-weight` | `bold` | Text thickness |
| `width` | `300px` | Element width |
| `height` | `200px` | Element height |
| `padding` | `20px` | Internal spacing |
| `margin` | `10px` | External spacing |
| `border` | `1px solid black` | Element border |
| `border-radius` | `10px` | Rounded corners |
| `display` | `flex` | Layout behaviour |
| `opacity` | `0.5` | Transparency |

### Interactive CSS example

The original lesson demonstrates how changing property values affects a box. Its controls map to the following CSS:

| Control | Value | Declaration |
| --- | --- | --- |
| Background colour | Green | `background-color: #059669;` |
| Font size | `22px` | `font-size: 22px;` |
| Border radius | `18px` | `border-radius: 18px;` |
| Padding | `23px` | `padding: 23px;` |
| Opacity | `1` | `opacity: 1;` |

```css
.box {
    background-color: #059669;
    font-size: 22px;
    border-radius: 18px;
    padding: 23px;
    opacity: 1;
}
```

Try changing each value one at a time in DevTools and observe which part of the box changes.

## 1.5 CSS Comments

Comments are used to describe CSS code. They are ignored by the browser when applying styles.

### Single-line comment

```css
/* Heading styles */

h1 {
    color: blue;
}
```

### Multiline comment

```css
/*
    Main website styles
    Author: Suman
    Purpose: CSS learning
*/

body {
    background-color: white;
}
```

### Temporarily disabling CSS

```css
h1 {
    color: blue;
    /* font-size: 40px; */
}
```

CSS does **not** support `//` as standard comment syntax. A line beginning with `//` is invalid CSS and may cause the browser to drop the declaration or skip unexpected tokens. Use `/* ... */` instead.

## 1.6 CSS Versions and Modern CSS

| Version | Introduced | Major features |
| --- | --- | --- |
| CSS1 | 1996 | Colours, fonts, margins |
| CSS2 | 1998 | Positioning, media types, z-index |
| CSS2.1 | 2011 | Improvements and standardisation |
| CSS3 modules | 1999 onward | Animations, gradients, responsive design and more |
| Modern CSS | Ongoing | Grid, container queries, nesting, cascade layers |

Modern CSS is developed through independent modules rather than a single version called CSS4. A browser can support some modules while still lacking features from another module.

### Important modern CSS features

| Feature | Purpose |
| --- | --- |
| Flexbox | One-dimensional layouts |
| Grid | Two-dimensional layouts |
| Media queries | Responsive design |
| Container queries | Component-based responsiveness |
| CSS variables | Reusable design values |
| Transitions | Smooth property changes |
| Animations | Keyframe-based effects |
| CSS nesting | Organising related styles |
| Cascade layers | Managing style precedence |
| `:has()` | Relational element selection |

Check browser support before relying on a new feature in production, and provide sensible fallbacks where necessary.

## Mini-Project: First Styled Page

Build a small page with one heading, one paragraph and one button. Create an HTML file with a linked `style.css`, then style the page using at least five different properties from the common properties table. Do not use inline styles.

Acceptance checklist:

- The HTML includes a `<link>` element pointing to `style.css`.
- The CSS contains at least one comment describing the page.
- The page changes visibly when the stylesheet is removed.
- All declarations use valid property names, colons and semicolons.
- The text remains readable with good contrast.

## Key Points to Remember

- CSS means Cascading Style Sheets and controls presentation, not document structure.
- A CSS rule combines a selector with one or more declarations inside braces.
- A declaration is a `property: value;` pair.
- Browsers parse HTML into the DOM and CSS into the CSSOM, then combine them into a render tree for layout, paint and compositing.
- CSS comments use `/* ... */`; `//` is not standard CSS comment syntax.
- CSS has evolved from CSS1 to modular CSS3 and ongoing modern features.
- Modern CSS includes Flexbox, Grid, custom properties, container queries, nesting and cascade layers.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Writing `// comment` in CSS | Use `/* comment */`; `//` is not standard CSS comment syntax |
| Forgetting the semicolon between declarations | End every declaration with `;` |
| Confusing HTML structure with CSS presentation | Keep semantic content in HTML and visual rules in CSS |
| Thinking CSS4 is one single specification | Modern CSS is a collection of independent modules |
| Writing a property without a value or colon | Use `property: value;` |
| Using CSS to replace semantic HTML | Style real elements such as headings, buttons and paragraphs |
| Ignoring the browser rendering pipeline | Keep critical CSS small and test performance in DevTools |

## Practice Tasks

1. Recreate the “Learn With Suman” example with and without a stylesheet and compare the results.
2. Write a CSS rule for a paragraph with at least four declarations.
3. Add a multiline comment header to a stylesheet and temporarily disable one declaration.
4. Inspect a simple page in DevTools and identify a selector, property, value and declaration in the Styles panel.
5. Try changing one value of the `.box` example at a time and record the visual difference.

## Interview Questions

**1. What is CSS?**  
CSS is a stylesheet language used to describe the presentation, styling and layout of HTML documents.

**2. What are the main parts of a CSS rule?**  
A selector and a declaration block. The declaration block contains property-value declarations separated by semicolons.

**3. What is the difference between the DOM and the CSSOM?**  
The DOM is the browser's tree representation of HTML content. The CSSOM is the parsed representation of CSS rules, including their computed style information.

**4. What is the render tree?**  
The browser combines the DOM and CSSOM into a render tree containing only elements that will be displayed, then performs layout, paint and compositing.

**5. How do you write comments in CSS?**  
Use `/* comment text */` for single-line or multiline comments.

**6. Why is CSS separate from HTML?**  
Separation keeps content semantic and reusable while allowing one stylesheet to control presentation consistently across many pages.

**7. What is a CSS declaration?**  
A single property-value pair ending in a semicolon, such as `color: blue;`.

## Quick Revision Checklist

- [ ] I can define CSS and explain how it differs from HTML and JavaScript.
- [ ] I can label a selector, property, value, declaration and declaration block.
- [ ] I can write a valid CSS rule from memory.
- [ ] I can list the browser rendering steps from HTML download to compositing.
- [ ] I can write single-line and multiline CSS comments.
- [ ] I can name at least six modern CSS features.
- [ ] I can link an external stylesheet and verify that it applies.
