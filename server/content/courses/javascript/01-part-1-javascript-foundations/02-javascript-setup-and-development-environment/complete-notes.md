---
{
  "schemaVersion": 1,
  "id": "javascript-part-1-foundations-javascript-setup-and-development-environment-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 2: JavaScript Setup and Development Environment — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 1",
    "Chapter 2"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 2: JavaScript Setup and Development Environment",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# Chapter 2: JavaScript Setup and Development Environment

## 2.1 Installing Node.js

Node.js is required for backend JavaScript development and modern frontend development tools.

Download the LTS version from [nodejs.org](https://nodejs.org/).

After installation, open your terminal and verify:

```bash
node --version
```

```bash
npm --version
```

These commands display the installed versions of Node.js and npm.

### Node.js REPL

REPL stands for Read, Evaluate, Print and Loop.

Start it using:

```bash
node
```

Then execute JavaScript directly:

```javascript
> 10 + 20
30

> Math.sqrt(64)
8

> "JavaScript".length
10
```

Exit using:

```plaintext
.exit
```

## 2.2 Installing VS Code

Visual Studio Code is a widely used source code editor for JavaScript development.

Download: [code.visualstudio.com](https://code.visualstudio.com/)

### Recommended extensions

| Extension           | Purpose                          |
| ------------------- | -------------------------------- |
| Prettier            | Automatic code formatting        |
| ESLint              | Code quality and error detection |
| Live Server         | Local HTML development server    |
| Error Lens          | Inline error highlighting        |
| Path Intellisense   | File path suggestions            |
| ES7+ React snippets | React development snippets       |
| GitLens             | Git history and information      |

### Basic project structure

```plaintext
javascript-learning/
  index.html
  style.css
  script.js
  practice/
    variables.js
    operators.js
    loops.js
```

## 2.3 Browser Developer Tools

Browser Developer Tools allow developers to inspect, test and debug web applications.

In Chrome on Windows, press `F12` or `Ctrl + Shift + I`.

| DevTools panel | Purpose                            |
| -------------- | ---------------------------------- |
| Elements       | Inspect HTML and CSS               |
| Console        | Execute JavaScript and view errors |
| Sources        | Debug JavaScript files             |
| Network        | Monitor HTTP requests              |
| Application    | Inspect storage and cookies        |
| Performance    | Analyse execution performance      |
| Memory         | Investigate memory usage           |
| Lighthouse     | Audit website quality              |

For JavaScript development, the Console, Sources and Network panels are particularly important.

## 2.4 JavaScript Console

The console is used to display information, inspect values and debug programs.

### Important console methods

```javascript
console.log("Normal message");

console.info("Information");

console.warn("Warning message");

console.error("Error message");
```

### Displaying tabular data

```javascript
const users = [
    { name: "Suman", age: 22 },
    { name: "Rahul", age: 24 }
];

console.table(users);
```

Output:

| Index | name  | age |
| ----- | ----- | --- |
| 0     | Suman | 22  |
| 1     | Rahul | 24  |

### Measuring execution time

```javascript
console.time("Calculation");

let total = 0;

for (let i = 0; i < 10000; i++) {
    total += i;
}

console.timeEnd("Calculation");
```

Displays the approximate execution time of the operation.

### Other console methods

| Method               | Purpose                       |
| -------------------- | ----------------------------- |
| `console.clear()`    | Clear console                 |
| `console.count()`    | Count method calls            |
| `console.group()`    | Group related messages        |
| `console.groupEnd()` | End a group                   |
| `console.assert()`   | Log when a condition is false |
| `console.trace()`    | Display stack trace           |
| `console.dir()`      | Inspect object properties     |

## 2.5 Running JavaScript in the Browser

Create an HTML file:

```html
<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Practice</title>
    <script src="script.js" defer></script>
</head>
<body>
    <h1>JavaScript Learning</h1>
</body>
</html>
```

Create `script.js`:

```javascript
const name = "Suman";

console.log(`Welcome ${name}`);
```

Open the HTML file in your browser and inspect the Console panel.

Output:

```plaintext
Welcome Suman
```

## 2.6 Running JavaScript Using Node.js

Create a file named `app.js`.

```javascript
const firstName = "Suman";
const skill = "JavaScript";

console.log(`${firstName} is learning ${skill}`);
```

Run it from the terminal:

```bash
node app.js
```

Output:

```plaintext
Suman is learning JavaScript
```

Node.js is especially useful for practising core JavaScript without creating HTML files.

## 2.7 External JavaScript Files

Separating JavaScript into external files improves readability, reusability and maintenance.

```html
<script src="./js/main.js" defer></script>
```

Multiple scripts can also be loaded:

```html
<script src="utils.js" defer></script>
<script src="main.js" defer></script>
```

Modern applications usually organize code using ES modules.

```html
<script type="module" src="main.js"></script>
```

Modules will be explained in detail in Chapter 13.

## 2.8 Strict Mode

Strict mode enables stricter JavaScript execution rules and prevents certain unsafe programming practices.

Enable strict mode using:

```javascript
"use strict";
```

### Without strict mode

```javascript
username = "Suman";

console.log(username);
```

In a traditional non-strict script, this may accidentally create a global property.

### With strict mode

```javascript
"use strict";

username = "Suman";
```

Output:

```plaintext
ReferenceError: username is not defined
```

### Benefits of strict mode

- Prevents accidental global variables.
- Converts certain silent failures into errors.
- Disallows duplicate parameter names.
- Prevents certain problematic language features.
- Makes some programming mistakes easier to identify.

ES modules and JavaScript class bodies automatically operate in strict mode.

## 2.9 Debugging Fundamentals

Debugging is the process of identifying, analysing and correcting errors in a program.

### Types of errors

| Error          | Meaning                                         |
| -------------- | ----------------------------------------------- |
| SyntaxError    | Invalid JavaScript syntax                       |
| ReferenceError | Accessing an unavailable identifier             |
| TypeError      | Performing an invalid operation on a value      |
| RangeError     | A value is outside its permitted range          |
| Logical error  | Program executes but produces incorrect results |

### Syntax error

```javascript
const name = ;
```

### Reference error

```javascript
console.log(username);
```

Assuming `username` has not been declared.

### Type error

```javascript
const user = null;

console.log(user.name);
```

### Logical error

```javascript
const price = 1000;
const quantity = 3;

const total = price + quantity;

console.log(total);
```

Incorrect output:

```plaintext
1003
```

Correct operation:

```javascript
const total = price * quantity;
```

Correct output:

```plaintext
3000
```

### Using the debugger statement

```javascript
const price = 500;
const quantity = 4;

debugger;

const total = price * quantity;

console.log(total);
```

When a debugger is attached, execution can pause at the `debugger` statement, allowing you to inspect variables and step through the program.

## 2.10 Introduction to npm

npm is a package manager used to install, manage and distribute JavaScript packages.

### Important npm commands

| Command                 | Purpose                                |
| ----------------------- | -------------------------------------- |
| `npm init -y`           | Initialize a project                   |
| `npm install`           | Install project dependencies           |
| `npm install axios`     | Install Axios                          |
| `npm install -D eslint` | Install development dependency         |
| `npm uninstall axios`   | Remove Axios                           |
| `npm update`            | Update dependencies                    |
| `npm run dev`           | Execute the dev script                 |
| `npm run build`         | Execute the build script               |
| `npm list`              | Display installed packages             |
| `npm audit`             | Check known dependency vulnerabilities |

### Creating a JavaScript project

```bash
mkdir javascript-project
cd javascript-project
npm init -y
```

This creates a `package.json` file.

Example:

```json
{
  "name": "javascript-project",
  "version": "1.0.0",
  "scripts": {
    "start": "node app.js"
  }
}
```

Run the project:

```bash
npm start
```

npm is essential for React, Express and professional JavaScript development.
