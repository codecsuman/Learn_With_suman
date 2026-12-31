---
{
  "schemaVersion": 1,
  "id": "css-phase-1-fundamentals-ways-to-add-css-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 2: Ways to Add CSS — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 1",
    "Chapter 2",
    "Inline CSS",
    "Internal CSS",
    "External CSS"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 2: Ways to Add CSS",
  "difficulty": "beginner",
  "estimatedMinutes": 14
}
---
CSS can be attached to an HTML document in three primary ways: inline CSS, internal CSS and external CSS. This chapter explains each method, shows how stylesheets are linked or imported, and compares when each approach is appropriate.

## 2.1 Inline CSS

Inline CSS is written directly inside an HTML element using the `style` attribute.

### Syntax

```html
<tag style="property: value;">Content</tag>
```

### Example

```html
<h1 style="color: blue; font-size: 30px;">
    Hello CSS
</h1>

<p style="color: green;">
    Welcome to CSS learning.
</p>
```

### Output

```text
Hello CSS
(30px blue heading)

Welcome to CSS learning.
(green paragraph text)
```

### Advantages and disadvantages

| Advantages | Disadvantages |
| --- | --- |
| Easy to apply | Difficult to maintain |
| Useful for quick testing | Repeated code |
| Styles individual elements | Cannot directly define media queries |
| No separate file required | Cannot directly define pseudo-class rules |

Inline styles also have very high cascade priority: an inline declaration normally overrides normal author declarations in stylesheets, making long-term maintenance and theming harder.

## 2.2 Internal CSS

Internal CSS is written inside a `<style>` element, generally within the `<head>` section of an HTML document.

### Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Internal CSS</title>

    <style>
        body {
            background-color: lightgray;
        }

        h1 {
            color: purple;
            text-align: center;
        }

        p {
            font-size: 18px;
        }
    </style>
</head>
<body>

    <h1>Internal CSS</h1>
    <p>Learning CSS step by step.</p>

</body>
</html>
```

### Output

```text
Internal CSS
(centred purple heading on a light gray background)

Learning CSS step by step.
(18px paragraph text)
```

### Advantages and disadvantages

| Advantages | Disadvantages |
| --- | --- |
| Styles an entire page | Not easily shared across pages |
| Supports selectors | Increases HTML document size |
| Supports media queries | Less suitable for large websites |
| No separate stylesheet needed | May cause duplication |

Internal CSS is helpful for single-page prototypes, email-style constraints or critical page-specific styles, but large projects should normally use external stylesheets.

## 2.3 External CSS

External CSS is written in a separate `.css` file and connected to HTML using the `<link>` element.

It is generally the preferred approach for traditional multi-page websites.

### Folder structure

```text
my-website/
│
├── index.html
├── about.html
├── contact.html
│
└── css/
    └── style.css
```

### index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>External CSS</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

    <h1>External CSS</h1>
    <p>This is a professional approach.</p>

</body>
</html>
```

### style.css

```css
body {
    background-color: #f1f5f9;
    font-family: Arial, sans-serif;
}

h1 {
    color: #2563eb;
}

p {
    font-size: 18px;
    color: #334155;
}
```

### Advantages and disadvantages

| Advantages | Disadvantages |
| --- | --- |
| Reusable styles | Requires correct file path |
| Easy maintenance | Additional resource request |
| Browser caching | Styles depend on successful loading |
| Clean HTML structure | Requires stylesheet organisation |

A relative path such as `css/style.css` resolves from the HTML document's location. Use the browser Network panel to confirm the stylesheet loaded successfully.

## 2.4 Linking CSS Files Using link

The `<link>` element establishes a relationship between the HTML document and an external stylesheet.

```html
<link rel="stylesheet" href="style.css">
```

| Attribute | Meaning |
| --- | --- |
| `rel` | Relationship with the resource |
| `stylesheet` | Identifies a CSS stylesheet |
| `href` | Location of the CSS file |

Useful optional attributes include `media` for conditional stylesheets, for example `media="print"`, and `integrity` or `crossorigin` when loading external resources that require them.

### Linking multiple CSS files

```html
<link rel="stylesheet" href="reset.css">
<link rel="stylesheet" href="global.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="responsive.css">
```

When competing declarations have otherwise equal cascade priority and specificity, later declarations take precedence. Order matters, so foundation files usually come before component and responsive overrides.

### CSS in the HTML head

Place stylesheet links in the `<head>` unless there is a specific performance reason to do otherwise. Browsers discover linked CSS early, which helps avoid a flash of unstyled content.

## 2.5 CSS @import

The `@import` rule allows one stylesheet to import another stylesheet.

```css
@import url("reset.css");
@import url("typography.css");
@import url("components.css");

body {
    background-color: white;
}
```

### Importing Google Fonts

```css
@import url('https://fonts.googleapis.com/css2?family=Roboto&display=swap');

body {
    font-family: 'Roboto', sans-serif;
}
```

`@import` rules generally need to appear before ordinary CSS style rules. Any `@import` placed after a normal style rule is ignored by browsers. For external stylesheets, HTML `<link>` is often preferred because it allows the browser to discover and download stylesheets in parallel and can avoid additional stylesheet discovery delays.

Modern `@import` can include conditions such as media queries or cascade layers:

```css
@import url("print.css") print;
@import url("theme.css") layer(theme);
```

## 2.6 Comparison of CSS Methods

