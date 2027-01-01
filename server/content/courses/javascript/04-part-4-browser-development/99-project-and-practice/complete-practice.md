---
{
  "schemaVersion": 1,
  "id": "javascript-part-4-browser-development-project-and-practice-complete-practice",
  "slug": "complete-practice",
  "title": "Part 4: Development Project and Practice",
  "order": 1,
  "published": true,
  "contentStatus": "published",
  "role": "lesson",
  "tags": [
    "JavaScript",
    "Part 4",
    "Practice"
  ]
}
---
# Part 4: Practical Development Project

## Static example: Task Management Application

This project combines DOM manipulation, event handling, form validation, event delegation, Local Storage, dynamic rendering and search filtering.

### Project features

- Add and delete tasks.
- Mark tasks as completed.
- Search tasks.
- Filter pending and completed tasks.
- Display task statistics.
- Persist tasks in Local Storage.
- Restore tasks after reloading.
- Toggle between light and dark mode.

### Project structure

```plaintext
task-manager/
├── index.html
├── style.css
└── app.js
```

## Step 1: HTML

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>Task Manager</title>

    <link rel="stylesheet" href="style.css">
</head>
<body>

    <main class="container">

        <header>
            <h1>Task Manager</h1>
            <button id="themeBtn">Change Theme</button>
        </header>

        <form id="taskForm">
            <input
                id="taskInput"
                placeholder="Enter a task"
                aria-label="New task"
                required
            >

            <button type="submit">Add Task</button>
        </form>

        <input
            id="searchInput"
            placeholder="Search tasks"
            aria-label="Search tasks"
        >

        <select id="filter" aria-label="Filter tasks">
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
        </select>

        <p id="stats" aria-live="polite"></p>

        <ul id="taskList"></ul>

    </main>

    <script src="app.js" defer></script>

</body>
</html>
```

## Step 2: CSS

**style.css**

```css
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f1f5f9;
    color: #1e293b;
    margin: 0;
    padding: 30px;
}

.container {
    max-width: 650px;
    margin: auto;
    background: white;
    padding: 24px;
    border-radius: 16px;
}

header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

input,
select,
button {
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    margin: 5px 0;
}

button {
    background: #2563eb;
    color: white;
    cursor: pointer;
}

ul {
    padding: 0;
    list-style: none;
}

li {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    margin-bottom: 10px;
    background: #f1f5f9;
    border-radius: 8px;
}

li span {
    flex: 1;
    overflow-wrap: anywhere;
}

li.completed span {
    text-decoration: line-through;
    opacity: 0.6;
}

body.dark {
    background: #121212;
    color: white;
}

body.dark .container {
    background: #202124;
}

body.dark li {
    background: #303136;
}
```

## Step 3: JavaScript

**app.js**

```javascript
const form = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const searchInput = document.querySelector("#searchInput");
const filter = document.querySelector("#filter");
const taskList = document.querySelector("#taskList");
const stats = document.querySelector("#stats");
const themeBtn = document.querySelector("#themeBtn");

function loadTasks() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("tasks") ?? "[]"
        );

        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

let tasks = loadTasks();

function saveTasks() {
    try {
        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );
    } catch (error) {
        console.error("Unable to save tasks", error);
    }
}

function renderTasks() {
    const query = searchInput.value.trim().toLowerCase();

    const visibleTasks = tasks.filter(task => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(query);

        const matchesFilter =
            filter.value === "all" ||
            (filter.value === "completed" && task.completed) ||
            (filter.value === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    taskList.replaceChildren();

    visibleTasks.forEach(task => {
        const li = document.createElement("li");
        li.dataset.id = task.id;

        li.classList.toggle(
            "completed",
            task.completed
        );

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.action = "toggle";

        checkbox.setAttribute(
            "aria-label",
            `Complete ${task.title}`
        );

        const title = document.createElement("span");
        title.textContent = task.title;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.action = "delete";

        li.append(checkbox, title, deleteBtn);

        taskList.append(li);
    });

    const completed = tasks.filter(
        task => task.completed
    ).length;

    stats.textContent =
        `Total: ${tasks.length} | ` +
        `Completed: ${completed} | ` +
        `Pending: ${tasks.length - completed}`;
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) return;

    const task = {
        id: crypto.randomUUID(),
        title,
        completed: false
    };

    tasks = [...tasks, task];

    saveTasks();
    renderTasks();

    form.reset();
    taskInput.focus();
});

taskList.addEventListener("click", event => {
    const button = event.target.closest(
        '[data-action="delete"]'
    );

    if (!button) return;

    const id = button.closest("li").dataset.id;

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
});

taskList.addEventListener("change", event => {
    if (!event.target.matches('[data-action="toggle"]')) {
        return;
    }

    const id = event.target.closest("li").dataset.id;

    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: event.target.checked }
            : task
    );

    saveTasks();
    renderTasks();
});

searchInput.addEventListener("input", renderTasks);

filter.addEventListener("change", renderTasks);

const theme = localStorage.getItem("theme") ?? "light";

document.body.classList.toggle(
    "dark",
    theme === "dark"
);

themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );
});

