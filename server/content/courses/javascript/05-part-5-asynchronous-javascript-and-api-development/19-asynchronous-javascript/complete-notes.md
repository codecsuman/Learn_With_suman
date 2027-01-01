---
{
  "schemaVersion": 1,
  "id": "javascript-part-5-async-and-apis-asynchronous-javascript-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 19: Asynchronous JavaScript — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 5",
    "Chapter 19"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 19: Asynchronous JavaScript",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# PART 5: Asynchronous JavaScript and API Development

**Intermediate to Advanced | Chapters 19–23 | Full-Stack Development**

Asynchronous JavaScript is one of the most important concepts in modern web development. It allows applications to communicate with servers, retrieve database information, upload files, process authentication and handle real-time communication without blocking the entire user interface.

This section is particularly important for React, Node.js, Express.js and MERN stack development.

| Chapter | Topics                                 |
| ------- | -------------------------------------- |
| 19      | Asynchronous JavaScript                |
| 20      | JavaScript Runtime and Event Loop      |
| 21      | JSON and API Data Processing           |
| 22      | Fetch API and REST API Development     |
| 23      | WebSockets and Real-Time Communication |

# Chapter 19: Asynchronous JavaScript

## 19.1 Synchronous JavaScript

Synchronous programming means instructions execute sequentially. Each operation finishes before the next operation begins.

### Example

```javascript
console.log("Task 1");
console.log("Task 2");
console.log("Task 3");
```

Output:

```plaintext
Task 1
Task 2
Task 3
```

### Execution process

Start program

Execute Task 1

Execute Task 2

Execute Task 3

End program

JavaScript executes ordinary synchronous code on a single call stack within an execution agent.

### Problem with synchronous operations

```javascript
console.log("Start");

for (let i = 0; i < 1000000000; i++) {
    // Time-consuming operation
}

console.log("End");
```

Until the loop finishes, the main JavaScript thread cannot execute other tasks. In a browser, this can make the interface temporarily unresponsive.

## 19.2 Asynchronous JavaScript

Asynchronous programming allows operations to be initiated without waiting synchronously for their completion.

Examples include:

- Fetching data from an API.
- Reading files.
- Database operations.
- Timers.
- Uploading images.
- Sending emails.
- Real-time messaging.

### Example

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Download completed");
}, 2000);

console.log("End");
```

Output:

```plaintext
Start
End
Download completed
```

### Step-by-step execution

1. JavaScript prints `Start`.
2. The timer is registered with the runtime.
3. JavaScript continues executing the next instruction.
4. JavaScript prints `End`.
5. After the timer becomes eligible and the call stack is available, its callback executes.

The delay of 2000 milliseconds is a minimum scheduling delay, not a guaranteed execution time.

### Synchronous vs asynchronous execution

## 19.3 Blocking vs Non-Blocking Operations

| Blocking                                  | Non-blocking                         |
| ----------------------------------------- | ------------------------------------ |
| Prevents further execution until finished | Allows other instructions to execute |
| Can freeze the main thread                | Helps maintain responsiveness        |
| Often synchronous                         | Often asynchronous                   |
| Example: large synchronous loop           | Example: network request             |
| Node.js `readFileSync()`                  | Node.js `readFile()`                 |

### Node.js blocking example

```javascript
import fs from "node:fs";

console.log("Start");

const data = fs.readFileSync("data.txt", "utf8");

console.log(data);
console.log("End");
```

### Node.js non-blocking example

```javascript
import fs from "node:fs";

console.log("Start");

fs.readFile("data.txt", "utf8", (error, data) => {
    if (error) {
        console.error(error);
        return;
    }

    console.log(data);
});

console.log("End");
```

Possible output:

```plaintext
Start
End
Contents of data.txt
```

Non-blocking I/O is particularly important when building Express servers that handle many simultaneous requests.

Asynchronous programming does not automatically make CPU-intensive JavaScript non-blocking. Heavy computation may require Web Workers, worker threads or other architectural approaches.

## 19.4 Callbacks

A callback is a function passed as an argument to another function so that it can be executed when required.

### Basic example

```javascript
function greet(name, callback) {
    console.log(`Hello ${name}`);

    callback();
}

function complete() {
    console.log("Greeting completed");
}

greet("Suman", complete);
```

Output:

```plaintext
Hello Suman
Greeting completed
```

### Asynchronous callback

```javascript
function getUser(callback) {
    setTimeout(() => {
        const user = {
            id: 101,
            name: "Suman"
        };

        callback(user);
    }, 1000);
}

getUser(user => {
    console.log(user.name);
});
```

Output after approximately one second:

```plaintext
Suman
```

Not all callbacks are asynchronous. For example, callbacks passed to `map()` normally execute synchronously.

### Error-first callbacks

Node.js traditionally uses an error-first callback convention.

```javascript
function getData(callback) {
    setTimeout(() => {
        const success = true;

        if (success) {
            callback(null, "Data received");
        } else {
            callback(new Error("Request failed"));
        }
    }, 1000);
}

