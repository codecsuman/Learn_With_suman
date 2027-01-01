---
{
  "schemaVersion": 1,
  "id": "javascript-part-1-foundations-introduction-to-javascript-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 1: Introduction to JavaScript — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 1",
    "Chapter 1"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 1: Introduction to JavaScript",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# PART 1: JavaScript Foundations

**Beginner Level | Chapter 1–5 | Development Focused**

In this part, you will learn the fundamental concepts of JavaScript, including its execution environment, variables, data types, operators, conditional statements and loops. These concepts form the foundation for React.js, Node.js, Express.js and full-stack development.

# Chapter 1: Introduction to JavaScript

## 1.1 What is JavaScript?

JavaScript is a high-level, dynamically typed, multi-paradigm programming language used to create interactive, dynamic and functional software applications.

JavaScript was originally developed by Brendan Eich in 1995 to make web pages interactive. Today, JavaScript is used for both frontend and backend development.

### Characteristics of JavaScript

- **High-level:** Provides abstractions over low-level hardware and memory operations.
- **Dynamically typed:** Variable types are determined at runtime.
- **Single-threaded execution:** Each JavaScript execution agent executes one task at a time.
- **Object-based:** Supports objects and prototype-based inheritance.
- **Event-driven:** Responds to user actions and system events.
- **Multi-paradigm:** Supports procedural, object-oriented and functional programming.
- **Cross-platform:** Runs on Windows, Linux, macOS and other platforms.
- **Automatic memory management:** Uses garbage collection to reclaim unused memory.
- **Asynchronous capabilities:** Supports non-blocking operations through runtime APIs, promises and async/await.

### First JavaScript program

```javascript
console.log("Hello, World!");
```

Output:

```plaintext
Hello, World!
```

`console.log()` displays information in the browser console or Node.js terminal.

## 1.2 JavaScript in Web Development

JavaScript is one of the three fundamental technologies of frontend development.

| Technology | Responsibility              |
| ---------- | --------------------------- |
| HTML       | Structure and content       |
| CSS        | Styling and layout          |
| JavaScript | Behaviour and functionality |

**HTML**

Structure

**CSS**

Appearance

**JavaScript**

Functionality

Interactive web application



### Applications of JavaScript

| Development area       | Technologies                |
| ---------------------- | --------------------------- |
| Frontend development   | React, Angular, Vue         |
| Backend development    | Node.js, Express.js, NestJS |
| Full-stack development | MERN, MEAN, Next.js         |
| Mobile development     | React Native, Ionic         |
| Desktop applications   | Electron                    |
| Game development       | Phaser.js                   |
| Real-time applications | WebSocket, Socket.IO        |
| Data visualization     | D3.js, Chart.js             |
| Automated testing      | Jest, Vitest, Playwright    |
| 3D web development     | Three.js                    |

### Practical example

```javascript
const productPrice = 1500;
const quantity = 3;

const totalPrice = productPrice * quantity;

console.log(totalPrice);
```

Output:

```plaintext
4500
```

This type of calculation is used in shopping carts, billing systems and e-commerce applications.

## 1.3 JavaScript Execution Environments

An execution environment is the environment that provides the engine and supporting APIs required to execute JavaScript programs.

### Common execution environments

| Environment        | Purpose                           |
| ------------------ | --------------------------------- |
| Web browser        | Frontend applications             |
| Node.js            | Backend and server applications   |
| Deno               | JavaScript and TypeScript runtime |
| Bun                | Runtime and development tooling   |
| Electron           | Desktop applications              |
| Cloudflare Workers | Edge computing                    |

JavaScript itself defines the language, while the execution environment provides additional capabilities.

For example:

```javascript
document.getElementById("title");
```

This uses a browser-provided DOM API.

```javascript
process.cwd();
```

This uses a Node.js API.

These APIs are not part of the core JavaScript language.

## 1.4 Browser JavaScript vs Node.js

Browser JavaScript executes inside a web browser, while Node.js allows JavaScript to execute outside the browser.

**Browser**

JavaScript Engine

DOM, Window, Storage

Frontend application

**Node.js**

V8 Engine

File System, HTTP, Process

Backend application

### Differences

| Feature              | Browser JavaScript           | Node.js                  |
| -------------------- | ---------------------------- | ------------------------ |
| Execution            | Inside browser               | Outside browser          |
| Primary purpose      | Frontend                     | Backend and tooling      |
| DOM access           | Yes                          | No, by default           |
| File system          | Restricted                   | Available                |
| `window` object      | Available in browser windows | Not available by default |
| `process` object     | Not available by default     | Available                |
| HTTP server creation | No general server API        | Yes                      |
| Global object        | `globalThis`, `window`       | `globalThis`, `global`   |
| Storage              | Browser storage              | Files and databases      |

### Browser example

```javascript
document.body.style.backgroundColor = "lightblue";
```

Changes the webpage background colour.

### Node.js example

```javascript
const fs = require("node:fs");

fs.writeFileSync("message.txt", "Hello Node.js");
```

Creates a text file on the computer.

## 1.5 JavaScript Engine and V8

A JavaScript engine is software responsible for parsing and executing JavaScript code.

### Popular JavaScript engines

| Engine         | Used in               |
| -------------- | --------------------- |
| V8             | Chrome, Edge, Node.js |
| SpiderMonkey   | Firefox               |
| JavaScriptCore | Safari, Bun           |

### What is V8?

V8 is an open-source JavaScript and WebAssembly engine developed by Google.

It uses interpretation and just-in-time compilation techniques to execute JavaScript efficiently.

### Simplified internal working of V8

**JavaScript source code**

const result = 10 + 20;

**Parser**

Analyses syntax

**Abstract Syntax Tree**

Structured representation

**Ignition**

Bytecode generation and interpretation

**Execution and profiling**

**Optimizing compilers**

Frequently executed code may be compiled into optimized machine code

This is a simplified representation. Modern V8 also uses compilation tiers such as Sparkplug, Maglev and TurboFan.

### Important engine components

**Parser:** Checks JavaScript syntax and constructs an internal representation.

**Interpreter:** Executes bytecode instructions.

**Compiler:** Converts suitable code into machine code.

**Memory heap:** Stores dynamically allocated data.

**Call stack:** Tracks active function execution.

**Garbage collector:** Reclaims memory occupied by unreachable objects.

## 1.6 ECMAScript Versions

ECMAScript is the standardized specification that defines the JavaScript language.

JavaScript is an implementation of the ECMAScript standard.

| Version      | Important features                            |
| ------------ | --------------------------------------------- |
| ES1 (1997)   | First standardized version                    |
| ES3 (1999)   | Regular expressions, exception handling       |
| ES5 (2009)   | Strict mode, JSON, array methods              |
| ES6 / ES2015 | let, const, classes, promises, modules        |
| ES2016       | Exponentiation, includes()                    |
| ES2017       | Async/await                                   |
| ES2018       | Object spread, asynchronous iteration         |
| ES2019       | flat(), flatMap(), Object.fromEntries()       |
| ES2020       | Optional chaining, BigInt, nullish coalescing |
| ES2021       | Logical assignment, Promise.any()             |
| ES2022       | Class fields, top-level await                 |
| ES2023       | Non-mutating array methods                    |
| ES2024       | Object.groupBy(), Map.groupBy()               |
| ES2025       | Iterator helpers, Set methods, Promise.try()  |

### ES5 example

```javascript
var name = "Suman";

function greet(name) {
    return "Hello " + name;
}

console.log(greet(name));
```

### Modern JavaScript example

```javascript
const name = "Suman";

const greet = (name) => `Hello ${name}`;

console.log(greet(name));
```

Both produce:

```plaintext
Hello Suman
```

Modern JavaScript generally provides more expressive and maintainable syntax.

## 1.7 How JavaScript Executes

JavaScript creates execution contexts to manage variables, functions and code execution.

An execution context can be understood through two conceptual stages:

**Creation stage:** Bindings are established, and function declarations are initialized.

**Execution stage:** Statements are executed and values are assigned.

### Example

```javascript
var number = 10;

function square(num) {
    return num * num;
}

var result = square(number);

console.log(result);
```

Output:

```plaintext
100
```

### Step-by-step execution

| Step | Operation                                  |
| ---- | ------------------------------------------ |
| 1    | Global execution context is established    |
| 2    | Bindings for number and result are created |
| 3    | The square function is initialized         |
| 4    | number receives 10                         |
| 5    | square(10) is called                       |
| 6    | Function execution context is created      |
| 7    | num × num produces 100                     |
| 8    | Function returns 100                       |
| 9    | result receives 100                        |
| 10   | console.log displays 100                   |

### Call stack snapshot

| Step | State | Stack |
| --- | --- | --- |
| 1 | Global execution begins | Global execution context |

The call stack follows the LIFO principle: Last In, First Out.

Execution contexts, hoisting, closures and the scope chain will be covered more deeply in Chapter 7.

## 1.8 JavaScript Integration with HTML and CSS

There are three common ways to integrate JavaScript into an HTML document.

### A. Inline JavaScript

JavaScript is written directly inside an HTML event attribute.

```html
<button onclick="alert('Hello!')">
    Click Me
</button>
```

Inline JavaScript is generally discouraged in professional applications because it mixes structure and behaviour.

### B. Internal JavaScript

JavaScript is written inside the script element.

```html
<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Example</title>
</head>
<body>

    <h1>Welcome</h1>

    <script>
        console.log("Internal JavaScript");
    </script>

</body>
</html>
```

### C. External JavaScript

JavaScript is written in a separate `.js` file.

**index.html**

```html
<!DOCTYPE html>
<html>
<head>
    <title>External JavaScript</title>
    <script src="script.js" defer></script>
</head>
<body>
    <h1 id="heading">Welcome</h1>
</body>
</html>
```

**script.js**

```javascript
document.getElementById("heading").textContent =
    "Welcome to JavaScript";
```

External JavaScript is the recommended approach for maintainability and code organization.

### Script loading: Normal vs async vs defer

HTML parsing

Script download

Script execution

| Attribute       | Behaviour                                             |
| --------------- | ----------------------------------------------------- |
| Normal script   | Blocks HTML parsing while downloading and executing   |
| `async`         | Downloads in parallel and executes when ready         |
| `defer`         | Downloads in parallel and executes after HTML parsing |
| `type="module"` | Deferred by default unless async is specified         |

For ordinary external scripts that depend on the DOM, `defer` is generally a good choice.
