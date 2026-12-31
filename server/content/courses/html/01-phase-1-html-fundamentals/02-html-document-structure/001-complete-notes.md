---
{
  "schemaVersion": 1,
  "id": "html-phase-1-fundamentals-html-document-structure-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 2: HTML Document Structure — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 1", "Chapter 2", "Document Structure"],
  "role": "lesson",
  "topicGroup": "Chapter 2: HTML Document Structure",
  "difficulty": "beginner",
  "estimatedMinutes": 10
}
---
## 2.1 DOCTYPE Declaration

```html
<!DOCTYPE html>
```

The DOCTYPE tells the browser to interpret the document using **modern HTML standards mode**.

It is a declaration, not an HTML element.

Without an appropriate DOCTYPE, browsers may enter **quirks mode**, which can produce unexpected layout behaviour.

> **Rule:** `<!DOCTYPE html>` must be the first thing in a modern HTML document, before the `<html>` element.

## 2.2 HTML, Head and Body Tags

| Element | Purpose |
| --- | --- |
| `<html>` | Root element of the document |
| `<head>` | Contains metadata and document resources |
| `<body>` | Contains the visible webpage content |
| `<title>` | Defines the document title |
| `<meta>` | Provides document metadata |
| `<link>` | Connects external resources |

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Learning HTML</title>
    <meta charset="UTF-8">
</head>
<body>
    <h1>HTML Document</h1>
    <p>This is the body content.</p>
</body>
</html>
```

### What belongs in the head?

- Document title, character encoding and viewport metadata
- External CSS stylesheets via `<link>`
- Scripts and favicon references
- SEO and social sharing metadata

### What belongs in the body?

- Headings, paragraphs, images, links, lists and tables
- Forms and interactive controls
- Semantic layout elements such as `header`, `nav`, `main`, `section`, `article`, `aside` and `footer`

## 2.3 HTML Nesting

Nesting means placing one HTML element inside another element.

### Correct nesting

```html
<div>
    <p>
        Learn <strong>HTML</strong> today.
    </p>
</div>
```

### Incorrect nesting

```html
<p><strong>Hello</p></strong>
```

Elements must follow their permitted content models and close in the correct order. When tags overlap incorrectly, browsers may automatically repair the DOM in ways you did not intend.

## 2.4 Parent, Child and Sibling Elements

```html
<div>
    <h1>Welcome</h1>
    <p>Learn HTML</p>
    <button>Start</button>
</div>
```

- The `div` is the **parent**.
- The heading, paragraph and button are **children** of the `div`.
- The heading, paragraph and button are **siblings** of each other.

The DOM tree for this snippet looks like:

```text
div
├── h1  (Welcome)
├── p   (Learn HTML)
└── button (Start)
```

## 2.5 HTML Comments

Comments are used to explain code and are not displayed as normal webpage content.

```html
<!-- This is an HTML comment -->

<!-- Navigation section -->
<nav>
    <a href="/">Home</a>
</nav>
```

### Important security rule

Never store passwords, API secrets or confidential information inside HTML comments because **any user can inspect the page source**.

## 2.6 Best Practices

- Use lowercase tag names.
- Write meaningful attributes and values.
- Keep indentation consistent (two or four spaces).
- Nest elements properly and close them in order.
- Always include the `lang` attribute on `<html>`.
- Use a descriptive and unique document `<title>`.
- Keep the `<head>` for metadata and the `<body>` for visible content.
- Do not hide sensitive data in HTML comments or hidden inputs.

## Key Points to Remember

- `<!DOCTYPE html>` enables standards mode.
- `<html>` is the root, `<head>` holds metadata, and `<body>` holds visible content.
- Parent, child and sibling relationships form the DOM tree.
- Invalid nesting can cause browsers to restructure your markup.

## Common Mistakes

- Omitting the DOCTYPE.
- Placing visible page content inside `<head>`.
- Forgetting the `lang` attribute.
- Cross-nesting tags such as `<p><strong>Hello</p></strong>`.
- Leaving passwords or API keys in HTML comments.

## Practice Tasks

1. Create a well-structured HTML document with a title, charset and viewport meta tag.
2. Add a comment above the navigation section and explain why comments should not contain secrets.
3. Draw the parent, child and sibling relationships for a header containing a logo image and navigation links.

## Interview Questions

1. **Why is `<!DOCTYPE html>` used?** — To tell the browser to render the document in standards mode rather than quirks mode.
2. **Is DOCTYPE an HTML element?** — No, it is a declaration.
3. **What is the difference between `<head>` and `<body>`?** — `<head>` holds metadata and resources; `<body>` holds the visible document content.
4. **What are parent, child and sibling elements?** — An element containing another is a parent; the contained element is a child; elements sharing the same parent are siblings.
5. **Why should comments never contain secrets?** — HTML source is sent to the browser and can be viewed by any user.
6. **What happens if an HTML document has no DOCTYPE?** — Browsers may use quirks mode, causing inconsistent layout and behaviour.

## Quick Revision Checklist

- [ ] I can write a complete HTML boilerplate from memory.
- [ ] I understand the purpose of `<!DOCTYPE html>`, `<html>`, `<head>` and `<body>`.
- [ ] I can explain nesting and identify parent, child and sibling elements.
- [ ] I know how to write HTML comments safely.
- [ ] I follow consistent indentation and lowercase tag conventions.