getData((error, data) => {
    if (error) {
        console.error(error.message);
        return;
    }

    console.log(data);
});
```

The first argument represents an error, while the second represents the successful result.

## 19.5 Callback Hell

Callback hell occurs when multiple dependent asynchronous operations are nested inside one another.

### Example

```javascript
loginUser(email, password, user => {

    getProfile(user.id, profile => {

        getOrders(profile.id, orders => {

            getPayment(orders[0].id, payment => {

                console.log(payment);

            });

        });

    });

});
```

loginUser()

getProfile()

getOrders()

getPayment()

Process result

Deeply nested callbacks are sometimes called the pyramid of doom.

Problems include poor readability, complicated error handling, difficult maintenance and tightly coupled operations.

Modern JavaScript solves much of this problem using Promises and async/await.

## 19.6 Promises

A Promise is a JavaScript object representing the eventual result of an asynchronous operation.

### Syntax

```javascript
const promise = new Promise((resolve, reject) => {
    // Perform operation

    if (success) {
        resolve(result);
    } else {
        reject(error);
    }
});
```

### Example

```javascript
const promise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Operation successful");
    } else {
        reject(new Error("Operation failed"));
    }
});

promise
    .then(result => console.log(result))
    .catch(error => console.error(error.message));
```

Output:

```plaintext
Operation successful
```

The Promise executor runs synchronously when the Promise is created. Its registered reaction handlers run asynchronously.

## 19.7 Promise States

A Promise has three possible states.

| State     | Meaning                          |
| --------- | -------------------------------- |
| Pending   | Operation has not settled        |
| Fulfilled | Operation completed successfully |
| Rejected  | Operation failed                 |
| Settled   | Either fulfilled or rejected     |

Once a Promise is settled, its state cannot change.

### Static example: Promise simulator

**Promise object**

pending

Promise {\
 [[PromiseState]]\: "pending",\
 [[PromiseResult]]\: undefined\
}

resolve()

reject()

Waiting for the operation to settle. Create new Promise

## 19.8 then(), catch() and finally()

### then()

Handles fulfilled Promise results.

```javascript
Promise.resolve(100)
    .then(value => {
        console.log(value);
    });
```

Output: `100`

### catch()

Handles rejected Promises.

```javascript
Promise.reject(new Error("Server error"))
    .catch(error => {
        console.log(error.message);
    });
```

Output: `Server error`

### finally()

Executes after the Promise settles, regardless of success or failure.

```javascript
fetch("/api/products")
    .then(response => {
        if (!response.ok) {
            throw new Error("Request failed");
        }

        return response.json();
    })
    .then(data => console.log(data))
    .catch(error => console.error(error))
    .finally(() => {
        console.log("Request completed");
    });
```

`finally()` is useful for stopping loading indicators, enabling buttons again and performing cleanup.

## 19.9 Promise Chaining

Promise chaining allows the result of one operation to be passed to the next operation.

```javascript
Promise.resolve(10)
    .then(value => value * 2)
    .then(value => value + 5)
    .then(value => value * 3)
    .then(result => console.log(result));
```

Output:

```plaintext
75
```

### Internal working

Promise.resolve(10)

# 10

.then(value => value \* 2)

# 20

.then(value => value + 5)

# 25

.then(value => value \* 3)

# 75

Every call to `then()` returns a new Promise.

### Chaining asynchronous operations

```javascript
getUser(101)
    .then(user => getProfile(user.id))
    .then(profile => getOrders(profile.id))
    .then(orders => console.log(orders))
    .catch(error => console.error(error));
```

These functions are assumed to return Promises.

### Common mistake: forgetting return

```javascript
// Incorrect
getUser()
    .then(user => {
        getProfile(user.id);
    })
    .then(profile => {
        console.log(profile); // undefined
    });
```

Correct:

```javascript
getUser()
    .then(user => {
        return getProfile(user.id);
    })
    .then(profile => {
        console.log(profile);
    });
```

## 19.10 Promise Error Handling

Errors thrown inside a `then()` handler reject the Promise returned by that handler.

```javascript
Promise.resolve(10)
    .then(value => {
        throw new Error("Something went wrong");
    })
    .then(value => {
        console.log("Success");
    })
    .catch(error => {
        console.log(error.message);
    });
```

Output:

```plaintext
Something went wrong
```

The success handler is skipped because the previous Promise was rejected.

A `catch()` handler can also recover from an error by returning a fallback value.

```javascript
Promise.reject(new Error("Request failed"))
    .catch(() => [])
    .then(data => console.log(data));
```

Output:

```plaintext
[]
```

## 19.11 Promise.all()

`Promise.all()` waits for all supplied Promises to fulfill. It rejects when any input Promise rejects.

```javascript
const p1 = Promise.resolve("Users");
const p2 = Promise.resolve("Products");
const p3 = Promise.resolve("Orders");

Promise.all([p1, p2, p3])
    .then(results => console.log(results));
```

Output:

```plaintext
["Users", "Products", "Orders"]
```

### Real-world dashboard example

```javascript
const [users, products, orders] = await Promise.all([
    getUsers(),
    getProducts(),
    getOrders()
]);
```

Independent requests can run concurrently instead of waiting for one another.

Results retain input order, regardless of completion order.

## 19.12 Promise.allSettled()

Waits until every input Promise settles, whether fulfilled or rejected.

```javascript
const p1 = Promise.resolve("Users loaded");

