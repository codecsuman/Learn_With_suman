---
{
  "schemaVersion": 1,
  "id": "html-phase-4-professional-html-with-other-technologies-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 18: HTML with Other Technologies — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 4", "Chapter 18", "CSS", "JavaScript", "React", "MERN", "APIs"],
  "role": "lesson",
  "topicGroup": "Chapter 18: HTML with Other Technologies",
  "difficulty": "advanced",
  "estimatedMinutes": 16
}
---
HTML rarely works alone. CSS styles it, JavaScript makes it interactive, frameworks generate it and backend APIs exchange data with it.

## 18.1 HTML, CSS and JavaScript

| Technology | Responsibility |
| --- | --- |
| **HTML** | Structure and meaning |
| **CSS** | Appearance and layout |
| **JavaScript** | Behaviour and logic |

HTML describes content; CSS controls presentation; JavaScript adds interactivity and dynamic behaviour.

## 18.2 HTML + CSS Integration

**HTML:**

```html
<link rel="stylesheet" href="style.css">

<h1 class="heading">Learn HTML</h1>

<button class="btn">Start Learning</button>
```

**CSS:**

```css
.heading {
    color: navy;
    font-size: 32px;
}

.btn {
    background-color: blue;
    color: white;
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
}
```

Use classes to target elements for styling and keep styles in external stylesheets for maintainability.

## 18.3 HTML + JavaScript Integration

```html
<h1 id="heading">Hello World</h1>

<button id="changeBtn">Change Text</button>

<script>
    const button = document.getElementById("changeBtn");

    button.addEventListener("click", () => {
        document.getElementById("heading").textContent =
            "Welcome to JavaScript";
    });
</script>
```

### How it works

1. HTML creates the heading and button.
2. JavaScript selects the elements by ID.
3. A click listener responds to user input.
4. The heading's `textContent` is updated, and the DOM re-renders.

For larger applications, place JavaScript in an external file and load it with `defer`:

```html
<script src="app.js" defer></script>
```

## 18.4 HTML + Bootstrap

Bootstrap is a frontend framework that provides reusable CSS classes and JavaScript components.

```html
<div class="container">
    <h1 class="text-primary">Welcome</h1>

    <button class="btn btn-primary">
        Start Learning
    </button>
</div>
```

Bootstrap must be installed or linked for its classes to work. Example CDN link in `<head>`:

```html
<link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
>
```

Remember that Bootstrap classes still operate on semantic HTML; use proper elements, labels and accessible names.

## 18.5 HTML + Tailwind CSS

Tailwind CSS is a **utility-first** CSS framework.

```html
<div class="rounded-xl bg-white p-6 shadow-lg">

    <h1 class="text-2xl font-bold text-blue-600">
        HTML Course
    </h1>

    <button class="mt-4 rounded-lg bg-blue-600
                   px-4 py-2 text-white">
        Start Learning
    </button>

</div>
```

Tailwind must be configured and compiled into your project for its utility classes to work.

## 18.6 HTML with React JSX

JSX is a syntax extension used to describe user interfaces in React.

**HTML:**

```html
<div class="card">
    <label for="name">Name</label>
    <input type="text" id="name">
</div>
```

**React JSX:**

```javascript
function StudentForm() {
    return (
        <div className="card">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" />
        </div>
    );
}
```

### HTML vs JSX

| HTML | JSX |
| --- | --- |
| `class` | `className` |
| `for` | `htmlFor` |
| `onclick` | `onClick` |
| `<img>` | `<img />` |
| `<input>` | `<input />` |
| Inline style string | Style object |
| Static markup | Supports JavaScript expressions |
| Browser parses HTML | JSX is transformed into JavaScript |

JSX example with dynamic content:

```javascript
function Welcome() {
    const name = "Suman";

    return <h1>Welcome, {name}</h1>;
}
```

### Accessibility in JSX

- Use `htmlFor` so labels still associate with inputs.
- Keep semantic elements (`header`, `nav`, `main`, `button`) instead of div-only structures.
- Provide accessible names for icon buttons.
- Use `onClick` on `<button>` rather than on a clickable `<div>`.

## 18.7 HTML with Backend APIs

In a MERN application, the frontend collects user information and sends it to a backend API.

```text
Browser form -> JavaScript fetch/axios -> Express API -> Database
             <- JSON response           <- Validation <- Result
```

**HTML:**

```html
<form id="registerForm">
    <label for="name">Name</label>
    <input id="name" name="name" required>

    <label for="email">Email</label>
    <input type="email" id="email" name="email" required>

    <button type="submit">Register</button>
</form>
```

**JavaScript:**

```javascript
const form = document.getElementById("registerForm");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = Object.fromEntries(
        new FormData(form)
    );

    try {
        const response = await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Registration failed");
        }

        const result = await response.json();

        console.log(result);

    } catch (error) {
        console.error(error.message);
    }
});
```