renderTasks();
```

Run the project using a local development server, such as VS Code Live Server. The example uses `crypto.randomUUID()`, which requires a secure context such as localhost or HTTPS.

## Static example: project preview

# Task Manager

Total tasks

# 5

Completed

# 2

Pending

# 3

Add

AllPendingCompleted

~~Complete JavaScript ES6+~~

~~Learn DOM manipulation~~

Practice event delegation

Build a task manager

Learn browser APIs

Overall progress

40%

Clear completed tasks

Static example: learning preview. The standalone JavaScript project implements Local Storage persistence; this preview uses temporary state.

## Concepts implemented

| Concept          | Application                 |
| ---------------- | --------------------------- |
| querySelector    | Access HTML elements        |
| createElement    | Generate task elements      |
| textContent      | Safely display task titles  |
| classList        | Theme and completed styles  |
| dataset          | Task identifiers            |
| addEventListener | User interactions           |
| Event delegation | Delete and complete actions |
| preventDefault   | Handle form submission      |
| Form validation  | Prevent empty tasks         |
| Local Storage    | Save tasks and theme        |
| JSON             | Serialize application data  |
| Array filter     | Search and filter tasks     |
| Array map        | Immutable task updates      |

# Part 4: Common Mistakes and Best Practices

| Common mistake                            | Recommended approach                    |
| ----------------------------------------- | --------------------------------------- |
| Accessing DOM before it loads             | Use defer or appropriate initialization |
| Ignoring null selector results            | Check whether the element exists        |
| Using innerHTML with user input           | Use textContent for plain text          |
| Excessive inline styles                   | Use CSS classes                         |
| Adding listeners repeatedly               | Manage listener lifecycle               |
| Attaching listeners to every list item    | Consider event delegation               |
| Confusing target and currentTarget        | Understand event propagation            |
| Relying only on frontend validation       | Validate on the backend                 |
| Storing objects directly in Local Storage | Use JSON serialization                  |
| Storing passwords in browser storage      | Never store plain-text credentials      |
| Trusting client-side file validation      | Validate uploads on the server          |
| Requesting permissions immediately        | Request when the user needs the feature |
| Forgetting observer cleanup               | Use disconnect() or unobserve()         |
| Assuming browser APIs always exist        | Use feature detection                   |

# Part 4: Practice Exercises

## Practice tracker

Practice checklist: 54 items (static reference).
**Chapter 14 — DOM Manipulation**

Select elements using all five DOM selection methods.

Change heading content dynamically.

Create a light and dark mode toggle.

Change element styles using JavaScript.

Create and remove list elements.

Build a dynamic product card.

Practice parent, child and sibling traversal.

Render an array of products dynamically.

Build a search and filter interface.

Create an accordion component.

**Chapter 15 — Events**

Build a button click counter.

Create mouse hover effects.

Implement a keyboard search shortcut.

Create a live character counter.

Demonstrate target and currentTarget.

Demonstrate event bubbling.

Demonstrate event capturing.

Build a dynamic list using event delegation.

Prevent default form submission.

Practice stopPropagation().

**Chapter 16 — Forms and Validation**

Create a registration form.

Validate required fields.

Validate email addresses.

Create a password requirements indicator.

Validate phone numbers using regex.

Create custom error messages.

Implement real-time form validation.

Collect form values using FormData.

Create dynamic skill fields.

Build a multi-step registration form.

**Chapter 17 — Storage and Cookies**

Save and retrieve Local Storage values.

Store temporary data in Session Storage.

Store an array of products using JSON.

Build a persistent shopping cart.

Save theme preferences.

Synchronize themes across tabs.

Create a cookie with expiration.

Delete a cookie.

Build a persistent notes application.

Explain secure cookie-based authentication.

**Chapter 18 — Browser APIs**

Create a scroll-to-top button.

Detect system theme preferences.

Display online and offline status.

Read URL parameters.

Build an API query string generator.

Practice browser history navigation.

Request geolocation with permission.

Create a copy-to-clipboard button.

Build an image preview using FileReader.

Create a drag-and-drop file area.

Implement lazy loading using IntersectionObserver.

Monitor DOM changes using MutationObserver.

Observe component dimensions using ResizeObserver.

Create permission-based notifications.


# Importance for Frontend and MERN Development

DOM manipulation

Essential

Event handling

Essential

Forms and validation

Essential

Dynamic rendering

Essential

Browser authentication

Essential

Local Storage and cookies

Essential

FormData and file uploads

Essential

Event delegation

High

URLSearchParams

High

Regular expressions

High

History API

High

Intersection Observer

High

Clipboard API

High

Resize Observer

Advanced

Mutation Observer

Advanced

Geolocation and notifications

Advanced

Suggested learning priorities for frontend and MERN development, not measured industry statistics.

# JavaScript Syllabus Progress

Parts covered

# 4 / 8

Chapters covered

# 18 / 35

Syllabus covered

# 51.4%

Part 1: JavaScript Foundations

Covered

Part 2: JavaScript Programming Concepts

Covered

Part 3: Modern JavaScript (ES6+)

Covered

Part 4: Browser Development

Covered

Part 5: Asynchronous JavaScript and API Development

Pending

Part 6: Advanced JavaScript for Development

Pending

Part 7: Professional JavaScript Development

Pending

Part 8: Development Projects

Pending

# Next: Part 5 — Asynchronous JavaScript and API Development

Part 5 is one of the most important sections for full-stack JavaScript development.

| Chapter | Topics                                                                    |
| ------- | ------------------------------------------------------------------------- |
| 19      | Synchronous and asynchronous JavaScript, callbacks, Promises, async/await |
| 20      | JavaScript runtime, call stack, event loop, microtasks and macrotasks     |
| 21      | JSON and API data processing                                              |
| 22      | Fetch API, HTTP methods, REST APIs, CORS, error handling, AbortController |
| 23      | WebSockets, Socket.IO, real-time chat and notifications                   |

After completing Part 5, you will have the JavaScript foundation needed to understand frontend-backend communication, asynchronous operations, API integration and real-time MERN applications.
