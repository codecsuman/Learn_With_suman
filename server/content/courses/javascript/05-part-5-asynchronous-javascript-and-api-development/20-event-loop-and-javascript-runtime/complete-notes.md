---
{
  "schemaVersion": 1,
  "id": "javascript-part-5-async-and-apis-event-loop-and-javascript-runtime-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 20: Event Loop and JavaScript Runtime — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 5",
    "Chapter 20"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 20: Event Loop and JavaScript Runtime",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 20: JavaScript Runtime and Event Loop

Understanding the JavaScript runtime is essential for advanced JavaScript development and technical interviews.

## 20.1 JavaScript Runtime Environment

A JavaScript runtime is an environment that provides the engine and additional functionality required to execute JavaScript programs.

### Browser runtime architecture

Simplified conceptual model of a browser JavaScript runtime.

### Main components

| Component         | Responsibility                               |
| ----------------- | -------------------------------------------- |
| JavaScript engine | Executes JavaScript code                     |
| Memory heap       | Stores dynamically allocated data            |
| Call stack        | Tracks executing functions                   |
| Web APIs          | Provides browser functionality               |
| Task queues       | Holds scheduled tasks                        |
| Microtask queue   | Holds Promise reactions and other microtasks |
| Event loop        | Coordinates execution and scheduling         |

Node.js has a different runtime architecture, using V8, native APIs and libuv.

## 20.2 Call Stack

The call stack is a data structure that tracks active function execution.

It follows the **LIFO — Last In, First Out** principle.

```javascript
function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.log("Hello");
}

first();
```

### Static example: call stack visualization

Step 1 of 10Call stack

Global

Global code begins executing.


### Stack overflow

```javascript
function repeat() {
    repeat();
}

repeat();
```

Typical error:

```plaintext
RangeError: Maximum call stack size exceeded
```

The recursive function never reaches a stopping condition, causing the call stack to exceed its limit.

## 20.3 Web APIs

Web APIs provide functionality outside the core ECMAScript language.

Examples:

```javascript
setTimeout(callback, 1000);

fetch("/api/users");

document.addEventListener("click", callback);

navigator.geolocation.getCurrentPosition(callback);
```

The browser runtime handles timers, network operations and other browser functionality. JavaScript callbacks execute when the relevant work is scheduled and the execution environment is ready.

## 20.4 Task Queue (Macrotask Queue)

A task queue contains tasks that are eligible to execute.

Common task sources include:

- `setTimeout()`
- `setInterval()`
- User interaction events.
- Certain I/O and messaging events.

The term macrotask is commonly used in tutorials. Browser specifications generally use the term **task**, and browsers can maintain multiple task queues.

### Example

```javascript
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");
```

Output:

```plaintext
A
C
B
```

Even with a zero-millisecond delay, the timer callback cannot interrupt the currently executing synchronous code.

## 20.5 Microtask Queue

Microtasks are processed at microtask checkpoints, generally after the current task finishes and before another task begins.

Common microtask sources:

```javascript
Promise.resolve().then(callback);

queueMicrotask(callback);
```

Promise `catch()` and `finally()` reactions and async/await continuations also use microtask scheduling.

### Example

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
```

Output:

```plaintext
Start
End
Promise
Timer
```

## 20.6 Event Loop

The event loop coordinates the execution of JavaScript tasks and microtasks.

A simplified browser execution cycle is:

**Execute a task**

Run synchronous JavaScript

**Call stack becomes empty**

Current execution finishes

**Drain microtask queue**

Execute pending Promise reactions

**Rendering opportunity**

Browser may update the UI

**Select another task**

Timer, event or another eligible task

Repeat execution cycle

### Important execution priority

For common browser JavaScript examples:

1. Current synchronous code.
2. Pending microtasks.
3. Next eligible task.

## 20.7 Static example: Event Loop Simulator

Consider this program:

```javascript
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");
```

## Event loop simulator

1/9

**Call stack**\


Global script

**Microtasks**

Empty

**Tasks**

Empty

Console output

The global script starts.


Final output:

```plaintext
A
D
C
B
```

## 20.8 Advanced Execution Order Examples

### Example 1: Multiple Promises

```javascript
console.log(1);

Promise.resolve().then(() => console.log(2));

Promise.resolve().then(() => console.log(3));

console.log(4);
```

Output:

```plaintext
1
4
2
3
```

### Example 2: Nested microtasks

```javascript
console.log("A");

Promise.resolve().then(() => {
    console.log("B");

    Promise.resolve().then(() => {
        console.log("C");
    });
});

Promise.resolve().then(() => {
    console.log("D");
});

console.log("E");
```

Output:

```plaintext
A
E
B
D
C
```

The nested microtask is added behind the already queued microtask that prints `D`.

### Example 3: Async/await execution

```javascript
async function test() {
    console.log("Inside 1");

    await Promise.resolve();

    console.log("Inside 2");
}

console.log("Start");

test();

console.log("End");
```

Output:

```plaintext
Start
Inside 1
End
Inside 2
```

### Example 4: Timers and Promises

```javascript
console.log(1);

setTimeout(() => console.log(2), 0);

Promise.resolve().then(() => {
    console.log(3);
});

queueMicrotask(() => {
    console.log(4);
});

console.log(5);
```

Output:

```plaintext
1
5
3
4
2
```

### Example 5: Promise executor

```javascript
console.log("A");

new Promise(resolve => {
    console.log("B");
    resolve();
}).then(() => {
    console.log("C");
});

console.log("D");
```

Output:

```plaintext
A
B
D
C
```

The Promise executor runs synchronously, but its `then()` handler runs as a microtask.

## 20.9 JavaScript Timers

### setTimeout()

Executes a callback once after the specified minimum delay.

```javascript
const timerId = setTimeout(() => {
    console.log("Executed");
}, 2000);
```

Cancel the timer:

```javascript
clearTimeout(timerId);
```

### setInterval()

Schedules repeated callback execution.

```javascript
let count = 0;

const intervalId = setInterval(() => {
    count++;

    console.log(count);

    if (count === 5) {
        clearInterval(intervalId);
    }
}, 1000);
```

Output over time:

```plaintext
1
2
3
4
5
```

### Reusable delay function

```javascript
function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function run() {
    console.log("Start");

    await delay(2000);

    console.log("Finished");
}

run();
```

Useful for retry delays, demonstrations and controlled scheduling.

## 20.10 Microtask Starvation

Microtasks can schedule additional microtasks.

```javascript
function repeat() {
    queueMicrotask(repeat);
}

// Do not execute this indefinitely.
// repeat();
```

An endless microtask chain can prevent normal tasks and rendering from progressing.

### Browser vs Node.js event loop

| Browser                        | Node.js                             |
| ------------------------------ | ----------------------------------- |
| Browser Web APIs               | Native APIs and libuv               |
| DOM and UI rendering           | Server-side I/O                     |
| Browser task scheduling        | Event loop phases                   |
| Promise microtasks             | Promise microtasks                  |
| No native `process.nextTick()` | Supports `process.nextTick()`       |
| Browser timers                 | Node.js timers and `setImmediate()` |

Node.js scheduling has additional rules. Browser execution-order examples should not be treated as a complete description of Node.js scheduling.