| Feature | Inline | Internal | External |
| --- | --- | --- | --- |
| Location | HTML element | Style element | CSS file |
| Reusability | Low | Single page | High |
| Maintenance | Difficult | Moderate | Easy |
| Responsive rules | No | Yes | Yes |
| Large projects | Poor | Limited | Suitable |
| Separate file caching | No | No | Yes |

### Choosing the right method

| Situation | Recommended method |
| --- | --- |
| Quick one-off test or dynamic style from JavaScript | Inline style attribute |
| Single-page demo or critical page-specific rules | Internal `<style>` |
| Real multi-page website or component library | External stylesheet with `<link>` |
| Combining vendor and project stylesheets | Multiple `<link>` elements in intentional order |
| Reusing shared styles across stylesheets | `@import` when the discovery delay is acceptable |
| Emailing HTML | Usually inline CSS because many email clients strip `<style>` and external styles |

## Mini-Project: Three-Method Comparison Card

Create a single page that demonstrates inline, internal and external CSS at the same time.

Requirements:

1. Add a page-level style in a `<style>` element for the body background and typography.
2. Create a `styles.css` file with a `.card` class and link it in the `<head>`.
3. Apply one inline style to an element inside the card, such as a border colour or banner text colour.
4. Include three paragraphs explaining which method styles each part of the page.
5. Use DevTools to inspect which declarations come from inline styles, the internal `<style>` block and the external file.

Acceptance checklist:

- All three methods are present and visible in DevTools.
- The external stylesheet loads without a 404 error.
- The page still shows readable content if the external stylesheet fails to load.
- Inline styling is limited to a small, deliberate override.
- At least one comment documents stylesheet order.

## Key Points to Remember

- Inline CSS uses the `style` attribute on one element and is hard to reuse.
- Internal CSS uses a `<style>` element, normally in the `<head>`, and applies to one document.
- External CSS lives in a `.css` file and is connected with `<link rel="stylesheet" href="...">`.
- External stylesheets are reusable, cacheable and easiest to maintain for real websites.
- Multiple linked stylesheets apply in source order when cascade priority and specificity are equal.
- `@import` loads another stylesheet from CSS and must appear before ordinary style rules.
- Use inline CSS only for small deliberate overrides or when a tool such as email requires it.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Using `<link href="style.css">` without `rel="stylesheet"` | Always include `rel="stylesheet"` on the stylesheet link |
| Linking `css/style.css` from an HTML file inside a different folder with the wrong relative path | Verify the path in the Network panel and relative to the HTML file |
| Placing `@import` after normal CSS rules | Put `@import` at the top of the stylesheet |
| Using inline CSS for every element | Move repeated styles into classes in an external file |
| Expecting inline styles to support `:hover` or media queries | Use a stylesheet for states and responsive rules |
| Loading multiple stylesheets in random order | Order resets/base styles first, components next, overrides last |
| Relying on a third-party CSS URL without availability checks | Self-host critical styles or provide fallback styling |

## Practice Tasks

1. Write a page using only inline CSS and list two maintenance problems you notice.
2. Convert that page to internal CSS using class selectors.
3. Move the styles into an external `style.css`, link it, and confirm it appears in the Network panel.
4. Link two stylesheets in a deliberate order and test which colour wins for the same selector.
5. Create `base.css` and import it from `main.css` using `@import`, then test what happens when `@import` is moved below a rule.
6. Add a print stylesheet using `<link rel="stylesheet" href="print.css" media="print">`.

## Interview Questions

**1. What are the three ways to add CSS to HTML?**  
Inline CSS with the `style` attribute, internal CSS with a `<style>` element, and external CSS through a `<link>` element pointing to a `.css` file.

**2. Which method is best for a large multi-page website and why?**  
External CSS is best because styles are reusable across pages, cached by the browser, easier to maintain and keep HTML clean.

**3. What is the purpose of the `rel` and `href` attributes on a stylesheet link?**  
`rel="stylesheet"` declares the relationship as a CSS stylesheet, while `href` gives the stylesheet's location.

**4. Why is inline CSS harder to maintain?**  
Styles are scattered across individual elements, repeated across markup and cannot directly target pseudo-classes, pseudo-elements or media queries.

**5. When should you use `@import` instead of `<link>`?**  
When a CSS file needs to include another stylesheet as part of a modular CSS setup and the extra discovery delay is acceptable. `<link>` is usually better for primary page stylesheets.

**6. What happens if two linked stylesheets style the same element with equal specificity?**  
The declaration that appears later in the cascade order wins.

**7. Can internal CSS contain media queries and pseudo-classes?**  
Yes. Internal CSS is a normal stylesheet in a `<style>` element and supports selectors, pseudo-classes, pseudo-elements and media queries.

**8. Why might a linked stylesheet fail to apply?**  
Common reasons include an incorrect `href` path, a missing `rel="stylesheet"` attribute, a server returning the wrong MIME type or a failed network request.

## Quick Revision Checklist

- [ ] I can write an inline style and explain its limitations.
- [ ] I can write a complete page with internal CSS.
- [ ] I can create and link an external CSS file with the correct relative path.
- [ ] I can explain why external CSS is preferred for large projects.
- [ ] I can link multiple stylesheets in the correct order.
- [ ] I can use `@import` and place it before normal rules.
- [ ] I can compare inline, internal and external CSS in a table.
- [ ] I built the Three-Method Comparison Card mini project.
