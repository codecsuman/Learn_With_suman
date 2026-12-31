---
{
  "schemaVersion": 1,
  "id": "html-phase-3-advanced-html-attributes-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 11: HTML Attributes — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 3", "Chapter 11", "Attributes"],
  "role": "lesson",
  "topicGroup": "Chapter 11: HTML Attributes",
  "difficulty": "intermediate",
  "estimatedMinutes": 14
}
---
## 11.1 Global Attributes

Global attributes can be specified on most HTML elements, although their effects depend on the element and attribute.

| Attribute | Purpose |
| --- | --- |
| `id` | Unique element identifier |
| `class` | Reusable classification |
| `style` | Inline CSS |
| `title` | Advisory information |
| `hidden` | Hides content |
| `lang` | Content language |
| `dir` | Text direction |
| `contenteditable` | Editable content |
| `draggable` | Drag behavior |
| `data-*` | Custom element data |
| `tabindex` | Keyboard focus behavior |
| `accesskey` | Keyboard shortcut hint |
| `spellcheck` | Spelling-check preference |
| `inert` | Makes a subtree non-interactive |

## 11.2 ID and Class

```html
<h1 id="main-heading">HTML Course</h1>

<p class="description">Learn HTML.</p>
<p class="description">Practice HTML.</p>
```

| ID | Class |
| --- | --- |
| Should be unique in the document | Can be reused |
| CSS selector `#name` | CSS selector `.name` |
| Useful for fragment links (`#main-heading`) | Useful for shared styling |
| Single ID value | Multiple class names allowed |

Example with multiple classes:

```html
<p class="description highlight">Important description</p>
```

## 11.3 Style Attribute

```html
<p style="color: blue; font-size: 20px;">
    Learn HTML
</p>
```

Inline styles are useful in limited situations, but **external stylesheets** are generally better for maintainability, reuse and separation of concerns.

## 11.4 Title Attribute

```html
<abbr title="HyperText Markup Language">
    HTML
</abbr>
```

The `title` attribute may display advisory information on hover, but it should **not be the only way** of communicating important information. It is not reliably available to touch and keyboard users.

## 11.5 Hidden Attribute

```html
<p hidden>This content is hidden.</p>
```

Hidden content is not normally rendered. It is **not a security mechanism** — users can still view it in the page source.

## 11.6 Contenteditable

```html
<div contenteditable="true">
    Edit this text.
</div>
```

Values: `true`, `false`, `plaintext-only` (where supported) or an empty string (which means true).

The actual `contenteditable` attribute enables editing directly inside an element. Saving changes permanently requires additional application logic.

## 11.7 Draggable Attribute

```html
<img src="photo.jpg"
     alt="Draggable photograph"
     draggable="true">
```

`draggable` accepts `true` or `false`. A complete custom drag-and-drop system generally requires JavaScript event handling.

## 11.8 Custom Data Attributes

Custom data attributes store application-specific information.

```html
<button
    data-product-id="101"
    data-category="electronics"
>
    Add to Cart
</button>
```

Access using JavaScript:

```javascript
const button = document.querySelector("button");

console.log(button.dataset.productId);
console.log(button.dataset.category);
```

Output:

```plaintext
101
electronics
```

Notes:

- Data attribute names use lowercase letters and hyphens after `data-`.
- In `dataset`, hyphenated names become camelCase (`data-product-id` becomes `dataset.productId`).
- Do not store sensitive data in `data-*` attributes.

## 11.9 Tabindex

| Value | Behavior |
| --- | --- |
| `tabindex="0"` | Includes an element in normal keyboard focus order |
| `tabindex="-1"` | Allows programmatic focus without normal sequential tab navigation |
| Positive value | Creates a custom priority order; generally avoid |

```html
<div tabindex="0">
    Keyboard focusable content
</div>
```

Prefer native interactive elements such as `<button>` and `<a href>` rather than making generic containers interactive.

## 11.10 Accesskey

```html
<button accesskey="s">Save</button>
```

The actual shortcut combination varies by browser and operating system. It may conflict with existing shortcuts, so use it carefully.

## 11.11 Boolean Attributes

Boolean attributes are **true when present** and **false when absent**.

```html
<input type="text" required>

<input type="checkbox" checked>

<button disabled>Submit</button>
```

A common mistake:

```html
<button disabled="false">Submit</button>
```

This button is **still disabled** because the attribute is present. To enable it, remove the attribute entirely.

## Key Points to Remember

- `id` must be unique; `class` can be reused.
- Prefer external CSS over `style` attributes.
- `data-*` attributes store custom application data and are readable in JS via `dataset`.
- Use `tabindex="0"` and `-1` carefully; avoid positive values.
- Boolean attributes work by presence, not by value.

## Common Mistakes

- Duplicate `id` values on the same page.
- Using `hidden` or `data-*` for secrets.
- Writing `disabled="false"` and expecting the element to work.
- Using positive `tabindex` values and breaking natural focus order.
- Relying on `title` for critical instructions.

## Practice Tasks

1. Add unique IDs and reusable classes to a set of paragraphs.
2. Create a button with `data-product-id`, `data-category` and read them with `dataset`.
3. Build a keyboard-focusable custom card with `tabindex="0"`.
4. Demonstrate the behavior of `hidden`, `contenteditable` and `draggable`.
5. Fix an incorrectly written `disabled="false"` button.

## Interview Questions

1. **What is the difference between `id` and `class`?** — `id` must be unique per document; `class` can be shared by many elements.
2. **What are global attributes?** — Attributes available on most HTML elements, such as `id`, `class`, `style`, `hidden`, `title` and `data-*`.
3. **How do boolean attributes work?** — They are true when present and false when absent; their value is irrelevant.
4. **What is `data-*` used for?** — Storing custom machine-readable data on elements, accessible in JavaScript through `dataset`.
5. **What is the difference between `tabindex="0"` and `tabindex="-1"`?** — `0` adds the element to the normal tab order; `-1` allows programmatic focus but not sequential tabbing.
6. **Is the `hidden` attribute secure?** — No, users can still inspect hidden markup in the page source.

## Quick Revision Checklist

- [ ] I know common global attributes and their purpose.
- [ ] I can use `id`, `class` and `style` correctly.
- [ ] I can use `data-*` attributes with `dataset`.
- [ ] I understand `tabindex`, `accesskey` and boolean attributes.
- [ ] I know the difference between `hidden` and real security.
