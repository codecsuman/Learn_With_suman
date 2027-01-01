---
{
  "schemaVersion": 1,
  "id": "javascript-part-6-advanced-javascript-error-handling-and-debugging-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 27: Error Handling and Debugging — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 6",
    "Chapter 27"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 27: Error Handling and Debugging",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 27: Error Handling and Debugging

## 27.1 What is Error Handling?

Error handling is the process of detecting, managing and responding to errors without unnecessarily crashing an application.

Professional applications should handle invalid input, network failures, database failures, authentication errors, missing resources and unexpected exceptions.

## 27.2 Types of JavaScript Errors

| Error          | Meaning                                      |
| -------------- | -------------------------------------------- |
| SyntaxError    | Invalid JavaScript syntax                    |
| ReferenceError | Invalid or unavailable variable reference    |
| TypeError      | Operation performed on an incompatible value |
| RangeError     | Value outside an allowed range               |
| URIError       | Invalid URI encoding or decoding             |
| AggregateError | Collection of multiple errors                |
| Error          | General-purpose error                        |

## 27.3 SyntaxError

Occurs when JavaScript cannot parse the provided syntax.

```javascript
let name = ;
```

Typical output:

```plaintext
SyntaxError: Unexpected token ';'
```

Another example:

```javascript
JSON.parse("{invalid json}");
```

This throws a `SyntaxError` during execution.

A syntax error in the main script generally prevents that script from executing. Runtime parsing errors, such as invalid JSON, can be caught using `try/catch`.

## 27.4 ReferenceError

Occurs when JavaScript attempts to access an unavailable variable.

```javascript
console.log(username);
```

Typical output:

```plaintext
ReferenceError: username is not defined
```

### Temporal Dead Zone example

```javascript
console.log(age);

let age = 22;
```

Typical output:

```plaintext
ReferenceError: Cannot access 'age' before initialization
```

## 27.5 TypeError

Occurs when an operation is incompatible with the value's type or state.

```javascript
const user = null;

console.log(user.name);
```

Typical output:

```plaintext
TypeError: Cannot read properties of null
```

Another example:

```javascript
const number = 100;

number.toUpperCase();
```

Typical output:

```plaintext
TypeError: number.toUpperCase is not a function
```

### Preventing some TypeErrors

```javascript
const user = null;

console.log(user?.name ?? "Guest");
```

Output:

```plaintext
Guest
```

Optional chaining is appropriate when missing data is expected. It should not be used to hide unexpected application bugs.

## 27.6 Error Object

JavaScript provides the built-in `Error` constructor.

```javascript
const error = new Error("Something went wrong");

console.log(error.name);
console.log(error.message);
console.log(error.stack);
```

Typical output:

```plaintext
Error
Something went wrong
Error: Something went wrong
    at ...
```

### Important error properties

| Property  | Purpose                     |
| --------- | --------------------------- |
| `name`    | Error type                  |
| `message` | Human-readable description  |
| `stack`   | Execution stack information |
| `cause`   | Optional underlying error   |

### Error cause

```javascript
try {
    JSON.parse("invalid");
} catch (error) {
    throw new Error("Unable to process data", {
        cause: error
    });
}
```

This preserves information about the original failure.

## 27.7 try, catch and finally

### Syntax

```javascript
try {
    // Code that may throw an error
} catch (error) {
    // Handle the error
} finally {
    // Cleanup
}
```

### Example

```javascript
try {
    const user = JSON.parse("invalid json");

    console.log(user);

} catch (error) {
    console.log("Unable to parse JSON");

} finally {
    console.log("Operation finished");
}
```

Output:

```plaintext
Unable to parse JSON
Operation finished
```

### Execution flow

The `finally` block normally executes whether an exception occurs or not, including when the `try` or `catch` block returns.

## 27.8 throw Keyword

The `throw` keyword explicitly raises an exception.

```javascript
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log(divide(10, 0));

} catch (error) {
    console.log(error.message);
}
```

Output:

```plaintext
Cannot divide by zero
```

### Input validation

```javascript
function registerUser(email, password) {
    if (!email || !password) {
        throw new Error("All fields are required");
    }

    if (password.length < 8) {
        throw new Error("Password is too short");
    }

    return "Validation successful";
}
```

Prefer throwing `Error` objects instead of plain strings because error objects provide useful diagnostic information.

## 27.9 Custom Errors

Custom errors allow applications to distinguish between different categories of failure.

```javascript
class ValidationError extends Error {
    constructor(message) {
        super(message);

        this.name = "ValidationError";
        this.statusCode = 400;
    }
}

class NotFoundError extends Error {
    constructor(message) {
        super(message);

        this.name = "NotFoundError";
        this.statusCode = 404;
    }
}
```

### Using custom errors

```javascript
function findUser(id) {
    const users = [
        { id: 1, name: "Suman" }
    ];

    const user = users.find(
        user => user.id === id
    );

    if (!user) {
        throw new NotFoundError("User not found");
    }

    return user;
}

try {
    console.log(findUser(10));

} catch (error) {
    console.log(error.name);
    console.log(error.message);
    console.log(error.statusCode);
}
```

Output:

```plaintext
NotFoundError
User not found
404
```

### Professional API error class

```javascript
class ApiError extends Error {
    constructor(
        statusCode,
        message,
        errors = []
    ) {
        super(message);

        this.name = "ApiError";
        this.statusCode = statusCode;
        this.errors = errors;
        this.success = false;
    }
}

throw new ApiError(
    400,
    "Invalid registration details",
    ["Email is required"]
);
```

This pattern is useful for consistent error responses in Express applications.

## 27.10 Asynchronous Error Handling

### Using Promises

```javascript
fetch("/api/users")
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        return response.json();
    })
    .then(console.log)
    .catch(error => {
        console.error(error.message);
    });
```

### Using async/await

```javascript
async function getUsers() {
    try {
        const response = await fetch("/api/users");

        if (!response.ok) {
            throw new Error("Unable to load users");
        }

        return await response.json();

    } catch (error) {
        console.error(error.message);

        throw error;
    }
}

getUsers().catch(error => {
    console.log("Display error message to user");
});
```

### Common mistake: Missing await

```javascript
try {
    getUsers();
} catch (error) {
    console.log(error.message);
}
```

The `catch` block does not automatically handle a Promise rejection occurring after the synchronous code has finished.

Correct:

```javascript
try {
    await getUsers();
} catch (error) {
    console.log(error.message);
}
```

This code must run inside an async function or an ES module supporting top-level await.

### Common mistake: Timer callback errors

```javascript
try {
    setTimeout(() => {
        throw new Error("Timer failed");
    }, 1000);

} catch (error) {
    console.log(error.message);
}
```

The outer `try/catch` cannot catch an exception thrown later inside the timer callback.

Correct:

```javascript
setTimeout(() => {
    try {
        throw new Error("Timer failed");

    } catch (error) {
        console.log(error.message);
    }
}, 1000);
```

## 27.11 Global Error Handling

Global error handlers provide a final mechanism for observing otherwise unhandled failures.

### Browser error handling

```javascript
window.addEventListener("error", event => {
    console.error(
        "Global error:",
        event.message
    );
});
```

### Unhandled Promise rejections

```javascript
window.addEventListener(
    "unhandledrejection",
    event => {
        console.error(
            "Unhandled rejection:",
            event.reason
        );
    }
);
```

Global handlers are useful for error reporting, but they do not replace local error handling.

### Express global error middleware

```javascript
app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    const isApiError = error instanceof ApiError;

    const statusCode = isApiError
        ? error.statusCode
        : 500;

    console.error(error);

    res.status(statusCode).json({
        success: false,

        message: isApiError
            ? error.message
            : "Internal server error"
    });
});
```

Register error-handling middleware after application routes.

### Reusable async handler

```javascript
const asyncHandler = fn => {
    return (req, res, next) => {
        return Promise.resolve()
            .then(() => fn(req, res, next))
            .catch(next);
    };
};
```

Usage:

```javascript
app.get(
    "/api/users",
    asyncHandler(async (req, res) => {
        const users = await User.find();

        res.json({
            success: true,
            data: users
        });
    })
);
```

This pattern is particularly useful with Express 4. Express 5 automatically forwards rejected Promises from async route handlers to error-handling middleware.

### Backend error flow

Frontend request

Express route

Controller / Database operation

Error occurs

Global error middleware

Consistent JSON error response

## 27.12 Chrome DevTools

Chrome DevTools provides built-in tools for inspecting, debugging and analyzing web applications.

### Opening DevTools

| Shortcut           | Action          |
| ------------------ | --------------- |
| `F12`              | Open DevTools   |
| `Ctrl + Shift + I` | Open DevTools   |
| `Ctrl + Shift + J` | Open Console    |
| `Ctrl + Shift + C` | Inspect element |

### Important DevTools panels

[Inspect mode: Quickly analyze element properties  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/G70dGDbZ7pDxS1aDjidFQxuyXffEIvJ5_rvXmlUahotphxDiBD55__mwwjJ9q3Boj6Ie-qnReK3AuMTAUMIJtJauMdlTqKLRqInxB8rzGsw9DIVNa37g1euPBjey7B2hOzpYdi0XU19EiV-CDlXHTJDBmBF7AFwxaDZfKHtNZfQ?purpose=inline)

**Elements**

Inspect HTML structure, DOM elements, CSS rules, computed styles and layout.

[DevTools의 새로운 기능 (Chrome 110)  |  Blog  |  Chrome for Developers](https://images.openai.com/static-rsc-4/KEdXgaVa1f_X6doZnmaCuBqqsVTtEOJbdoTUxuhdRVNDvRGBADblq9F8qzJpGsWdpachzRlpU2a-mwDO8vLG-ysQ3I_O6s93gQ2DMkM0ip1fNmhYBjunJsem370gk3HrenVnK-9-MT4ZvHGfhbYq-C8-SLQ3zJZYnKVDUZ55ylU?purpose=inline)

**Console**

Execute JavaScript, inspect variables, view logs and identify runtime errors.

[How to Debug JavaScript Right Inside Your Chrome Browser | by Infinity | Write A Catalyst | Medium](https://images.openai.com/static-rsc-4/gMUTus1KpEIlUNz0zY4rqIfotYv3BKAYbW42JHwVdYbhBTV04BIw7a45oI5_LpikboFK2_5k6hY0kCVUq0CCo1OFFARSADsBC-KKVLd_7kDZro0FbI2v58pNQklsoWdFuzQju8bmxtwc42zaemnCzDBV-ZBZyvRdjve3SF-pzh0?purpose=inline)

**Sources**

Set breakpoints, pause JavaScript execution, inspect variables and trace functions.

[How to use Chrome DevTools for SEO? - Insightland](https://images.openai.com/static-rsc-4/zOBosmf8BVNOdJtT7pB2VYXivb3rZiKKNY_z7PIVqoRG490os2k5TLOGEZjWu7e2zy5Lmsmbz0wu_A123tC68N6caw2_C2MMLlejyhWbBNr5AIwCB1tyIp6AHo-tChFjpMI_OoBnTIqM5CjltAU-1FApmtBBbOIQnbBhe5bG3sM?purpose=inline)

**Network**

Inspect HTTP requests, API responses, headers, status codes and request timings.

[Need To Enable JavaScript To Run This App Error \[Fixed\] - Onlinecode](https://images.openai.com/static-rsc-4/FsQOK4Zn7Hi7_JZLIH7CUasHgA6k_ct7eu8zCu2iR7qaY5sSs-pI0mZguXkqB4klRKV1I1jSm6I9fUw1rNJBBhgAjvA_woF473ebceJ0MqWzIghTmC3I-clWLZRgk12r69LJgD0sw68THMdYr6fkIKuMZ8NlEILwtS0I5jYby10?purpose=inline)

**Application**

Inspect localStorage, sessionStorage, cookies, IndexedDB and service workers.

[Optimize JavaScript execution  |  Articles  |  web.dev](https://images.openai.com/static-rsc-4/PrYSxfXNK8GUAOOvmodoAf8sQAZq8hOKl6OjJj1kM0vYAS1xrroMY91aEJdPALfXPTfV7VcbZ6bM0MDOy3xM5gFgTAvC-KBfphWqv-WmoZPNrGG374ETjpATG5GBX32xCoRDk-HbRFFB6YMKOmRX5gKTtdNcnmn6GVUK02bM-oY?purpose=inline)

**Performance**

Analyze rendering, CPU activity, long tasks and performance bottlenecks.

### Important console methods

```javascript
console.log("Normal message");

console.info("Information");

console.warn("Warning");

console.error("Error message");

console.table([
    { name: "Suman", age: 22 },
    { name: "Rahul", age: 21 }
]);
```

### Measuring execution time

```javascript
console.time("calculation");

let total = 0;

for (let i = 0; i < 100000; i++) {
    total += i;
}

console.timeEnd("calculation");
```

The actual execution time depends on the device and runtime.

### Additional console methods

```javascript
console.count("Button clicked");

console.assert(10 > 20, "Condition failed");

console.trace("Execution trace");

console.group("User details");

console.log("Name: Suman");
console.log("Role: Student");

console.groupEnd();
```

## 27.13 Breakpoints

A breakpoint pauses JavaScript execution at a selected location so that developers can inspect the application's current state.

### Example

```javascript
function calculateTotal(price, quantity) {
    const subtotal = price * quantity;

    const tax = subtotal * 0.18;

    const total = subtotal + tax;

    return total;
}

console.log(calculateTotal(1000, 2));
```

### Setting a breakpoint

1. Open Chrome DevTools.
2. Select the Sources panel.
3. Open the JavaScript file.
4. Click a line number to set a breakpoint.
5. Reload the page or trigger the relevant action.
6. Inspect the Scope and Call Stack panels.
7. Step through the program.

### Debugging controls

| Control   | Shortcut    | Purpose                 |
| --------- | ----------- | ----------------------- |
| Resume    | F8          | Continue execution      |
| Step over | F10         | Execute current line    |
| Step into | F11         | Enter called function   |
| Step out  | Shift + F11 | Finish current function |

### Static example: breakpoint simulator

**JavaScript debugger**

Paused

1

function calculateTotal(price, quantity) {

2

   const subtotal = price \* quantity;

3

   const tax = subtotal \* 0.18;

4

   const total = subtotal + tax;

5

   return total;

6

}

**Scope**

price

1000

quantity

2



**Call stack**\
calculateTotal()Global script

Restart ResumeStep over

### debugger keyword

```javascript
function calculate(a, b) {
    debugger;

    return a + b;
}

calculate(10, 20);
```

When developer tools are active, the `debugger` statement can pause execution.

### Conditional breakpoints

Conditional breakpoints pause execution only when a specified condition becomes true.

For example:

```javascript
for (let i = 0; i < 100; i++) {
    console.log(i);
}
```

A conditional breakpoint with `i === 50` pauses when the loop reaches 50 instead of pausing during every iteration.

## 27.14 Debugging API Requests

API debugging is an essential skill for full-stack developers.

Consider a frontend login request:

```javascript
const response = await fetch("/api/v1/user/login", {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    credentials: "include",

    body: JSON.stringify({
        email,
        password
    })
});
```

If the request fails, open DevTools, select Network, filter by Fetch/XHR and inspect the request.

### Important information to inspect

| Section   | Information                           |
| --------- | ------------------------------------- |
| Headers   | URL, method, status and HTTP headers  |
| Payload   | Data submitted to the backend         |
| Preview   | Formatted response preview            |
| Response  | Response body                         |
| Cookies   | Relevant request and response cookies |
| Timing    | Request duration breakdown            |
| Initiator | Code responsible for the request      |

### Common API errors

| Problem                   | Possible cause                              |
| ------------------------- | ------------------------------------------- |
| 400 Bad Request           | Invalid or missing input                    |
| 401 Unauthorized          | Missing or invalid authentication           |
| 403 Forbidden             | Insufficient permissions                    |
| 404 Not Found             | Incorrect route or missing resource         |
| 409 Conflict              | Duplicate resource                          |
| 500 Internal Server Error | Backend exception                           |
| CORS error                | Incorrect cross-origin configuration        |
| Failed to fetch           | Network, server, CORS or connection failure |
| Unexpected token `<`      | HTML received instead of expected JSON      |

### Static example: API debugging simulator

**Network request inspector**

400 Bad Request

Request URL

[http://localhost:8000/api/v1/user/login](http://localhost:8000/api/v1/user/login?utm_source=chatgpt.com)

POST

400 Bad Request

**Response**

{\
 "success": false,\
 "message": "Missing Details"\
}

**Possible cause**

The server considers the submitted fields missing or invalid.

**Debugging approach**

Inspect the request payload, field names, Content-Type and express.json() middleware.

Simulated API responses for learning purposes.

## 27.15 Network Debugging

Network debugging helps identify communication and performance problems between frontend and backend applications.

### Request timing breakdown

Illustrative request duration: 420 ms

Queueing

20 ms

DNS lookup

30 ms

Connection

60 ms

Request sent

10 ms

Waiting / TTFB

250 ms

Content download

50 ms

TTFB stands for Time to First Byte. A high waiting time can indicate server processing delays, network latency or slow database operations.

### Network debugging features

| Feature            | Purpose                                                    |
| ------------------ | ---------------------------------------------------------- |
| Preserve log       | Retain requests across navigation                          |
| Disable cache      | Test requests without browser cache while DevTools is open |
| Network throttling | Simulate slower connections                                |
| Offline mode       | Test offline behaviour                                     |
| Fetch/XHR filter   | Display API-related requests                               |
| WS filter          | Inspect WebSocket connections                              |
| Copy as cURL       | Reproduce requests outside the browser                     |
| Waterfall          | Analyze request timing                                     |

Be careful when sharing copied requests or network logs because they may contain authentication tokens, cookies or personal information.
