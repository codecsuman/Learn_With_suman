---
{
  "schemaVersion": 1,
  "id": "html-phase-1-fundamentals-html-lists-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 5: HTML Lists — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 1", "Chapter 5", "Lists"],
  "role": "lesson",
  "topicGroup": "Chapter 5: HTML Lists",
  "difficulty": "beginner",
  "estimatedMinutes": 9
}
---
Lists organize related information. HTML provides three main list types: ordered lists, unordered lists and description lists.

## 5.1 Ordered Lists

Ordered lists display items in a meaningful sequence.

```html
<ol>
    <li>Learn HTML</li>
    <li>Learn CSS</li>
    <li>Learn JavaScript</li>
</ol>
```

Browser output:

```text
1. Learn HTML
2. Learn CSS
3. Learn JavaScript
```

Use `<ol>` when the order matters, such as steps in a recipe, a ranked list or instructions.

## 5.2 Unordered Lists

Unordered lists display items without a required sequence.

```html
<ul>
    <li>React</li>
    <li>Node.js</li>
    <li>MongoDB</li>
</ul>
```

Browser output:

```text
• React
• Node.js
• MongoDB
```

Use `<ul>` for navigation menus, feature lists, bullet lists and tag collections.

## 5.3 Description Lists

Description lists represent groups of terms and descriptions.

```html
<dl>
    <dt>HTML</dt>
    <dd>Structures webpages.</dd>

    <dt>CSS</dt>
    <dd>Styles webpages.</dd>

    <dt>JavaScript</dt>
    <dd>Adds behavior to webpages.</dd>
</dl>
```

- `<dl>` defines the description list.
- `<dt>` defines the term.
- `<dd>` defines its description.

Use description lists for glossaries, FAQs (question/answer pairs) and metadata/definition pairs.

## 5.4 Nested Lists

```html
<ul>
    <li>Frontend
        <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
        </ul>
    </li>

    <li>Backend
        <ul>
            <li>Node.js</li>
            <li>Express.js</li>
        </ul>
    </li>
</ul>
```

A nested list must be placed **inside an `<li>`** element, not directly inside `<ul>` or `<ol>`.

Incorrect:

```html
<ul>
    <li>Frontend</li>
    <ul>
        <li>HTML</li>
    </ul>
</ul>
```

## 5.5 Custom List Attributes

```html
<ol type="A" start="3">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ol>
```

Output: C. HTML, D. CSS, E. JavaScript.

| Attribute | Purpose |
| --- | --- |
| `type="1"` | Numeric numbering |
| `type="A"` | Uppercase letters |
| `type="a"` | Lowercase letters |
| `type="I"` | Uppercase Roman numerals |
| `type="i"` | Lowercase Roman numerals |
| `start` | Starting ordinal number |
| `reversed` | Descending numbering |
| `value` | Overrides an individual ordered list item's number |

Example with `reversed` and `value`:

```html
<ol start="5" reversed>
    <li>Step Five</li>
    <li value="10">Step Ten</li>
    <li>Step Nine</li>
</ol>
```

For custom bullet designs, use the CSS `list-style-type` property instead of deprecated HTML attributes.

### Styling lists with CSS

```css
ul {
    list-style-type: square;
}

ol {
    list-style-type: upper-roman;
}

li {
    margin-bottom: 8px;
}
```

## Key Points to Remember

- `<ol>` is for ordered content; `<ul>` is for unordered content.
- `<li>` represents each list item.
- `<dl>`, `<dt>` and `<dd>` create description lists.
- Nested lists go inside an `<li>`.
- Use CSS for custom bullet styles; HTML list attributes are mainly for simple numbering controls.

## Common Mistakes

- Placing a nested list directly inside `<ul>` instead of inside an `<li>`.
- Using `<br>` between items instead of real list elements.
- Using `<ul>` for step-by-step instructions where order matters.
- Closing `<li>` in the wrong place or nesting lists incorrectly.

## Practice Tasks

1. Build a course syllabus using an ordered list of phases with nested unordered lists of chapters.
2. Create a glossary using a description list for five HTML terms.
3. Build a navigation menu using a list inside `<nav>`.
4. Create an ordered list that starts at 10 and counts down with `reversed`.

## Interview Questions

1. **What is the difference between `<ol>` and `<ul>`?** — `<ol>` is ordered/sequence-based; `<ul>` is unordered.
2. **Which elements build a description list?** — `<dl>` for the list, `<dt>` for terms and `<dd>` for descriptions.
3. **How do you create a nested list?** — Place the inner `<ul>` or `<ol>` inside an `<li>` of the outer list.
4. **What does `start="3"` do on an ordered list?** — It begins numbering at the specified value (for example, 3 or C depending on `type`).
5. **What is the purpose of the `reversed` attribute?** — It reverses the numbering order of an ordered list.

## Quick Revision Checklist

- [ ] I can create ordered, unordered and description lists.
- [ ] I can nest lists correctly inside `<li>`.
- [ ] I know the list attributes `type`, `start`, `reversed` and `value`.
- [ ] I can style list markers with CSS.
