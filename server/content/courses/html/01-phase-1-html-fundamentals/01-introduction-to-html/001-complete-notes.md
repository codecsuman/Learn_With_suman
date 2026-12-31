---
{
  "schemaVersion": 1,
  "id": "html-phase-1-fundamentals-introduction-to-html-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 1: Introduction to HTML — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 1", "Chapter 1", "Fundamentals"],
  "role": "lesson",
  "topicGroup": "Chapter 1: Introduction to HTML",
  "difficulty": "beginner",
  "estimatedMinutes": 12
}
---
## 1.1 What is HTML?

HTML stands for **HyperText Markup Language**. It is the standard markup language used to create and structure webpages.

HTML describes the structure and meaning of webpage content, including headings, paragraphs, images, links, tables, forms and multimedia.

HTML is **not a programming language** because it does not independently provide programming logic such as loops, conditions and algorithms. It is a markup language.

### Meaning of HTML

| Term | Meaning |
| --- | --- |
| HyperText | Text that connects to other documents through hyperlinks |
| Markup | Tags used to describe and structure content |
| Language | A standardized set of syntax and rules |

### Features of HTML

- Easy to learn and understand.
- Platform-independent.
- Supported by modern web browsers.
- Supports multimedia content.
- Provides hyperlinks between webpages.
- Supports forms and user input.
- Integrates with CSS and JavaScript.
- Provides semantic elements for accessibility and SEO.

## 1.2 History and Versions of HTML

HTML was originally developed by **Tim Berners-Lee in 1991** to share documents over the World Wide Web.

| Version | Year | Major Features |
| --- | --- | --- |
| Early HTML | 1991 | Basic text and hyperlinks |
| HTML 2.0 | 1995 | Standardized HTML and forms |
| HTML 3.2 | 1997 | Tables and additional formatting |
| HTML 4.01 | 1999 | Improved CSS and scripting support |
| XHTML 1.0 | 2000 | Strict XML-based syntax |
| HTML5 | 2014 | Semantic elements, multimedia and graphics |
| HTML Living Standard | Ongoing | Continuously updated modern HTML |

Modern HTML is maintained as a **Living Standard by WHATWG**.

## 1.3 HTML vs HTML5

| HTML (older versions) | HTML5 and modern HTML |
| --- | --- |
| Limited native multimedia support | Native audio and video |
| Longer DOCTYPE declarations | Simple DOCTYPE |
| Fewer semantic elements | `header`, `footer`, `article`, `section` |
| Limited form input types | `email`, `date`, `range`, `color` and more |
| Often required external graphics technologies | Supports Canvas and SVG |
| More reliance on external plugins | Reduced dependency on plugins |

Modern HTML DOCTYPE:

```html
<!DOCTYPE html>
```

## 1.4 How HTML Works in a Browser

When a user opens a webpage, the browser receives HTML, interprets its structure and displays the webpage.

```text
HTML source  ->  Browser parser  ->  DOM tree  ->  Rendered page
```

The **DOM (Document Object Model)** represents the HTML document as a tree of objects. JavaScript can access and modify these objects.

## 1.5 HTML Elements, Tags and Attributes

An HTML element generally consists of an opening tag, content and a closing tag.

### HTML tag

A tag identifies the type of content.

```html
<h1>
<p>
<div>
```

### HTML element

An element includes the tags and their content.

```html
<h1>Learn HTML</h1>
<p>This is a paragraph.</p>
```

### HTML attribute

An attribute provides additional information or configuration for an element.

```html
<a href="https://example.com">Visit Website</a>
```

Here, `href` is the attribute name, and `https://example.com` is its value.

### Types of HTML elements

| Type | Examples |
| --- | --- |
| Normal elements | `<p>`, `<div>`, `<h1>` |
| Void elements | `<img>`, `<br>`, `<hr>`, `<input>` |
| Semantic elements | `<header>`, `<article>`, `<footer>` |
| Non-semantic elements | `<div>`, `<span>` |

Void elements cannot contain child content and do not have closing tags.

## 1.6 HTML Syntax and Structure

The general syntax is:

```html
<tagname attribute="value">
    Content
</tagname>
```

Example:

```html
<p class="description">
    Welcome to HTML learning.
</p>
```

HTML tag names are case-insensitive in normal HTML documents, but **lowercase is the recommended convention**.

## 1.7 Creating Your First HTML Page

Create a file named `index.html`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">
    <title>My First Website</title>
</head>
<body>

    <h1>Hello World!</h1>
    <p>Welcome to my first HTML website.</p>

</body>
</html>
```

**Browser output:**

```text
localhost/index.html

Hello World!

Welcome to my first HTML website.
```

## 1.8 Setting Up VS Code for HTML

1. Download and install **Visual Studio Code**.
2. Open VS Code.
3. Create a folder named `html-learning`.
4. Open the folder in VS Code.
5. Create an `index.html` file.
6. Install the optional **Live Server** extension.
7. Type `!` and press **Enter** to generate an HTML boilerplate using Emmet.
8. Open the HTML file in a browser or use Live Server.

Recommended extensions: **Live Server**, **Prettier**, **Auto Rename Tag** and **HTML CSS Support**.

## Key Points to Remember

- HTML is a markup language, not a programming language.
- HTML provides structure and meaning; CSS handles appearance and JavaScript handles behaviour.
- Tags identify content, elements include content, and attributes configure elements.
- Void elements such as `<br>`, `<hr>`, `<img>` and `<input>` have no closing tag.
- Use lowercase tags and proper indentation from day one.

## Common Mistakes

- Calling HTML a programming language.
- Forgetting the closing tag of a normal element.
- Writing a closing tag for a void element such as `</br>`.
- Using `<h1>` just because it looks large instead of following heading hierarchy.

## Practice Tasks

1. Create `index.html` and display your name with an `<h1>` and a short introduction with a `<p>`.
2. Add a link to your favourite learning website using `<a href="...">`.
3. Add the `lang` attribute to `<html>` and explain why it is useful.

## Interview Questions

1. **What is HTML?** — It is the standard markup language used to structure and describe webpage content.
2. **Is HTML a programming language?** — No. It does not include programming logic such as loops, conditions or algorithms.
3. **What is the difference between a tag and an element?** — A tag is the markup identifier; an element includes the opening tag, content and closing tag.
4. **What are void elements?** — Elements that cannot contain content and have no closing tag, such as `<img>`, `<br>`, `<hr>` and `<input>`.
5. **Who maintains the modern HTML Living Standard?** — WHATWG.

## Quick Revision Checklist

- [ ] I can define HTML and explain HyperText and Markup.
- [ ] I know key HTML versions and the HTML5 DOCTYPE.
- [ ] I can identify tags, elements and attributes.
- [ ] I can write and open a basic HTML page.
- [ ] I know how to set up VS Code and Live Server.
