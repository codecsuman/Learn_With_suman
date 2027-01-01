---
{
  "schemaVersion": 1,
  "id": "javascript-part-4-browser-development-dom-manipulation-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 14: DOM Manipulation — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 4",
    "Chapter 14"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 14: DOM Manipulation",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# PART 4: JavaScript Browser Development

**Intermediate to Advanced | Chapters 14–18 | Frontend Development**

Browser development teaches you how JavaScript interacts with HTML, CSS, user actions, browser storage and native browser APIs. These concepts are essential for understanding how React and modern frontend applications work internally.

| Chapter | Topic                       |
| ------- | --------------------------- |
| 14      | DOM Manipulation            |
| 15      | JavaScript Events           |
| 16      | Forms and Validation        |
| 17      | Browser Storage and Cookies |
| 18      | Browser APIs                |

# Chapter 14: DOM Manipulation

## 14.1 What is DOM?

DOM stands for **Document Object Model**.

The DOM is a programming interface that represents an HTML document as a tree of objects called nodes.

When a browser loads an HTML document, it parses the HTML and creates the DOM. JavaScript can then access, modify, create and remove elements without reloading the entire webpage.

### What can JavaScript do using the DOM?

- Change HTML content.
- Modify CSS styles.
- Add or remove HTML elements.
- Handle user interactions.
- Update HTML attributes.
- Create dynamic user interfaces.
- Display data received from APIs.

### Example HTML document

```html
<!DOCTYPE html>
<html>
<head>
    <title>DOM Example</title>
</head>
<body>
    <h1>Hello JavaScript</h1>
    <p>Learning DOM manipulation</p>
    <button>Click Me</button>
</body>
</html>
```

### DOM tree structure

HTML elements become interconnected DOM nodes.

## 14.2 DOM Node Types

Everything in the DOM is represented by nodes.

| Node type | Description                     | Example            |
| --------- | ------------------------------- | ------------------ |
| Document  | Represents the entire document  | `document`         |
| Element   | Represents an HTML element      | `<div>`            |
| Text      | Represents textual content      | Hello World        |
| Comment   | Represents an HTML comment      | `<!-- Comment -->` |
| Attribute | Represents an element attribute | `id="title"`       |

```javascript
console.log(document.nodeType);      // 9
console.log(document.body.nodeType); // 1
```

## 14.3 Selecting HTML Elements

JavaScript provides several methods to access DOM elements.

| Method                     | Returns                        |
| -------------------------- | ------------------------------ |
| `getElementById()`         | Single element or null         |
| `getElementsByClassName()` | Live HTMLCollection            |
| `getElementsByTagName()`   | Live HTMLCollection            |
| `querySelector()`          | First matching element or null |
| `querySelectorAll()`       | Static NodeList                |

### 1. getElementById()

Selects an element using its ID.

```html
<h1 id="title">Hello World</h1>
```

```javascript
const title = document.getElementById("title");

console.log(title.textContent);
```

Output:

```plaintext
Hello World
```

### 2. getElementsByClassName()

Selects elements with a particular class.

```html
<p class="item">HTML</p>
<p class="item">CSS</p>
<p class="item">JavaScript</p>
```

```javascript
const items = document.getElementsByClassName("item");

console.log(items.length);
console.log(items[0].textContent);
```

Output:

```plaintext
3
HTML
```

### 3. getElementsByTagName()

```javascript
const paragraphs = document.getElementsByTagName("p");

console.log(paragraphs.length);
```

### 4. querySelector()

Selects the first element matching a CSS selector.

```javascript
const title = document.querySelector("#title");

const item = document.querySelector(".item");

const button = document.querySelector("button");

const input = document.querySelector('input[type="email"]');
```

### 5. querySelectorAll()

Selects all matching elements.

```javascript
const items = document.querySelectorAll(".item");

items.forEach(item => {
    console.log(item.textContent);
});
```

Output:

```plaintext
HTML
CSS
JavaScript
```

### Static example: DOM selector demonstration

Choose a CSS selector

\#title

.item

p

button

\*

\<h1 id="title">Learn JavaScript\</h1>

\<p class="item">HTML\</p>

\<p class="item">CSS\</p>

\<p class="item">JavaScript\</p>

\<button>Submit\</button>

Highlighted elements match document.querySelectorAll(".item") within this sample.

### HTMLCollection vs NodeList

| Feature          | HTMLCollection | NodeList from querySelectorAll |
| ---------------- | -------------- | ------------------------------ |
| Live updates     | Yes            | No                             |
| forEach()        | Not directly   | Yes                            |
| Array methods    | No             | Limited                        |
| Convert to array | Array.from()   | Array.from()                   |
| Contains         | Elements       | Matching elements              |

```javascript
const elements = document.querySelectorAll(".item");

const array = [...elements];

array.map(element => element.textContent);
```

## 14.4 Changing HTML Content

JavaScript provides three commonly used properties for modifying or reading element content.

### textContent

Reads or changes plain text.

```html
<h1 id="title">Old Title</h1>
```

```javascript
const title = document.querySelector("#title");

title.textContent = "Welcome to JavaScript";
```

### innerHTML

Reads or replaces HTML markup inside an element.

```javascript
const container = document.querySelector("#container");

container.innerHTML = `
    <h2>JavaScript Course</h2>
    <p>Beginner to Advanced</p>
`;
```

### innerText

Reads rendered text, taking CSS visibility and layout into account.

```javascript
console.log(document.body.innerText);
```

### Comparison

| Feature                                 | textContent | innerText    | innerHTML      |
| --------------------------------------- | ----------- | ------------ | -------------- |
| Plain text                              | Yes         | Yes          | Returns markup |
| Parses HTML when assigned               | No          | No           | Yes            |
| Reads hidden text                       | Yes         | Generally no | Yes            |
| Layout-aware                            | No          | Yes          | No             |
| Safe for inserting untrusted plain text | Yes         | Yes          | No             |

**Important:** Never insert untrusted user input directly using `innerHTML`. It can introduce cross-site scripting (XSS) vulnerabilities.

```javascript
// Unsafe for untrusted input
container.innerHTML = userInput;

// Safer for displaying plain text
container.textContent = userInput;
```

## 14.5 Changing CSS Styles

The `style` property allows JavaScript to modify inline CSS.

```html
<div id="box">Hello JavaScript</div>
```

```javascript
const box = document.querySelector("#box");

box.style.backgroundColor = "royalblue";
box.style.color = "white";
box.style.padding = "20px";
box.style.borderRadius = "10px";
box.style.fontSize = "24px";
```

CSS properties containing hyphens generally become camelCase in JavaScript.

| CSS              | JavaScript      |
| ---------------- | --------------- |
| background-color | backgroundColor |
| font-size        | fontSize        |
| border-radius    | borderRadius    |
| margin-top       | marginTop       |
| box-shadow       | boxShadow       |
| font-weight      | fontWeight      |

### Static example: CSS manipulation

DOM element preview

backgroundColor

borderRadius12px

fontSize22px

padding24px

box.style.backgroundColor = "#2563eb";\
box.style.borderRadius = "12px";\
box.style.fontSize = "22px";\
box.style.padding = "24px";

### Reading computed styles

```javascript
const box = document.querySelector("#box");

const styles = getComputedStyle(box);

console.log(styles.backgroundColor);
console.log(styles.width);
```

`getComputedStyle()` reads resolved CSS values, including styles applied through stylesheets.

## 14.6 Working with CSS Classes

Using CSS classes is generally better than applying many inline styles.

### classList methods

| Method       | Purpose                      |
| ------------ | ---------------------------- |
| `add()`      | Add a class                  |
| `remove()`   | Remove a class               |
| `toggle()`   | Add or remove a class        |
| `contains()` | Check whether a class exists |
| `replace()`  | Replace a class              |

```javascript
const box = document.querySelector("#box");

box.classList.add("active");

box.classList.remove("active");

box.classList.toggle("active");

console.log(box.classList.contains("active"));
```

### Practical example: Dark mode

```html
<button id="themeBtn">Change Theme</button>
```

```css
body {
    background: white;
    color: black;
}

body.dark {
    background: #121212;
    color: white;
}
```

```javascript
const button = document.querySelector("#themeBtn");

button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
```

**My Website**

Dark

# Welcome to JavaScript

Learn DOM manipulation and build Static example: applications.

body.classList: []

## 14.7 Working with HTML Attributes

Attributes provide additional information about HTML elements.

```html
<img id="photo" src="old.jpg" alt="Profile">

<a id="link" href="https://example.com">Visit</a>
```

### Attribute methods

```javascript
const image = document.querySelector("#photo");

console.log(image.getAttribute("src"));

image.setAttribute("src", "new.jpg");

image.setAttribute("alt", "New Profile");

console.log(image.hasAttribute("alt"));

image.removeAttribute("alt");
```

### HTML properties

```javascript
const input = document.querySelector("input");

input.value = "JavaScript";

input.disabled = true;
```

Attributes and DOM properties are related, but they are not always identical. For example, an input's `value` property represents its current value.

### Custom data attributes

```html
<button data-product-id="101" data-price="500">
    Add to Cart
</button>
```

```javascript
const button = document.querySelector("button");

console.log(button.dataset.productId);
console.log(button.dataset.price);
```

Output:

```plaintext
101
500
```

Dataset values are strings. Convert them when numeric operations are required.

## 14.8 Creating HTML Elements

The `document.createElement()` method creates a new DOM element.

```javascript
const heading = document.createElement("h2");

heading.textContent = "JavaScript Course";

heading.classList.add("course-title");

document.body.appendChild(heading);
```

### Creating a product card

```javascript
const card = document.createElement("div");
const title = document.createElement("h2");
const price = document.createElement("p");

card.classList.add("product-card");

title.textContent = "Laptop";
price.textContent = "₹50,000";

card.append(title, price);

document.body.append(card);
```

### Element insertion methods

| Method                 | Purpose                             |
| ---------------------- | ----------------------------------- |
| `append()`             | Insert at the end                   |
| `appendChild()`        | Append a node                       |
| `prepend()`            | Insert at the beginning             |
| `before()`             | Insert before an element            |
| `after()`              | Insert after an element             |
| `replaceWith()`        | Replace an element                  |
| `insertAdjacentHTML()` | Insert HTML at a specified position |

## 14.9 Removing HTML Elements

```javascript
const item = document.querySelector(".item");

item.remove();
```

Using the parent element:

```javascript
const list = document.querySelector("#list");

const firstItem = list.firstElementChild;

if (firstItem) {
    list.removeChild(firstItem);
}
```

### Static example: element creation and removal

**DOM list**

3 elements

li

HTML

li

CSS

li

JavaScript

append()

prepend()

Remove all elements

Resulting HTML

\<ul>\
 \<li>HTML\</li>\
 \<li>CSS\</li>\
 \<li>JavaScript\</li>\
\</ul>

## 14.10 DOM Traversal

DOM traversal means navigating between related DOM elements.

```html
<ul id="skills">
    <li>HTML</li>
    <li id="current">CSS</li>
    <li>JavaScript</li>
</ul>
```

```javascript
const current = document.querySelector("#current");

console.log(current.parentElement);
console.log(current.previousElementSibling.textContent);
console.log(current.nextElementSibling.textContent);
```

Output for sibling elements:

```plaintext
HTML
JavaScript
```

### Important traversal properties and methods

| Property or method       | Purpose                                |
| ------------------------ | -------------------------------------- |
| `parentElement`          | Parent element                         |
| `children`               | Child elements                         |
| `childNodes`             | All child nodes, including text        |
| `firstElementChild`      | First child element                    |
| `lastElementChild`       | Last child element                     |
| `nextElementSibling`     | Next sibling element                   |
| `previousElementSibling` | Previous sibling element               |
| `closest(selector)`      | Nearest matching ancestor or self      |
| `matches(selector)`      | Check whether element matches selector |

## 14.11 Dynamic Rendering

Dynamic rendering means generating or updating the user interface based on application data.

```html
<div id="products"></div>
```

```javascript
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1500 }
];

const container = document.querySelector("#products");

function renderProducts(products) {
    container.replaceChildren();

    products.forEach(product => {
        const card = document.createElement("div");
        const title = document.createElement("h2");
        const price = document.createElement("p");

        title.textContent = product.name;
        price.textContent = `₹${product.price}`;

        card.append(title, price);
        container.append(card);
    });
}

renderProducts(products);
```

### Dynamic rendering process

**Application data**

Array of product objects

**Render function**

Loop through the products

**Create DOM elements**

Create cards, headings and prices

**Update DOM**

Insert elements into the container

**Browser rendering**

Display updated user interface

### React vs Vanilla JavaScript

Vanilla JavaScript:

```javascript
const heading = document.createElement("h2");

heading.textContent = product.name;

container.append(heading);
```

React:

```javascript
function ProductCard({ product }) {
    return <h2>{product.name}</h2>;
}
```

React manages DOM updates through its rendering and reconciliation process. Understanding the DOM helps you understand why React is useful.
