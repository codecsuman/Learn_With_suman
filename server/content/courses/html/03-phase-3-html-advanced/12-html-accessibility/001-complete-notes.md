---
{
  "schemaVersion": 1,
  "id": "html-phase-3-advanced-html-accessibility-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 12: HTML Accessibility (A11Y) — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 3", "Chapter 12", "Accessibility", "ARIA", "WCAG"],
  "role": "lesson",
  "topicGroup": "Chapter 12: HTML Accessibility (A11Y)",
  "difficulty": "intermediate",
  "estimatedMinutes": 15
}
---
## 12.1 What is Web Accessibility?

Web accessibility means designing websites so that people with different abilities can **perceive, understand, navigate and interact** with them.

**A11Y** is an abbreviation where **11** represents the number of letters between **A** and **Y** in "accessibility".

## 12.2 Importance of Accessibility

Accessibility supports people with:

- Visual disabilities
- Hearing disabilities
- Motor disabilities
- Cognitive disabilities

It also improves keyboard usability, document structure and the overall user experience for everyone.

## 12.3 WCAG Fundamentals

**WCAG** stands for **Web Content Accessibility Guidelines**.

The four principles are known as **POUR**:

| Principle | Meaning |
| --- | --- |
| **Perceivable** | Information must be available through usable sensory alternatives |
| **Operable** | Users must be able to navigate and interact with the interface |
| **Understandable** | Content and interactions must be clear and predictable |
| **Robust** | Content must work with browsers and assistive technologies |

WCAG defines three conformance levels: **A, AA and AAA**. Level **AA** is a common accessibility target.

## 12.4 ARIA Attributes

**ARIA** stands for **Accessible Rich Internet Applications**.

ARIA provides accessibility information when native HTML semantics are insufficient.

| Attribute | Purpose |
| --- | --- |
| `aria-label` | Supplies an accessible name |
| `aria-labelledby` | References elements that provide a name |
| `aria-describedby` | References descriptive information |
| `aria-hidden` | Excludes content from the accessibility tree |
| `aria-expanded` | Communicates expansion state |
| `aria-pressed` | Communicates toggle button state |
| `aria-current` | Identifies the current item |
| `aria-live` | Announces dynamic content changes |

> **Important rule:** Prefer native HTML semantics before adding ARIA. ARIA alone does not implement keyboard interaction or application behaviour.

## 12.5 aria-label

```html
<button aria-label="Close dialog">
    ×
</button>
```

Useful for icon-only buttons that lack visible text. The label gives the button an accessible name.

## 12.6 aria-labelledby

```html
<h2 id="heading">Student Information</h2>

<section aria-labelledby="heading">
    <p>Student details appear here.</p>
</section>
```

`aria-labelledby` references the `id` of another element to provide the accessible name.

## 12.7 aria-describedby

```html
<label for="password">Password</label>

<input
    type="password"
    id="password"
    aria-describedby="password-help"
>

<p id="password-help">
    Use at least eight characters.
</p>
```

This associates extra instructions or hints with a form control without replacing its label.

## 12.8 aria-hidden

```html
<button>
    <span aria-hidden="true">★</span>
    Add to Favorites
</button>
```

The decorative star is excluded from the accessibility tree.

Do **not** apply `aria-hidden="true"` to focusable interactive elements or their ancestors.

## 12.9 Keyboard Navigation

| Key | Common Behavior |
| --- | --- |
| Tab | Move focus forward |
| Shift + Tab | Move focus backward |
| Enter | Activate links and buttons |
| Space | Activate buttons or toggle checkboxes |
| Escape | Dismiss supported dialogs |
| Arrow keys | Navigate within certain controls |

Never remove focus outlines without providing a visible replacement.

```css
:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 2px;
}
```

## 12.10 Screen Readers

Screen readers communicate webpage information using speech or braille.

Examples: **NVDA, JAWS, VoiceOver and TalkBack**.

They rely on:

- Accessible names
- Headings and heading hierarchy
- Landmarks and roles
- States such as expanded, pressed and current
- Form labels and error messages

## 12.11 Accessible Forms

```html
<label for="email">Email Address</label>

<input
    type="email"
    id="email"
    name="email"
    aria-describedby="email-help"
    required
>

<p id="email-help">
    Enter a valid email address.
</p>
```

Best practices:

- Provide visible labels for every control.
- Give clear instructions with `aria-describedby` where needed.
- Announce validation errors in text, not just colour.
- Group related controls with `<fieldset>` and `<legend>`.

## 12.12 Accessible Images

Informative image:

```html
<img
    src="chart.png"
    alt="Sales increased by 20 percent in December"
>
```

Decorative image:

```html
<img src="decoration.png" alt="">
```

Complex diagrams and charts may need additional nearby text descriptions. Avoid repeating the same information in both `alt` and caption unnecessarily — keep them complementary.

## 12.13 Semantic Landmarks

Elements such as `header`, `nav`, `main`, `aside` and `footer` can provide landmarks depending on their context.

### Skip navigation link

A skip link helps keyboard users reach the main content quickly.

```html
<a href="#main-content" class="skip-link">Skip to main content</a>

<main id="main-content">
    <h1>HTML Course</h1>
</main>
```

```css
.skip-link {
    position: absolute;
    left: -9999px;
}

.skip-link:focus {
    position: static;
}
```

### Landmark checklist

- Use `<header>` for introductory content
- Use `<nav>` for major navigation blocks
- Use `<main>` for the primary content
- Use `<aside>` for complementary content
- Use `<footer>` for footer information

## Key Points to Remember

- Accessibility is part of building correct HTML, not an afterthought.
- Native semantics come first; ARIA fills gaps.
- Every interactive control needs an accessible name and keyboard support.
- Never remove focus indicators without a visible replacement.
- `aria-hidden="true"` hides content from assistive technology but not from the DOM.

## Common Mistakes

- Using a clickable `<div>` instead of a `<button>`.
- Adding `aria-label` to elements that already have visible text (overriding it unnecessarily).
- Hiding focusable elements with `aria-hidden="true"`.
- Relying on placeholder text instead of a label.
- Relying on colour alone to communicate state or errors.
- Removing outlines with `outline: none` and providing no alternative.

## Practice Tasks

1. Add a skip link to a multi-section page.
2. Build a form with visible labels, `aria-describedby` help text and an accessible error message.
3. Create an icon-only button with `aria-label`.
4. Make an image gallery with meaningful `alt` texts and decorative `alt=""` images.
5. Test a page using only the keyboard (Tab, Shift+Tab, Enter, Space).

## Interview Questions

1. **What is web accessibility?** — Designing websites so people with different abilities can perceive, understand, navigate and interact with them.
2. **What does WCAG stand for and what are its four principles?** — Web Content Accessibility Guidelines; Perceivable, Operable, Understandable, Robust (POUR).
3. **When should you use ARIA?** — Only when native HTML semantics cannot express the required meaning or state.
4. **What is the difference between `aria-label` and `aria-labelledby`?** — `aria-label` provides a text name directly; `aria-labelledby` references other elements' IDs for the name.
5. **Why is `aria-hidden="true"` dangerous on focusable elements?** — It hides them from assistive technology while keyboard focus can still reach them, creating confusion.
6. **What is a skip link?** — A link that lets keyboard users jump directly to the main content.

## Quick Revision Checklist

- [ ] I understand POUR and WCAG levels.
- [ ] I can use `aria-label`, `aria-labelledby`, `aria-describedby` and `aria-hidden` correctly.
- [ ] I can build accessible forms and images.
- [ ] I know keyboard navigation expectations and focus visibility rules.
- [ ] I can use semantic landmarks and skip links.
