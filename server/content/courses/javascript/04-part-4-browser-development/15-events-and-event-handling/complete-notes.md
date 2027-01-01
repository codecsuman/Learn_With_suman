---
{
  "schemaVersion": 1,
  "id": "javascript-part-4-browser-development-events-and-event-handling-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 15: Events and Event Handling — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 4",
    "Chapter 15"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 15: Events and Event Handling",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 15: JavaScript Events

## 15.1 What is an Event?

An event is an action or occurrence that JavaScript can respond to.

Examples include clicking a button, typing in an input, submitting a form, scrolling a webpage or resizing a browser window.

### Event-driven programming

**User action**

Clicks a button

**Browser event**

click event is dispatched

**Event listener**

JavaScript receives the event

**Event handler**

Executes application logic

**UI update**

Changes are displayed

## 15.2 Event Listeners

The recommended method for registering event handlers is `addEventListener()`.

### Syntax

```javascript
element.addEventListener(eventType, handler, options);
```

### Example

```html
<button id="btn">Click Me</button>
```

```javascript
const button = document.querySelector("#btn");

button.addEventListener("click", function () {
    console.log("Button clicked");
});
```

### Using arrow functions

```javascript
button.addEventListener("click", () => {
    console.log("Button clicked");
});
```

### Removing an event listener

```javascript
function handleClick() {
    console.log("Clicked");
}

button.addEventListener("click", handleClick);

button.removeEventListener("click", handleClick);
```

The same function reference and matching capture setting must be used when removing the listener.

### Event listener options

```javascript
button.addEventListener("click", handleClick, {
    once: true
});
```

| Option    | Purpose                                         |
| --------- | ----------------------------------------------- |
| `once`    | Automatically remove after first invocation     |
| `capture` | Listen during the capture phase                 |
| `passive` | Indicates the handler will not cancel the event |
| `signal`  | Allows removal using AbortController            |

## 15.3 Mouse Events

| Event       | Description                        |
| ----------- | ---------------------------------- |
| click       | Click or equivalent activation     |
| dblclick    | Double-click                       |
| mousedown   | Mouse button pressed               |
| mouseup     | Mouse button released              |
| mousemove   | Mouse moves                        |
| mouseenter  | Mouse enters element               |
| mouseleave  | Mouse leaves element               |
| mouseover   | Mouse enters element or descendant |
| mouseout    | Mouse leaves element or descendant |
| contextmenu | Context menu requested             |

```javascript
const box = document.querySelector("#box");

box.addEventListener("mouseenter", () => {
    box.style.backgroundColor = "blue";
});

box.addEventListener("mouseleave", () => {
    box.style.backgroundColor = "gray";
});
```

For applications supporting mouse, touch and pen input, consider pointer events such as `pointerdown`, `pointermove` and `pointerup`.

## 15.4 Keyboard Events

Keyboard events allow JavaScript to respond to keyboard interactions.

```javascript
document.addEventListener("keydown", event => {
    console.log(event.key);
    console.log(event.code);
});
```

| Event    | Purpose         |
| -------- | --------------- |
| keydown  | Key is pressed  |
| keyup    | Key is released |
| keypress | Deprecated      |

### Keyboard shortcut example

```javascript
document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k") {

        event.preventDefault();

        document.querySelector("#search").focus();
    }
});
```

This is useful for implementing search shortcuts in dashboards and learning platforms.

## 15.5 Input and Form Events

| Event  | Purpose                     |
| ------ | --------------------------- |
| input  | User changes an input value |
| change | Value change is committed   |
| focus  | Element receives focus      |
| blur   | Element loses focus         |
| submit | Form submission             |
| reset  | Form reset                  |

### Live character counter

```html
<textarea id="message" maxlength="100"></textarea>

<p id="counter">0 / 100</p>
```

```javascript
const message = document.querySelector("#message");
const counter = document.querySelector("#counter");

message.addEventListener("input", event => {
    counter.textContent =
        `${event.target.value.length} / 100`;
});
```

Write a message

input event simulation

0 / 100

Remaining characters: 100

## 15.6 The Event Object

When an event occurs, the browser provides an event object containing information about that event.

```javascript
button.addEventListener("click", event => {
    console.log(event.type);
    console.log(event.target);
    console.log(event.currentTarget);
});
```

### Important event properties

| Property           | Description                                                |
| ------------------ | ---------------------------------------------------------- |
| `type`             | Event name                                                 |
| `target`           | Element where the event originated, subject to retargeting |
| `currentTarget`    | Element whose listener is executing                        |
| `clientX`          | Horizontal viewport coordinate                             |
| `clientY`          | Vertical viewport coordinate                               |
| `key`              | Keyboard key value                                         |
| `code`             | Physical keyboard key identifier                           |
| `ctrlKey`          | Whether Ctrl is pressed                                    |
| `shiftKey`         | Whether Shift is pressed                                   |
| `timeStamp`        | Event timestamp                                            |
| `defaultPrevented` | Whether default behaviour was cancelled                    |

### target vs currentTarget

```html
<button id="button">
    <span>Click Me</span>
</button>
```

```javascript
const button = document.querySelector("#button");

button.addEventListener("click", event => {
    console.log(event.target.tagName);
    console.log(event.currentTarget.tagName);
});
```

If the span is clicked:

```plaintext
SPAN
BUTTON
```

## 15.7 Event Propagation

Event propagation describes how an event travels through the DOM tree.

There are three phases:

1. Capturing phase: event travels toward the target.
2. Target phase: event reaches the target element.
3. Bubbling phase: a bubbling event travels back through its ancestors.

## 15.8 Event Bubbling

By default, many event listeners respond during the bubbling phase.

```html
<div id="parent">
    <button id="child">Click Me</button>
</div>
```

```javascript
const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

parent.addEventListener("click", () => {
    console.log("Parent clicked");
});

child.addEventListener("click", () => {
    console.log("Child clicked");
});
```

When the child button is clicked:

```plaintext
Child clicked
Parent clicked
```

## 15.9 Event Capturing

To register a capturing listener, set `capture: true`.

```javascript
parent.addEventListener("click", () => {
    console.log("Parent capturing");
}, true);

child.addEventListener("click", () => {
    console.log("Child clicked");
});
```

Output:

```plaintext
Parent capturing
Child clicked
```

### Static example: event propagation simulator

Use capturing listeners on ancestors

Call stopPropagation() on button

Outer div

Parent divClick child button

**Execution order**\
Click the button to simulate propagation.

Clear console

## 15.10 Event Delegation

Event delegation is a technique where a parent element handles events originating from its child elements.

Instead of adding an event listener to every child, register a single listener on their common parent.

```html
<ul id="skills">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ul>
```

```javascript
const skills = document.querySelector("#skills");

skills.addEventListener("click", event => {
    const item = event.target.closest("li");

    if (!item || !skills.contains(item)) return;

    console.log(item.textContent);
});
```

### Individual listeners vs event delegation

**Individual listeners**

Parent

HTML

CSS

JavaScript

3 event listeners

**Event delegation**

Parent

HTML

CSS

JavaScript

1 event listener

### Advantages

Event delegation reduces repetitive listeners, simplifies dynamic list handling and works with newly added child elements when the relevant events bubble.

It is especially useful for shopping carts, notification lists, tables, task managers and product grids.

## 15.11 preventDefault()

Prevents a cancelable event's default browser behaviour.

```html
<form id="loginForm">
    <input type="email" name="email">
    <button type="submit">Login</button>
</form>
```

```javascript
const form = document.querySelector("#loginForm");

form.addEventListener("submit", event => {
    event.preventDefault();

    console.log("Handle login using JavaScript");
});
```

The form's normal navigation or submission is prevented, allowing JavaScript to process the data.

## 15.12 stopPropagation()

Prevents an event from continuing through the propagation path.

```javascript
child.addEventListener("click", event => {
    event.stopPropagation();

    console.log("Child clicked");
});
```

### preventDefault vs stopPropagation

| Method                       | Purpose                                               |
| ---------------------------- | ----------------------------------------------------- |
| `preventDefault()`           | Prevent default browser action                        |
| `stopPropagation()`          | Stop further event propagation                        |
| `stopImmediatePropagation()` | Also stop subsequent listeners on the current element |

`preventDefault()` does not stop propagation, and `stopPropagation()` does not automatically prevent default behaviour.
