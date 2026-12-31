---
{
  "schemaVersion": 1,
  "id": "html-phase-1-fundamentals-html-links-and-navigation-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 4: HTML Links and Navigation — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 1", "Chapter 4", "Links", "Navigation"],
  "role": "lesson",
  "topicGroup": "Chapter 4: HTML Links and Navigation",
  "difficulty": "beginner",
  "estimatedMinutes": 13
}
---
## 4.1 Anchor Tag

The `<a>` element creates hyperlinks.

```html
<a href="https://www.google.com">
    Visit Google
</a>
```

The `href` attribute specifies the destination.

## 4.2 Types of HTML Links

| Link Type | Example Destination |
| --- | --- |
| External | `https://example.com` |
| Internal page | `about.html` |
| Page section | `#contact` |
| Email | `mailto:user@example.com` |
| Telephone | `tel:+911234567890` |
| Download | `notes.pdf` |

### External link

```html
<a href="https://github.com">GitHub</a>
```

### Internal link

```html
<a href="about.html">About Us</a>
```

### Section link

```html
<a href="#contact">Go to Contact</a>

<section id="contact">
    <h2>Contact Us</h2>
</section>
```

### Email link

```html
<a href="mailto:student@example.com">
    Send Email
</a>
```

### Telephone link

```html
<a href="tel:+911234567890">
    Call Us
</a>
```

> Always write clear link text. Avoid vague links such as "click here" because they are unhelpful for screen-reader users and SEO.

## 4.3 Opening Links in New Tabs

```html
<a href="https://github.com"
   target="_blank"
   rel="noopener noreferrer">
    Open GitHub
</a>
```

| Target Value | Purpose |
| --- | --- |
| `_self` | Current browsing context |
| `_blank` | New browsing context, usually a tab |
| `_parent` | Parent browsing context |
| `_top` | Top-level browsing context |

`noopener` prevents the opened page from accessing the original page through `window.opener`. `noreferrer` also suppresses referrer information.

## 4.4 Absolute vs Relative URLs

**Absolute URLs** contain the complete resource address.

```html
<a href="https://example.com/about.html">
    About
</a>
```

**Relative URLs** locate resources relative to the current document or base URL.

```html
<a href="about.html">About</a>
<a href="../index.html">Home</a>
```

Example folder structure:

```plaintext
website/
├── index.html
├── about.html
├── pages/
│   └── contact.html
└── images/
    └── logo.png
```

From `contact.html`, the path to the logo is:

```html
<img src="../images/logo.png" alt="Website logo">
```

### Path rules

| Path | Meaning |
| --- | --- |
| `about.html` | File in the same folder |
| `pages/contact.html` | File inside a subfolder |
| `../index.html` | Go up one folder |
| `/images/logo.png` | Root-relative path from the website root |
| `https://example.com/logo.png` | Absolute URL |

## 4.5 Navigation Menu

```html
<nav aria-label="Main navigation">
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="services.html">Services</a>
    <a href="contact.html">Contact</a>
</nav>
```

### Links vs buttons

- Use **anchor elements** (`<a>`) for navigation to a URL or page section.
- Use **button elements** (`<button>`) for actions such as submitting a form or opening a dialog.

Using the right element improves accessibility and keyboard behaviour.

## 4.6 Download Links

```html
<a href="notes.pdf" download>
    Download HTML Notes
</a>
```

The `download` attribute requests downloading the resource rather than navigating to it. Browser restrictions may apply, particularly to cross-origin resources.

You can also suggest a filename:

```html
<a href="notes.pdf" download="html-notes.pdf">
    Download HTML Notes
</a>
```

## Key Points to Remember

- `href` defines the link destination.
- Use `target="_blank"` with `rel="noopener noreferrer"` for external new-tab links.
- `#id` links jump to an element with the same `id`.
- Use semantic `nav` elements for navigation groups.
- Relative paths depend on the current file's location.

## Common Mistakes

- Using `href="javascript:void(0)"` or `#` for actions that should be buttons.
- Opening external links in new tabs without `rel="noopener"`.
- Linking to `#contact` when no element has `id="contact"`.
- Using broken relative paths after moving files.
- Writing "click here" as the link text.

## Practice Tasks

1. Create a navigation bar with links to Home, About, Projects and Contact sections on one page.
2. Add an email link and a telephone link in a footer.
3. Create a folder structure with a `pages/contact.html` file and link back to `../index.html` and to an image in `../images/`.
4. Add a downloadable PDF link using the `download` attribute.

## Interview Questions

1. **What is the purpose of the `href` attribute?** — It specifies the URL or destination of the link.
2. **What is the difference between absolute and relative URLs?** — Absolute URLs include the full address; relative URLs resolve against the current document location.
3. **Why use `rel="noopener noreferrer"` with `target="_blank"`?** — To prevent the new page from accessing `window.opener` and to avoid leaking referrer information.
4. **How do you link to a section of the same page?** — Use `href="#id"` where `id` matches the target element's `id`.
5. **When should you use a link instead of a button?** — Use a link for navigation to a URL; use a button for actions or form submission.

## Quick Revision Checklist

- [ ] I can create external, internal, section, email and telephone links.
- [ ] I know all `target` values and when to use `rel`.
- [ ] I can resolve relative paths across folders.
- [ ] I can build an accessible navigation menu with `<nav>`.
- [ ] I can create download links correctly.
