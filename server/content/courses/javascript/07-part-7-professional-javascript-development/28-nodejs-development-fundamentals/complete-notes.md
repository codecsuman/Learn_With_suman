---
{
  "schemaVersion": 1,
  "id": "javascript-part-7-professional-javascript-nodejs-development-fundamentals-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 28: Node.js Development Fundamentals — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 7",
    "Chapter 28"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 28: Node.js Development Fundamentals",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# PART 7: Professional JavaScript Development

**Professional Level | Chapters 28–32**

This part focuses on the tools, techniques and development practices used in professional JavaScript applications. You will learn how to build secure, optimized, testable and maintainable applications.

| Chapter | Topics                              |
| ------- | ----------------------------------- |
| 28      | Node.js Fundamentals                |
| 29      | NPM and Modern Development Tools    |
| 30      | JavaScript Performance Optimization |
| 31      | JavaScript Security                 |
| 32      | JavaScript Testing                  |

# Chapter 28: Node.js Fundamentals

## 28.1 What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime environment that allows JavaScript to execute outside a web browser.

Before Node.js, JavaScript was primarily associated with browser-based development. Node.js enables developers to use JavaScript for backend development, command-line applications, automation and networking.

### Applications of Node.js

- REST API development
- Backend web applications
- Real-time chat applications
- Microservices
- File processing
- Authentication systems
- Streaming applications
- Command-line tools

### First Node.js program

Create a file named `index.js`.

```javascript
console.log("Hello Node.js");
```

Run the program:

```bash
node index.js
```

Output:

```plaintext
Hello Node.js
```

## 28.2 Node.js Architecture

Node.js uses an event-driven, non-blocking I/O architecture.

JavaScript Application

Node.js APIs and Bindings

**V8 Engine**

JavaScript execution

**libuv**

Event loop and asynchronous I/O

Operating System

Worker Thread Pool

Simplified Node.js runtime architecture

### Major components

| Component        | Responsibility                                                 |
| ---------------- | -------------------------------------------------------------- |
| V8 Engine        | Compiles and executes JavaScript                               |
| Event Loop       | Coordinates asynchronous execution                             |
| libuv            | Provides event loop and asynchronous I/O infrastructure        |
| Thread Pool      | Handles certain filesystem, cryptographic and other operations |
| Node.js APIs     | Provides filesystem, HTTP, networking and other functionality  |
| Operating System | Provides underlying system resources                           |

JavaScript normally executes on one main thread in a Node.js process, but Node.js itself is not entirely single-threaded. It can use background threads, operating system facilities and worker threads.

## 28.3 Node.js Runtime and V8 Engine

V8 is the JavaScript engine used by Node.js and Chromium-based browsers.

Its responsibilities include parsing JavaScript, generating executable code, optimizing frequently executed code, managing memory and garbage collection.

JavaScript source code

Parsing and syntax analysis

Abstract Syntax Tree (AST)

Bytecode generation

Execution and runtime profiling

Optimization of frequently executed code

Simplified V8 execution pipeline

V8 uses interpretation and just-in-time compilation techniques to balance startup speed and execution performance.

## 28.4 Browser JavaScript vs Node.js

| Feature                   | Browser              | Node.js                                 |
| ------------------------- | -------------------- | --------------------------------------- |
| Primary purpose           | Frontend development | Backend and general-purpose development |
| Global object             | `window`             | `global`                                |
| Standard global reference | `globalThis`         | `globalThis`                            |
| DOM                       | Available            | Not available by default                |
| Filesystem access         | Restricted           | Available through APIs                  |
| HTTP requests             | Fetch API            | Fetch API and HTTP modules              |
| Environment variables     | Restricted           | `process.env`                           |
| Modules                   | ES modules           | ES modules and CommonJS                 |
| Operating system access   | Restricted           | Available through APIs                  |

Browser example:

```javascript
document.querySelector("h1").textContent = "Hello";
```

Node.js example:

```javascript
import fs from "node:fs";

fs.writeFileSync("message.txt", "Hello Node.js");
```

The second example creates or overwrites a file on the filesystem.

## 28.5 Node.js Global Objects

Node.js provides several globally accessible objects and functions.

| Global           | Purpose                              |
| ---------------- | ------------------------------------ |
| `globalThis`     | Standard global object reference     |
| `global`         | Node.js global object                |
| `console`        | Logging                              |
| `process`        | Process information and control      |
| `Buffer`         | Binary data processing               |
| `setTimeout()`   | Schedule a callback                  |
| `setInterval()`  | Schedule repeated callbacks          |
| `setImmediate()` | Schedule callback in the check phase |
| `fetch()`        | Make HTTP requests in modern Node.js |

CommonJS also provides module-scoped variables such as `__dirname`, `__filename`, `require`, `module` and `exports`. These are not true globals.

## 28.6 Process Object

The `process` object provides information about and control over the currently running Node.js process.

```javascript
console.log(process.version);
console.log(process.platform);
console.log(process.arch);
console.log(process.cwd());
console.log(process.pid);
```

### Important process properties

| Property or method      | Purpose                   |
| ----------------------- | ------------------------- |
| `process.version`       | Node.js version           |
| `process.platform`      | Operating system          |
| `process.arch`          | CPU architecture          |
| `process.cwd()`         | Current working directory |
| `process.pid`           | Process ID                |
| `process.env`           | Environment variables     |
| `process.argv`          | Command-line arguments    |
| `process.memoryUsage()` | Memory usage information  |
| `process.exitCode`      | Set process exit status   |

### Command-line arguments

```javascript
const name = process.argv[2] || "Guest";

console.log(`Welcome ${name}`);
```

Run:

```bash
node index.js Suman
```

Output:

```plaintext
Welcome Suman
```

### Memory usage

```javascript
const memory = process.memoryUsage();

console.log(memory.heapUsed);
console.log(memory.heapTotal);
console.log(memory.rss);
```

The values are measured in bytes and depend on the running process.

## 28.7 Buffer

A Buffer represents a fixed-length sequence of bytes. It is useful when working with files, images, network packets and other binary data.

### Creating a Buffer

```javascript
const buffer = Buffer.from("Hello");

console.log(buffer);
```

Output:

```plaintext
<Buffer 48 65 6c 6c 6f>
```

These hexadecimal values represent the UTF-8 bytes of the string.

**H**

48

Byte 0

**e**

65

Byte 1

**l**

6c

Byte 2

**l**

6c

Byte 3

**o**

6f

Byte 4

### Converting Buffer to string

```javascript
const buffer = Buffer.from("JavaScript");

console.log(buffer.toString());
```

Output:

```plaintext
JavaScript
```

### Allocating memory

```javascript
const buffer = Buffer.alloc(5);

console.log(buffer);
```

Output:

```plaintext
<Buffer 00 00 00 00 00>
```

### Static example: Buffer converter

Enter a string

UTF-8 hexadecimal bytes

48

65

6c

6c

6f

Buffer length

**5 bytes**

### Common Buffer methods

| Method              | Purpose                          |
| ------------------- | -------------------------------- |
| `Buffer.from()`     | Create Buffer from existing data |
| `Buffer.alloc()`    | Allocate zero-filled memory      |
| `Buffer.concat()`   | Combine Buffers                  |
| `Buffer.isBuffer()` | Check whether value is a Buffer  |
| `buffer.toString()` | Decode binary data               |
| `buffer.length`     | Number of bytes                  |

## 28.8 EventEmitter

EventEmitter implements an event-driven communication pattern in Node.js.

Objects can emit named events, and other functions can listen for those events.

```javascript
import { EventEmitter } from "node:events";

const emitter = new EventEmitter();

emitter.on("welcome", name => {
    console.log(`Welcome ${name}`);
});

emitter.emit("welcome", "Suman");
```

Output:

```plaintext
Welcome Suman
```

### Internal working

emitter.emit("welcome")

EventEmitter finds listeners

Listener 1

Listener 2

EventEmitter normally invokes registered listeners synchronously in registration order.

### Listening only once

```javascript
emitter.once("login", () => {
    console.log("First login");
});

emitter.emit("login");
emitter.emit("login");
```

Output:

```plaintext
First login
```

### Removing listeners

```javascript
function notify() {
    console.log("Notification received");
}

emitter.on("notification", notify);

emitter.off("notification", notify);
```

### Practical example: Order management

```javascript
const orders = new EventEmitter();

orders.on("orderPlaced", order => {
    console.log(`Order ${order.id} received`);
});

orders.on("orderPlaced", order => {
    console.log(`Notification for ${order.customer}`);
});

orders.emit("orderPlaced", {
    id: 101,
    customer: "Suman"
});
```

Output:

```plaintext
Order 101 received
Notification for Suman
```

An emitted `"error"` event without an appropriate listener can throw an exception. EventEmitter is also an in-process mechanism, not a durable message queue.

## 28.9 Built-in Node.js Modules

| Module                | Purpose                       |
| --------------------- | ----------------------------- |
| `node:fs`             | Filesystem operations         |
| `node:path`           | File path manipulation        |
| `node:http`           | HTTP servers and clients      |
| `node:os`             | Operating system information  |
| `node:events`         | Event-driven programming      |
| `node:crypto`         | Cryptographic operations      |
| `node:stream`         | Streaming data                |
| `node:url`            | URL manipulation              |
| `node:util`           | Utility functions             |
| `node:worker_threads` | Parallel JavaScript execution |

### Filesystem example

```javascript
import { readFile, writeFile } from "node:fs/promises";

await writeFile("notes.txt", "Learning JavaScript");

const data = await readFile("notes.txt", "utf8");

console.log(data);
```

Output:

```plaintext
Learning JavaScript
```

### Path module

```javascript
import path from "node:path";

console.log(path.extname("index.js"));
console.log(path.basename("/project/index.js"));
```

Output:

```plaintext
.js
index.js
```

### Creating an HTTP server

```javascript
import http from "node:http";

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        success: true,
        message: "Hello from Node.js"
    }));
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

Visit `http://localhost:3000`.

Response:

```json
{
    "success": true,
    "message": "Hello from Node.js"
}
```

## 28.10 CommonJS Modules

CommonJS is a module system traditionally used in Node.js.

**math.cjs**

```javascript
function add(a, b) {
    return a + b;
}

module.exports = { add };
```

**index.cjs**

```javascript
const { add } = require("./math.cjs");

console.log(add(10, 20));
```

Output:

```plaintext
30
```

## 28.11 ES Modules

ES modules are the standardized JavaScript module system.

**math.js**

```javascript
export function add(a, b) {
    return a + b;
}
```

**index.js**

```javascript
import { add } from "./math.js";

console.log(add(10, 20));
```

**package.json**

```json
{
    "type": "module"
}
```

### CommonJS vs ES Modules

| CommonJS                     | ES Modules                              |
| ---------------------------- | --------------------------------------- |
| `require()`                  | `import`                                |
| `module.exports`             | `export`                                |
| Traditional Node.js system   | Standard JavaScript system              |
| `.cjs` extension             | `.mjs` extension                        |
| Commonly synchronous loading | Supports asynchronous module evaluation |
| No native top-level await    | Supports top-level await                |

For new MERN applications, ES modules are generally a suitable default.

## 28.12 NPM and NPX

NPM is a package manager used to install, update and manage JavaScript packages.

NPX is used to execute package-provided commands.

```bash
npm install express
```

Installs Express as a project dependency.

```bash
npx create-vite@latest my-app
```

Runs the Vite project creation command.

```bash
npm create vite@latest my-app
```

Another common way to initialize a Vite application.

## 28.13 Environment Variables

Environment variables allow applications to separate configuration from source code.

**.env**

```env
PORT=8000
NODE_ENV=development
MONGO_URI=your_database_connection
JWT_SECRET=your_private_secret
```

Using dotenv:

```bash
npm install dotenv
```

```javascript
import "dotenv/config";

const PORT = process.env.PORT || 8000;

console.log(PORT);
```

Modern Node.js versions also support loading environment files directly:

```bash
node --env-file=.env index.js
```

**.gitignore**

```gitignore
node_modules/
.env
.env.local
dist/
```

Never commit real database credentials, JWT secrets or private API keys to GitHub.