const p2 = Promise.reject("Products failed");

const p3 = Promise.resolve("Orders loaded");

Promise.allSettled([p1, p2, p3])
    .then(results => console.log(results));
```

Output:

```javascript
[
    {
        status: "fulfilled",
        value: "Users loaded"
    },
    {
        status: "rejected",
        reason: "Products failed"
    },
    {
        status: "fulfilled",
        value: "Orders loaded"
    }
]
```

Useful when independent dashboard sections should continue working even if one request fails.

## 19.13 Promise.race()

Settles with the result of the first input Promise to settle.

```javascript
const p1 = new Promise(resolve => {
    setTimeout(() => resolve("Server A"), 2000);
});

const p2 = new Promise(resolve => {
    setTimeout(() => resolve("Server B"), 1000);
});

Promise.race([p1, p2])
    .then(console.log);
```

Output:

```plaintext
Server B
```

The first result can be either a fulfillment or rejection.

## 19.14 Promise.any()

Returns the first successfully fulfilled result.

```javascript
const p1 = Promise.reject("Server A failed");

const p2 = Promise.resolve("Server B successful");

const p3 = Promise.resolve("Server C successful");

Promise.any([p1, p2, p3])
    .then(console.log);
```

Output:

```plaintext
Server B successful
```

If all inputs reject, `Promise.any()` rejects with an `AggregateError`.

### Promise methods comparison

| Method         | Successful result             | Failure condition                              |
| -------------- | ----------------------------- | ---------------------------------------------- |
| `all()`        | All fulfilled values          | Any rejection                                  |
| `allSettled()` | All settlement results        | Individual rejection does not reject aggregate |
| `race()`       | First settlement if fulfilled | First settlement if rejected                   |
| `any()`        | First fulfilled value         | All inputs reject                              |

### Static example: Promise methods playground

allallSettledraceany

**Request A**

1 second(s)

Simulate failure

**Request B**

2 second(s)

Simulate failure

**Request C**

3 second(s)

Simulate failure

Promise.all() result after 2 second(s)

Rejected: Request B failed

These combinators do not automatically cancel unfinished operations.

## 19.15 Async and Await

Async/await provides a more readable way to work with Promises.

### async keyword

An async function always returns a Promise.

```javascript
async function greet() {
    return "Hello JavaScript";
}

greet().then(console.log);
```

Output:

```plaintext
Hello JavaScript
```

### await keyword

`await` suspends the surrounding async function until the awaited value settles. It does not block the entire JavaScript thread.

```javascript
function getData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}

async function displayData() {
    console.log("Loading...");

    const result = await getData();

    console.log(result);
}

displayData();

console.log("Other task");
```

Output:

```plaintext
Loading...
Other task
Data received
```

`await` is available inside async functions and at the top level of ES modules.

### Promise chaining vs async/await

Promise chaining:

```javascript
getUser()
    .then(user => getProfile(user.id))
    .then(profile => getOrders(profile.id))
    .then(orders => console.log(orders))
    .catch(console.error);
```

Async/await:

```javascript
async function loadOrders() {
    try {
        const user = await getUser();

        const profile = await getProfile(user.id);

        const orders = await getOrders(profile.id);

        console.log(orders);

    } catch (error) {
        console.error(error);
    }
}
```

Both approaches use Promises internally.

## 19.16 try, catch and finally

### Syntax

```javascript
try {
    // Operation that might fail
} catch (error) {
    // Handle error
} finally {
    // Cleanup
}
```

### Async API example

```javascript
async function loadProducts() {
    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const products = await response.json();

        console.log(products);

    } catch (error) {
        console.error(error.message);

    } finally {
        console.log("Loading finished");
    }
}
```

In React applications, this pattern is frequently used to manage loading, data and error states.

## 19.17 Sequential vs Parallel Execution

### Sequential execution

```javascript
const users = await getUsers();
const products = await getProducts();
const orders = await getOrders();
```

Each request starts after the previous request finishes.

### Concurrent execution

```javascript
const [users, products, orders] = await Promise.all([
    getUsers(),
    getProducts(),
    getOrders()
]);
```

All three operations are initiated without waiting for the preceding operation to finish.

### Static example: performance comparison

Users API2s

Products API3s

Orders API4s

**Sequential execution**

2s

3s

4s

**Concurrent execution**

2s

3s

4s

Sequential

# 9s

Concurrent

# 4s

Time saved

# 5s

Idealized timing assuming independent requests and no additional overhead.

Use sequential execution when one operation depends on the result of another. Use concurrent execution when operations are independent.

### Common mistake: async forEach()

```javascript
// Does not wait for all callbacks
await users.forEach(async user => {
    await saveUser(user);
});
```

Sequential solution:

```javascript
for (const user of users) {
    await saveUser(user);
}
```

Concurrent solution:

```javascript
await Promise.all(
    users.map(user => saveUser(user))
);
```

For large workloads, limit concurrency to avoid overwhelming the backend.
