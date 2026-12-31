---
{
  "schemaVersion": 1,
  "id": "html-phase-2-intermediate-html-semantic-elements-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 9: HTML Semantic Elements — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 2", "Chapter 9", "Semantic HTML"],
  "role": "lesson",
  "topicGroup": "Chapter 9: HTML Semantic Elements",
  "difficulty": "beginner",
  "estimatedMinutes": 13
}
---
## 9.1 What is Semantic HTML?

Semantic HTML uses elements that clearly describe the **meaning and purpose** of their content.

For example, `<nav>` identifies navigation, whereas `<div>` does not communicate a specific purpose.

## 9.2 Semantic vs Non-Semantic Elements

| Semantic elements | Non-semantic elements |
| --- | --- |
| Describe content meaning | Generic containers |
| Improve document structure | Mainly used for grouping |
| Can improve accessibility | No specific landmark meaning by default |
| Examples: `header`, `article`, `nav` | Examples: `div`, `span` |

### Non-semantic structure

```html
<div class="header">Website Header</div>
<div class="navigation">Navigation</div>
<div class="footer">Footer</div>
```

### Semantic structure

```html
<header>Website Header</header>
<nav>Navigation</nav>
<footer>Footer</footer>
```

## 9.3 Semantic Page Layout

```html
<body>
    <header>
        <h1>Learn With Suman</h1>
        <nav aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/courses">Courses</a>
        </nav>
    </header>

    <main>
        <article>
            <h2>Introduction to HTML</h2>
            <p>HTML structures webpages.</p>
        </article>

        <aside>
            <h2>Related Courses</h2>
            <a href="/css">Learn CSS</a>
        </aside>
    </main>

    <footer>
        <p>&copy; 2026 Learn With Suman</p>
    </footer>
</body>
```

CSS determines the actual visual layout (for example, placing `aside` beside `main` with Flexbox or Grid).

## 9.4 Important Semantic Elements

| Element | Purpose |
| --- | --- |
| `<header>` | Introductory content |
| `<nav>` | Major navigation links |
| `<main>` | Primary document content |
| `<section>` | Thematically related content |
| `<article>` | Independent, self-contained content |
| `<aside>` | Indirectly related content |
| `<footer>` | Footer information |
| `<figure>` | Self-contained illustration or content |
| `<figcaption>` | Figure caption |
| `<details>` | Expandable disclosure |
| `<summary>` | Disclosure label |
| `<time>` | Date or time information |
| `<address>` | Contact information for a page or article |

### Header

```html
<header>
    <h1>Learn With Suman</h1>
    <p>Learn programming from beginner to advanced.</p>
</header>
```

### Navigation

```html
<nav aria-label="Main navigation">
    <a href="/">Home</a>
    <a href="/courses">Courses</a>
</nav>
```

### Main

```html
<main>
    <h1>HTML Course</h1>
    <p>Welcome to HTML learning.</p>
</main>
```

Normally, a document should have **one visible `main` element**.

### Section

```html
<section>
    <h2>Available Courses</h2>
    <p>Explore our programming courses.</p>
</section>
```

A `<section>` should usually have a heading that identifies its topic. If you only need a styling wrapper, use `<div>` instead.

### Article

```html
<article>
    <h2>Introduction to JavaScript</h2>
    <p>JavaScript adds behavior to webpages.</p>
</article>
```

An `<article>` should be independently distributable or reusable, such as a blog post, news story, product card or forum post.

### Aside

```html
<aside>
    <h2>Related Courses</h2>
    <a href="/css">Learn CSS</a>
</aside>
```

### Footer

```html
<footer>
    <p>&copy; 2026 Learn With Suman</p>
</footer>
```

### Details and Summary

```html
<details>
    <summary>What is HTML?</summary>
    <p>HTML stands for HyperText Markup Language.</p>
</details>
```

`<details>` creates an expandable disclosure widget; `<summary>` is the always-visible label. Adding the `open` attribute expands it by default.

### Time

```html
<time datetime="2026-12-31">
    December 31, 2026
</time>
```

The `datetime` attribute gives a machine-readable date or time.

### Address

```html
<address>
    Contact:
    <a href="mailto:contact@example.com">
        contact@example.com
    </a>
</address>
```

`<address>` is for contact information of the nearest article or document owner, not for arbitrary postal addresses.

## 9.5 Importance of Semantic HTML

- Helps assistive technologies understand page structure and navigate by landmarks.
- Improves maintainability and readability for developers.
- Supports search engine interpretation of content.
- Reduces unnecessary generic `<div>` containers.
- Provides built-in keyboard and browser behaviour where applicable.

## Key Points to Remember

- Semantic elements describe the **meaning** of content, not its appearance.
- Use `header`, `nav`, `main`, `section`, `article`, `aside` and `footer` for page structure.
- Every `section` should have a heading; every `article` should be self-contained.
- Use `<div>` only when a generic container is genuinely needed.
- Use `details`/`summary` for simple disclosures.

## Common Mistakes

- Using `<div>` with class names such as `header` or `nav` instead of real semantic elements.
- Using multiple `<main>` elements in one document.
- Using `<section>` purely as a styling wrapper.
- Using `<article>` for small unrelated snippets.
- Using `<address>` for any address instead of contact info.

## Practice Tasks

1. Convert a div-based blog page into semantic HTML with `header`, `nav`, `main`, `article`, `aside` and `footer`.
2. Build an FAQ using `<details>` and `<summary>`.
3. Add a publication date using `<time datetime="...">`.
4. Add contact information using `<address>` with an email link.

## Interview Questions

1. **What is semantic HTML?** — HTML elements that describe the meaning and purpose of their content, improving structure, accessibility and SEO.
2. **What is the difference between `<section>` and `<article>`?** — A section groups thematically related content; an article is self-contained and independently reusable.
3. **How many `<main>` elements should a page have?** — Normally one visible `<main>` per document.
4. **What is the difference between `<div>` and `<section>`?** — `<div>` is a generic container with no meaning; `<section>` represents a thematic grouping and usually has a heading.
5. **What does `<time datetime="...">` do?** — It associates human-readable text with a machine-readable date/time value.
6. **What is `<details>` used for?** — An expandable/collapsible disclosure widget controlled with `<summary>`.

## Quick Revision Checklist

- [ ] I can explain why semantic HTML matters.
- [ ] I can build a full semantic page layout.
- [ ] I know the difference between `section`, `article`, `aside` and `div`.
- [ ] I can use `details`, `summary`, `time` and `address` correctly.
- [ ] I avoid unnecessary wrapper `<div>` elements.