**Express backend example:**

```javascript
import express from "express";

const app = express();

app.use(express.json());

app.post("/api/register", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    res.status(200).json({
        message: "Data received successfully"
    });
});

app.listen(3000);
```

This is a demonstration of frontend-backend communication. A production registration system also needs complete validation, database integration, appropriate authentication and security controls.

### Form submission checklist

- Use `event.preventDefault()` when handling submission in JavaScript.
- Send a correct `Content-Type` header (`application/json` or `multipart/form-data`).
- Validate data on both client and server.
- Return appropriate HTTP status codes.
- Show accessible success and error messages in the DOM.
- Never expose secrets in frontend code.

## 18.8 HTML Templates

Server-side template engines generate dynamic HTML using backend data.

Examples include **EJS, Pug and Handlebars**.

**EJS example:**

```html
<h1>Welcome, <%= username %></h1>
```

The server replaces the template expression with the provided value. Always escape untrusted values in templates to prevent XSS (EJS `<%= %>` escapes HTML by default; raw output tags can be dangerous).

## 18.9 Understanding DOM Structure

**DOM** stands for **Document Object Model**. It is the browser's tree representation of the HTML document.

```text
document
└── html
    ├── head
    │   ├── meta
    │   └── title
    └── body
        ├── header
        ├── main
        └── footer
```

JavaScript DOM methods:

| Method | Purpose |
| --- | --- |
| `getElementById()` | Select element by ID |
| `querySelector()` | Select first matching element |
| `querySelectorAll()` | Select all matching elements |
| `createElement()` | Create an element |
| `appendChild()` | Append a child node |
| `remove()` | Remove an element |
| `setAttribute()` | Set an attribute |
| `addEventListener()` | Register an event handler |

### DOM manipulation example

```javascript
const list = document.querySelector("#course-list");

const item = document.createElement("li");
item.textContent = "HTML Course";
item.setAttribute("data-level", "beginner");

list.appendChild(item);
```

## Key Points to Remember

- HTML provides structure; CSS styles it; JavaScript adds behaviour.
- Bootstrap and Tailwind are CSS-focused tools that still rely on good HTML.
- JSX is close to HTML but uses `className`, `htmlFor`, camelCase events and self-closing tags.
- Forms typically submit JSON to backend APIs via `fetch`; always validate on the server.
- Templates generate HTML on the server; escaping is essential.
- The DOM is a live tree that JavaScript can query and update.

## Common Mistakes

- Using `class` and `for` instead of `className` and `htmlFor` in JSX.
- Using `onclick` lowercase in React instead of `onClick`.
- Forgetting to call `event.preventDefault()` in a JavaScript form handler.
- Trusting client-side validation only.
- Inserting untrusted template or API data as raw HTML.
- Mutating DOM in inefficient or unsafe ways instead of using `textContent` and safe APIs.

## Practice Tasks

1. Style a semantic HTML page with an external CSS file.
2. Add a button that changes a heading's text with JavaScript and `addEventListener`.
3. Rebuild a small form component in React using JSX and `htmlFor`.
4. Connect a form to an Express endpoint via `fetch` and display a success message.
5. Create a list item with `createElement`, set its text and append it to the DOM.
6. Write an EJS template that escapes user-provided values.

## Interview Questions

1. **What are the roles of HTML, CSS and JavaScript?** — HTML structures content, CSS styles it, and JavaScript adds behaviour and logic.
2. **What are the key differences between HTML and JSX?** — JSX uses `className`, `htmlFor`, camelCase event names, self-closing tags, style objects and JavaScript expressions.
3. **Why call `event.preventDefault()` on a form submit handler?** — To stop the browser's default full-page form submission so JavaScript can handle it, for example with `fetch`.
4. **What is the DOM?** — The browser's object tree representing the parsed HTML document, accessible and modifiable via JavaScript.
5. **What is the difference between `getElementById` and `querySelector`?** — `getElementById` selects by unique ID and returns one element; `querySelector` accepts any CSS selector and returns the first match.
6. **Why is escaping important in server-side templates?** — To prevent user data from being interpreted as HTML/JavaScript and causing XSS.
7. **What must a production registration API include?** — Server-side validation, database persistence, secure authentication, HTTPS, error handling and security protections.

## Quick Revision Checklist

- [ ] I can connect HTML with external CSS and JavaScript.
- [ ] I know how Bootstrap and Tailwind classes apply to HTML.
- [ ] I can convert HTML to JSX and explain the differences.
- [ ] I can submit a form to an API with `fetch` and handle the response.
- [ ] I understand why server-side validation is required.
- [ ] I can use core DOM selection and manipulation methods.
- [ ] I know how template engines generate HTML safely.
