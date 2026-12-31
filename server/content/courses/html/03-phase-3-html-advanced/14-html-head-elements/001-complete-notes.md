---
{
  "schemaVersion": 1,
  "id": "html-phase-3-advanced-html-head-elements-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 14: HTML Head Elements — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 3", "Chapter 14", "Head", "Metadata"],
  "role": "lesson",
  "topicGroup": "Chapter 14: HTML Head Elements",
  "difficulty": "intermediate",
  "estimatedMinutes": 12
}
---
The `<head>` element contains metadata, resource references and document configuration. Nothing inside `<head>` is directly displayed as page content (except `<title>` in the browser tab and metadata consumed by browsers/search engines).

## 14.1 Head Elements Reference

| Element | Purpose |
| --- | --- |
| `<title>` | Document title |
| `<meta>` | Metadata |
| `<link>` | External resources |
| `<style>` | Internal CSS |
| `<script>` | Scripts or embedded data |
| `<base>` | Base URL for relative references |
| `<noscript>` | Fallback content when scripting is disabled |

## 14.2 Character Encoding

```html
<meta charset="UTF-8">
```

UTF-8 supports characters from many languages, symbols and emojis. It should appear early in the `<head>`.

## 14.3 External CSS Linking

```html
<link rel="stylesheet" href="styles.css">
```

Benefits: browser caching, clean separation of concerns, shared styles across pages.

## 14.4 Internal CSS

```html
<style>
    body {
        background-color: white;
    }

    h1 {
        color: blue;
    }
</style>
```

Internal CSS is useful for small demos or critical page-specific styles, but external stylesheets are usually better for larger sites.

## 14.5 JavaScript Integration

```html
<script src="app.js" defer></script>
```

### Async vs Defer vs Normal Scripts

| Normal classic script | Async | Defer |
| --- | --- | --- |
| Blocks parsing while loading and executing | Downloads in parallel | Downloads in parallel |
| Executes immediately when available | Executes when ready | Executes after parsing |
| Preserves document execution order | Order not guaranteed | Preserves deferred script order |

```text
Normal: HTML parsing pauses -> download -> execute -> resume parsing

Async:  download in parallel -> execute when ready (may interrupt parsing)

Defer:  download in parallel -> execute after HTML parsing completes
```

For JavaScript modules:

```html
<script type="module" src="app.js"></script>
```

Module scripts are deferred by default unless configured otherwise.

## 14.6 Base Element

```html
<base href="https://example.com/">
```

This changes how relative URLs are resolved throughout the document. Use carefully because it can affect links, images and other resources.

You can also set a default target:

```html
<base target="_blank">
```

Use at most one `<base>` element and place it early in `<head>`.

## 14.7 Noscript Element

```html
<noscript>
    <p>Please enable JavaScript to use this application.</p>
</noscript>
```

This example belongs in the `<body>`. When scripting is disabled, the fallback message can be displayed.

## 14.8 Professional Head Boilerplate

```html
<head>
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>HTML Course | Learn With Suman</title>

    <meta name="description"
          content="Learn HTML with practical examples.">

    <link rel="icon" href="/favicon.svg">

    <link rel="stylesheet" href="/styles.css">

    <script src="/app.js" defer></script>
</head>
```

### Recommended order inside `<head>`

1. `meta charset`
2. `meta viewport`
3. `<title>`
4. Description and other metadata (canonical, Open Graph, etc.)
5. Favicon links
6. Stylesheets
7. Scripts (`defer` or `async`)

## Key Points to Remember

- `<head>` contains metadata and external resources, not visible content.
- `charset="UTF-8"` should be declared early.
- `defer` executes scripts after HTML parsing while preserving order.
- `async` executes scripts as soon as they are ready without order guarantees.
- `<base>` changes relative URL resolution for the entire document.
- `<noscript>` content belongs in `<body>` for fallback messages.

## Common Mistakes

- Placing visible paragraphs or images inside `<head>`.
- Using a blocking `<script>` in `<head>` without `defer` or `async`.
- Forgetting the viewport meta tag.
- Using multiple `<base>` elements.
- Putting `<noscript>` with visible fallback content inside `<head>`.

## Practice Tasks

1. Write a professional `<head>` with charset, viewport, title, description, favicon, stylesheet and deferred script.
2. Create a page with an external script using `defer` and verify when it runs.
3. Experiment with `async` on two scripts and observe execution order.
4. Add a `<noscript>` message inside `<body>`.

## Interview Questions

1. **What is the difference between `async` and `defer`?** — Both download in parallel; `async` executes when ready without order guarantees, while `defer` executes after HTML parsing in document order.
2. **Why is `<meta charset="UTF-8">` important?** — It tells the browser how to decode characters so multilingual text and symbols render correctly.
3. **What does `<base href="...">` do?** — It sets the base URL used to resolve all relative URLs in the document.
4. **Where should `<noscript>` fallback content be placed?** — In `<body>` when the fallback is visible content.
5. **Why prefer external CSS via `<link>`?** — It supports caching, reuse and cleaner separation of HTML and styles.

## Quick Revision Checklist

- [ ] I know all head elements and their purposes.
- [ ] I can create a professional head boilerplate.
- [ ] I understand normal vs async vs defer scripts.
- [ ] I know how `<base>` affects relative URLs.
- [ ] I can use `<noscript>` correctly.
