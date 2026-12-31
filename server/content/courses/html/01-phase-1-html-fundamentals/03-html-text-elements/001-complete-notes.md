---
{
  "schemaVersion": 1,
  "id": "html-phase-1-fundamentals-html-text-elements-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 3: HTML Text Elements — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 1", "Chapter 3", "Text Elements"],
  "role": "lesson",
  "topicGroup": "Chapter 3: HTML Text Elements",
  "difficulty": "beginner",
  "estimatedMinutes": 14
}
---
HTML provides different elements for displaying and describing text. Choosing the right element gives your content meaning, not just appearance.

## 3.1 Headings

HTML supports six heading levels.

```html
<h1>Main Heading</h1>
<h2>Section Heading</h2>
<h3>Subsection Heading</h3>
<h4>Heading Level 4</h4>
<h5>Heading Level 5</h5>
<h6>Heading Level 6</h6>
```

Browser output (illustrative):

```text
Main Heading        (largest)
Section Heading
Subsection Heading
Heading Level 4
Heading Level 5
Heading Level 6     (smallest)
```

Use headings according to **content hierarchy**, not simply according to visual size. CSS should control appearance.

### Heading best practices

- Use one main `<h1>` per page describing the page topic.
- Do not skip levels (avoid jumping from `<h2>` to `<h4>`).
- Never choose a heading level just to make text bigger — use CSS for styling.

## 3.2 Paragraph

The `<p>` element represents a paragraph.

```html
<p>HTML is a markup language.</p>
<p>CSS is used for webpage styling.</p>
```

Browsers normally collapse multiple spaces and line breaks inside ordinary paragraphs into a single space.

## 3.3 Line Break

The `<br>` element inserts a line break. It is a void element.

```html
<p>
    Name: Suman<br>
    Course: Web Development<br>
    Language: HTML
</p>
```

Do not use multiple line breaks to create page spacing. Use CSS margins and padding instead.

## 3.4 Horizontal Line

The `<hr>` element represents a **thematic break** between sections. It is also a void element.

```html
<h2>HTML</h2>
<p>HTML creates webpage structure.</p>

<hr>

<h2>CSS</h2>
<p>CSS styles the webpage.</p>
```

## 3.5 Text Formatting Elements

| Element | Purpose | Example Output |
| --- | --- | --- |
| `<b>` | Attention without extra importance | **Bold** |
| `<strong>` | Strong importance | **Important** |
| `<i>` | Alternative voice or technical term | *Italic* |
| `<em>` | Stress emphasis | *Emphasized* |
| `<mark>` | Highlighted relevance | Highlighted |
| `<small>` | Side comments or fine print | Small text |
| `<del>` | Deleted content | ~~Deleted~~ |
| `<ins>` | Inserted content | Inserted |
| `<sub>` | Subscript | H₂O |
| `<sup>` | Superscript | X² |

Example:

```html
<b>Bold text</b>

<strong>Important information</strong>

<i>Technical term</i>

<em>Emphasized text</em>

<mark>Highlighted text</mark>

<small>Copyright information</small>

<del>₹1000</del>

<ins>₹799</ins>

<p>Water: H<sub>2</sub>O</p>

<p>Square: X<sup>2</sup></p>
```

### Difference between bold and strong

| `<b>` | `<strong>` |
| --- | --- |
| Draws attention to text | Indicates strong importance |
| Usually displayed in bold | Usually displayed in bold |
| Does not add strong importance | Provides semantic meaning |

Similarly, `<i>` represents an alternative voice or technical term, whereas `<em>` indicates stress emphasis.

> **Semantic note:** Browsers may style both pairs similarly, but screen readers and search engines can interpret the meaning differently.

## 3.6 Preformatted Text

The `<pre>` element preserves spaces and line breaks exactly as written in the source.

```html
<pre>
Name:     Suman
Course:   HTML
Level:    Beginner
</pre>
```

It is useful for displaying formatted text and code.

```html
<pre><code>
let number = 10;
console.log(number);
</code></pre>
```

## Other Useful Text Elements

| Element | Purpose |
| --- | --- |
| `<code>` | Inline or block code |
| `<kbd>` | Keyboard input |
| `<samp>` | Sample output from a program |
| `<abbr>` | Abbreviation with expanded title |
| `<blockquote>` | Block quotation |
| `<q>` | Short inline quotation |

Example:

```html
<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.</p>
<p>The <abbr title="HyperText Markup Language">HTML</abbr> standard is maintained by WHATWG.</p>
<blockquote cite="https://developer.mozilla.org/">
    HTML describes the structure of web content.
</blockquote>
```

## Key Points to Remember

- Use headings for logical hierarchy, not visual size.
- `<b>`/`<i>` are presentational hints; `<strong>`/`<em>` carry meaning.
- `pre` preserves whitespace; `code` marks code.
- `<br>` and `<hr>` are void elements.

## Common Mistakes

- Skipping heading levels or using multiple `<h1>` elements for styling.
- Using `<br>` repeatedly instead of CSS spacing.
- Using `<b>` when the text is genuinely important (`<strong>` is better).
- Forgetting that normal paragraph whitespace collapses.

## Practice Tasks

1. Create a "Product Launch" article using `<h1>`–`<h3>`, paragraphs and an `<hr>`.
2. Write a price update using `<del>` and `<ins>`.
3. Display a chemical formula and a mathematical power using `<sub>` and `<sup>`.
4. Print a small aligned table using `<pre>`.

## Interview Questions

1. **What is the difference between `<b>` and `<strong>`?** — `<b>` draws attention without importance; `<strong>` conveys strong importance and semantics.
2. **What is the difference between `<i>` and `<em>`?** — `<i>` marks an alternative voice or technical term; `<em>` adds stress emphasis.
3. **Does `<br>` create a new paragraph?** — No, it only inserts a line break inside the current content.
4. **When should you use `<pre>`?** — When whitespace and formatting must be preserved, such as code or aligned text.
5. **Which elements are void elements in this chapter?** — `<br>` and `<hr>`.

## Quick Revision Checklist

- [ ] I can use all six heading levels in the right hierarchy.
- [ ] I know the semantic difference between `<b>`/`<strong>` and `<i>`/`<em>`.
- [ ] I can use `<mark>`, `<small>`, `<del>`, `<ins>`, `<sub>` and `<sup>`.
- [ ] I can preserve formatting using `<pre>` and `<code>`.
- [ ] I know other useful text elements such as `<abbr>`, `<kbd>` and `<blockquote>`.
