---
{
  "schemaVersion": 1,
  "id": "javascript-part-3-modern-es6-javascript-modules-and-code-organization-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 13: JavaScript Modules and Code Organization — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 3",
    "Chapter 13"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 13: JavaScript Modules and Code Organization",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 13: JavaScript Modules and Code Organization

Modules are essential for building professional JavaScript applications. Instead of writing an entire application inside one file, developers divide functionality into smaller, reusable and independently maintainable files.

## 13.1 Introduction to Modules

A module is a JavaScript file that encapsulates functionality and can expose selected values to other modules.

### Without modules

```plaintext
app.js
├── Authentication logic
├── Database logic
├── Product logic
├── User logic
├── Validation logic
└── Configuration
```

As an application grows, this approach becomes difficult to maintain.

### With modules

**main.js**

Application entry point

auth.js

Authentication

products.js

Product logic

utils.js

Utilities

Modules provide separation of concerns, reusable functionality, easier testing, better dependency management and improved code organization.

## 13.2 Named Exports

Named exports allow a module to export multiple values using their names.

### Exporting functions and variables

**math.js**

```javascript
export const PI = 3.14159;

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}
```

**main.js**

```javascript
import { PI, add, subtract } from "./math.js";

console.log(PI);
console.log(add(10, 20));
console.log(subtract(20, 10));
```

Output:

```plaintext
3.14159
30
10
```

### Exporting at the end of a file

```javascript
const appName = "Learn JavaScript";

function greet() {
    return "Welcome";
}

function logout() {
    return "Logged out";
}

export { appName, greet, logout };
```

### Renaming exports

```javascript
function calculateTotal(price, quantity) {
    return price * quantity;
}

export { calculateTotal as total };
```

Importing:

```javascript
import { total } from "./calculator.js";

console.log(total(500, 3));
```

Output:

```plaintext
1500
```

### Renaming imports

```javascript
import { add as addition } from "./math.js";

console.log(addition(10, 20));
```

Named exports are useful for utility files containing multiple reusable functions.

## 13.3 Default Exports

A default export represents the primary exported value of a module.

A module can have only one default export.

### Example

**greet.js**

```javascript
export default function greet(name) {
    return `Hello ${name}`;
}
```

**main.js**

```javascript
import greet from "./greet.js";

console.log(greet("Suman"));
```

Output:

```plaintext
Hello Suman
```

### Importing with a different name

```javascript
import welcome from "./greet.js";

console.log(welcome("Suman"));
```

Default imports can use a different local name.

### Exporting an object

```javascript
const config = {
    appName: "Learn JavaScript",
    version: "1.0.0"
};

export default config;
```

### React component example

**Navbar.jsx**

```jsx
function Navbar() {
    return (
        <nav>
            <h2>My Application</h2>
        </nav>
    );
}

export default Navbar;
```

**App.jsx**

```jsx
import Navbar from "./components/Navbar.jsx";

function App() {
    return <Navbar />;
}

export default App;
```

### Named vs Default exports

| Feature           | Named export                     | Default export                    |
| ----------------- | -------------------------------- | --------------------------------- |
| Number per module | Multiple                         | One                               |
| Import braces     | Required for named import syntax | Not required                      |
| Import name       | Matches export or uses alias     | Any valid local name              |
| Common usage      | Utilities, constants, hooks      | Primary component or module value |
| Syntax            | `export { add }`                 | `export default add`              |

## 13.4 Combining Named and Default Exports

A module can contain both named and default exports.

**calculator.js**

```javascript
export const VERSION = "1.0";

export function add(a, b) {
    return a + b;
}

export default function multiply(a, b) {
    return a * b;
}
```

**main.js**

```javascript
import multiply, { VERSION, add }
    from "./calculator.js";

console.log(VERSION);
console.log(add(5, 5));
console.log(multiply(5, 5));
```

Output:

```plaintext
1.0
10
25
```

## 13.5 Namespace Imports and Side-Effect Imports

### Namespace imports

Namespace imports provide access to all exported bindings through a module namespace object.

```javascript
import * as math from "./math.js";

console.log(math.PI);
console.log(math.add(10, 20));
```

### Side-effect imports

A side-effect import executes a module without importing any of its exported values.

```javascript
import "./initialize.js";
```

Example in a Vite or similar frontend project:

```javascript
import "./styles.css";
```

CSS imports are supported by appropriate build tools and are not ordinary native JavaScript module imports in this form.

### Re-exporting modules

**utils/index.js**

```javascript
export { formatPrice } from "./currency.js";
export { validateEmail } from "./validation.js";
export { formatDate } from "./date.js";
```

**main.js**

```javascript
import {
    formatPrice,
    validateEmail,
    formatDate
} from "./utils/index.js";
```

A central re-export file is often called a **barrel file**.

Barrel files can simplify imports, but excessive use can introduce circular dependencies or make dependency relationships harder to understand.

## 13.6 Module Scope

Each ES module has its own scope.

Variables declared inside a module are not automatically accessible in other modules unless exported and imported.

**auth.js**

```javascript
const internalConfig = {
    sessionDuration: 3600
};

export function getSessionDuration() {
    return internalConfig.sessionDuration;
}
```

**main.js**

```javascript
import { getSessionDuration } from "./auth.js";

console.log(getSessionDuration());

console.log(internalConfig); // ReferenceError
```

Output before the error:

```plaintext
3600
```

### Module scope visualization

**auth.js**

internalConfig — Not exported

getSessionDuration() — Exported

**main.js**

Can import getSessionDuration(), but cannot directly access internalConfig.

### Important characteristics of ES modules

ES modules automatically use strict mode, have their own top-level scope, support live imported bindings, and allow static dependency analysis.

### Live bindings

**counter.js**

```javascript
export let count = 0;

export function increment() {
    count++;
}
```

**main.js**

```javascript
import { count, increment } from "./counter.js";

console.log(count);

increment();

console.log(count);
```

Output:

```plaintext
0
1
```

The imported `count` reflects changes made by the exporting module.

However, the importing module cannot directly reassign the imported binding.

```javascript
count = 100; // TypeError
```

Module scope provides encapsulation, but it is not a security boundary. Secrets must never be included in frontend modules.

## 13.7 Using ES Modules in the Browser

To use native ES modules in HTML, specify `type="module"`.

### Project structure

```plaintext
project/
├── index.html
├── main.js
└── math.js
```

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>JavaScript Modules</title>
</head>
<body>

    <h1>JavaScript ES Modules</h1>

    <script type="module" src="./main.js"></script>

</body>
</html>
```

**math.js**

```javascript
export function add(a, b) {
    return a + b;
}
```

**main.js**

```javascript
import { add } from "./math.js";

console.log(add(10, 20));
```

Output in the browser console:

```plaintext
30
```

### How the browser loads modules

**HTML document**

Browser parses index.html

**Module script**

Discover main.js

**Dependency loading**

Fetch math.js and other imports

**Module linking**

Connect imported and exported bindings

**Module evaluation**

Execute dependencies and application code

Native browser modules are normally deferred automatically. They also follow browser module-loading and CORS rules.

Use a local development server such as Vite or VS Code Live Server instead of relying on opening module-based HTML directly through `file://`.

## 13.8 CommonJS Modules

CommonJS is a module system traditionally used in Node.js applications.

It uses `require()` to import modules and `module.exports` to export values.

### Exporting a function

**math.cjs**

```javascript
function add(a, b) {
    return a + b;
}

module.exports = add;
```

**main.cjs**

```javascript
const add = require("./math.cjs");

console.log(add(10, 20));
```

Output:

```plaintext
30
```

### Exporting multiple values

**math.cjs**

```javascript
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

module.exports = {
    add,
    subtract
};
```

**main.cjs**

```javascript
const { add, subtract } = require("./math.cjs");

console.log(add(10, 20));
console.log(subtract(20, 10));
```

Output:

```plaintext
30
10
```

### Using exports shorthand

```javascript
exports.add = (a, b) => a + b;

exports.multiply = (a, b) => a * b;
```

### Common mistake

```javascript
exports = {
    add: (a, b) => a + b
};
```

This reassigns the local `exports` variable rather than replacing `module.exports`.

Correct approach:

```javascript
module.exports = {
    add: (a, b) => a + b
};
```

## 13.9 ES Modules in Node.js

Node.js supports both ES modules and CommonJS.

For an explicitly configured ES module project, add `"type": "module"` to `package.json`.

**package.json**

```json
{
    "name": "modern-javascript-app",
    "version": "1.0.0",
    "type": "module",
    "scripts": {
        "start": "node main.js"
    }
}
```

**main.js**

```javascript
import { add } from "./math.js";

console.log(add(10, 20));
```

Run:

```bash
npm start
```

Alternatively, use the `.mjs` extension for ES modules or `.cjs` for CommonJS.

### Express.js using ES modules

```javascript
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Server running"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

### Express.js using CommonJS

```javascript
const express = require("express");

const app = express();

app.use(express.json());

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

## 13.10 ES Modules vs CommonJS

| Feature                | ES Modules                                              | CommonJS                  |
| ---------------------- | ------------------------------------------------------- | ------------------------- |
| Import syntax          | import                                                  | require()                 |
| Export syntax          | export                                                  | module.exports            |
| Standard               | ECMAScript                                              | CommonJS                  |
| Loading model          | Static linking with support for asynchronous evaluation | Traditionally synchronous |
| Native browser support | Yes                                                     | No                        |
| Node.js support        | Yes                                                     | Yes                       |
| Top-level await        | Supported                                               | Not supported             |
| Tree shaking           | Generally easier                                        | More difficult            |
| Strict mode            | Automatic                                               | Not automatic             |
| File extensions        | .mjs or configured .js                                  | .cjs or configured .js    |

### Which should you learn?

For new React, Vite, Node.js and Express projects, prioritize ES modules. Learn CommonJS as well because many existing Node.js projects and packages still use it.

Modern Node.js supports several interoperability mechanisms between these systems, but exact behaviour depends on the Node.js version and module configuration.

## 13.11 Separation of Concerns

Separation of concerns is a software design principle that divides an application into sections with distinct responsibilities.

For example, in a MERN application, authentication logic should not be unnecessarily mixed with database configuration, UI components or product calculations.

**Frontend / Client**

React components and user interface

**Routes**

Define API endpoints

**Middleware**

Authentication and validation

**Controllers**

Handle requests and responses

**Services**

Business logic

**Models / Data access**

Database schemas and queries

Example request-processing architecture for a MERN application.

### Example: Product route

**routes/product.routes.js**

```javascript
import express from "express";
import { getProducts } from "../controllers/product.controller.js";

const router = express.Router();

router.get("/", getProducts);

export default router;
```

### Product controller

**controllers/product.controller.js**

```javascript
import { fetchProducts } from "../services/product.service.js";

export async function getProducts(req, res) {
    try {
        const products = await fetchProducts();

        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch products"
        });
    }
}
```

### Product service

**services/product.service.js**

```javascript
import Product from "../models/product.model.js";

export async function fetchProducts() {
    return Product.find();
}
```

### Product model

**models/product.model.js**

```javascript
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    }
});

const Product = mongoose.model(
    "Product",
    productSchema
);

export default Product;
```

### Main application

**app.js**

```javascript
import express from "express";
import productRoutes from "./routes/product.routes.js";

const app = express();

app.use(express.json());

app.use("/api/products", productRoutes);

export default app;
```

This example demonstrates module organization. A running application additionally requires installed dependencies, database connection configuration and server startup code.

## 13.12 Reusable Utility Modules

Utility modules contain general-purpose functions that can be reused throughout an application.

### Currency utility

**utils/currency.js**

```javascript
export function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(price);
}
```

### Validation utility

**utils/validation.js**

```javascript
export function validateEmail(email) {
    return typeof email === "string" &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(password) {
    return typeof password === "string" &&
        password.length >= 8;
}
```

These are basic validation examples, not complete authentication or email verification systems.

### String utility

**utils/string.js**

```javascript
export function capitalize(text) {
    if (!text) return "";

    return text[0].toUpperCase() + text.slice(1);
}

export function truncate(text, length = 30) {
    return text.length > length
        ? text.slice(0, length) + "..."
        : text;
}
```

### Date utility

**utils/date.js**

```javascript
export function formatDate(date) {
    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(new Date(date));
}
```

### Using reusable utilities

```javascript
import { formatPrice } from "./utils/currency.js";
import { validateEmail } from "./utils/validation.js";
import { capitalize } from "./utils/string.js";

console.log(formatPrice(50000));
console.log(validateEmail("user@example.com"));
console.log(capitalize("javascript"));
```

Output:

```plaintext
₹50,000.00
true
Javascript
```

## 13.13 Professional Folder Organization

A professional application should have a predictable folder structure.

### Frontend project structure

```plaintext
frontend/
  src/
    assets/
    components/
    pages/
    hooks/
    context/
    store/
    services/
    utils/
    constants/
    styles/
    App.jsx
    main.jsx
  public/
  package.json
  vite.config.js
```

| Folder     | Responsibility                     |
| ---------- | ---------------------------------- |
| assets     | Images, fonts and static resources |
| components | Reusable UI components             |
| pages      | Application screens                |
| hooks      | Custom React hooks                 |
| context    | React Context providers            |
| store      | Redux or other state management    |
| services   | API communication                  |
| utils      | Reusable helper functions          |
| constants  | Shared constant values             |
| styles     | Application stylesheets            |

### Backend project structure

```plaintext
backend/
  src/
    config/
    controllers/
    models/
    routes/
    middleware/
    services/
    utils/
    validators/
    constants/
    app.js
    server.js
  tests/
  .env
  .env.example
  .gitignore
  package.json
```

| Folder      | Responsibility                                |
| ----------- | --------------------------------------------- |
| config      | Database and application configuration        |
| controllers | Request-response handling                     |
| models      | Database schemas                              |
| routes      | API endpoint definitions                      |
| middleware  | Authentication, validation and error handling |
| services    | Business logic                                |
| utils       | Reusable functions                            |
| validators  | Input validation rules                        |
| tests       | Automated tests                               |

### Folder organization best practices

Use meaningful file names, keep modules focused on related responsibilities, separate UI from business logic, avoid unnecessary dependencies and never commit secret `.env` files.

The folder structures above are recommended examples rather than mandatory standards. Larger applications may benefit from feature-based organization instead.

## 13.14 Circular Dependencies

A circular dependency occurs when two or more modules depend on each other directly or indirectly.

### Direct circular dependency

### Problematic example

**a.js**

```javascript
import { b } from "./b.js";

export const a = b + 1;
```

**b.js**

```javascript
import { a } from "./a.js";

export const b = a + 1;
```

Depending on evaluation order, this example attempts to access an imported binding before initialization, producing a ReferenceError.

Not all circular dependencies fail, but they make initialization order and maintenance more complicated.

### Solution: Extract shared functionality

**shared.js**

```javascript
export const base = 10;
```

**a.js**

```javascript
import { base } from "./shared.js";

export const a = base + 1;
```

**b.js**

```javascript
import { base } from "./shared.js";

export const b = base + 2;
```

Both modules depend on a shared module instead of depending on each other.

Other solutions include dependency injection, restructuring responsibilities, reducing unnecessary barrel imports and maintaining a clear direction of dependencies.
