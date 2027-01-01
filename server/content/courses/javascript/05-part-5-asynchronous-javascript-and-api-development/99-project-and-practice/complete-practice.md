---
{
  "schemaVersion": 1,
  "id": "javascript-part-5-async-and-apis-project-and-practice-complete-practice",
  "slug": "complete-practice",
  "title": "Part 5: Development Project and Practice",
  "order": 1,
  "published": true,
  "contentStatus": "published",
  "role": "lesson",
  "tags": [
    "JavaScript",
    "Part 5",
    "Practice"
  ]
}
---
# Part 5: Practical Development Project

## Full-Stack Product Management API

This project combines asynchronous JavaScript, Express, JSON, REST APIs, Fetch, CRUD operations and error handling.

### Project architecture

```plaintext
product-management/
├── backend/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── index.html
    └── app.js
```

## Step 1: Backend installation

```bash
mkdir backend
cd backend

npm init -y

npm install express cors

npm pkg set type=module
```

## Step 2: Create the Express REST API

**server.js**

```javascript
import express from "express";
import cors from "cors";
import { randomUUID } from "node:crypto";

const app = express();

app.use(cors({
    origin: "http://localhost:5500"
}));

app.use(express.json());

let products = [
    {
        id: randomUUID(),
        name: "Laptop",
        price: 50000
    },
    {
        id: randomUUID(),
        name: "Mouse",
        price: 500
    }
];

// GET all products
app.get("/api/products", (req, res) => {
    res.json(products);
});

// GET single product
app.get("/api/products/:id", (req, res) => {
    const product = products.find(
        p => p.id === req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

// CREATE product
app.post("/api/products", (req, res) => {
    const { name, price } = req.body ?? {};

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        return res.status(400).json({
            message: "Invalid product details"
        });
    }

    const product = {
        id: randomUUID(),
        name: name.trim(),
        price
    };

    products.push(product);

    res.status(201).json(product);
});

// UPDATE product
app.patch("/api/products/:id", (req, res) => {
    const product = products.find(
        p => p.id === req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price } = req.body ?? {};

    if (
        name !== undefined &&
        (typeof name !== "string" || !name.trim())
    ) {
        return res.status(400).json({
            message: "Invalid name"
        });
    }

    if (
        price !== undefined &&
        (
            typeof price !== "number" ||
            !Number.isFinite(price) ||
            price < 0
        )
    ) {
        return res.status(400).json({
            message: "Invalid price"
        });
    }

    if (name !== undefined) {
        product.name = name.trim();
    }

    if (price !== undefined) {
        product.price = price;
    }

    res.json(product);
});

// DELETE product
app.delete("/api/products/:id", (req, res) => {
    const exists = products.some(
        p => p.id === req.params.id
    );

    if (!exists) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products = products.filter(
        p => p.id !== req.params.id
    );

    res.status(204).end();
});

app.listen(8000, () => {
    console.log("Server running on port 8000");
});
```

Start the backend:

```bash
node server.js
```

## Step 3: Frontend HTML

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <title>Product Manager</title>
</head>
<body>

    <h1>Product Management</h1>

    <form id="productForm">

        <input
            id="name"
            placeholder="Product name"
            required
        >

        <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            placeholder="Price"
            required
        >

        <button type="submit">Add Product</button>

    </form>

    <p id="status" aria-live="polite"></p>

    <div id="products"></div>

    <script src="app.js" defer></script>

</body>
</html>
```

## Step 4: Frontend API integration

**app.js**

```javascript
const API_URL = "http://localhost:8000/api/products";

const form = document.querySelector("#productForm");
const container = document.querySelector("#products");
const status = document.querySelector("#status");

async function request(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return response.status === 204
        ? null
        : response.json();
}

async function loadProducts() {
    status.textContent = "Loading products...";

    try {
        const products = await request(API_URL);

        container.replaceChildren();

        products.forEach(product => {
            const card = document.createElement("div");
            const title = document.createElement("h2");
            const price = document.createElement("p");
            const button = document.createElement("button");

            title.textContent = product.name;
            price.textContent = `₹${product.price}`;

            button.textContent = "Delete";

            button.addEventListener("click", async () => {
                try {
                    await request(
                        `${API_URL}/${product.id}`,
                        { method: "DELETE" }
                    );

                    await loadProducts();

                } catch (error) {
                    status.textContent = error.message;
                }
            });

            card.append(title, price, button);

            container.append(card);
        });

        status.textContent = `${products.length} products`;

    } catch (error) {
        status.textContent = error.message;
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();

    const price = document.querySelector("#price").valueAsNumber;

    if (!name || !Number.isFinite(price) || price < 0) {
        status.textContent = "Invalid product details";
        return;
    }

    try {
        await request(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                price
            })
        });

        form.reset();

        await loadProducts();

    } catch (error) {
        status.textContent = error.message;
    }
});

loadProducts();
```

Run the frontend on `http://localhost:5500` using a local development server.

This educational backend uses an in-memory array instead of MongoDB. Data resets when the server restarts. The backend supports all CRUD operations, while the sample frontend implements reading, creating and deleting products. Adding an edit form is a useful practice exercise.

## Static example: REST API testing playground

Use this simulator to understand how CRUD requests change server-side data.

## REST API tester

GET

/api/products



Send request

**Current server data**

| **ID** | **Product** | **Price** |
| ------ | ----------- | --------- |
| 1      | Laptop      | ₹50,000   |
| 2      | Mouse       | ₹500      |
| 3      | Keyboard    | ₹1,500    |

Local API simulation. Requests do not contact an external server.

# Part 5: Common Mistakes and Best Practices

| Common mistake                                   | Recommended approach                      |
| ------------------------------------------------ | ----------------------------------------- |
| Deeply nested callbacks                          | Use Promises or async/await               |
| Forgetting await                                 | Await dependent asynchronous results      |
| Forgetting return in then()                      | Return values or Promises                 |
| Ignoring rejected Promises                       | Handle errors appropriately               |
| Using async callbacks with forEach               | Use for...of or Promise.all               |
| Sequential independent requests                  | Use controlled concurrent execution       |
| Assuming setTimeout executes exactly on time     | Treat delay as minimum scheduling time    |
| Ignoring response.ok                             | Check HTTP status                         |
| Parsing empty response bodies                    | Handle 204 responses                      |
| Sending objects directly in JSON bodies          | Use JSON.stringify()                      |
| Hardcoding API URLs everywhere                   | Create reusable API utilities             |
| Disabling CORS as a workaround                   | Configure allowed origins                 |
| Exposing private API keys in frontend            | Keep secrets on the backend               |
| Forgetting request cancellation                  | Use AbortController when appropriate      |
| Duplicating Socket.IO listeners                  | Remove listeners during cleanup           |
| Trusting socket event data                       | Validate and authorize on the server      |
| Assuming real-time messages are always delivered | Implement persistence and synchronization |

# Part 5: Practice Exercises

## Practice tracker

Practice checklist: 56 items (static reference).
**Chapter 19 — Asynchronous JavaScript**

Demonstrate synchronous and asynchronous execution.

Create a delayed callback function.

Implement an error-first callback.

Convert callback hell into Promise chaining.

Create a Promise with resolve and reject.

Implement then(), catch() and finally().

Build a Promise chaining calculator.

Execute multiple operations using Promise.all().

Practice Promise.allSettled().

Compare Promise.race() and Promise.any().

Convert Promise chaining into async/await.

Implement a reusable delay function.

Compare sequential and concurrent requests.

**Chapter 20 — Runtime and Event Loop**

Draw the JavaScript runtime architecture.

Trace function execution using the call stack.

Predict setTimeout execution order.

Compare microtasks and tasks.

Predict nested Promise execution order.

Understand async/await scheduling.

Create a countdown timer.

Explain microtask starvation.

Compare browser and Node.js runtimes.

**Chapter 21 — JSON**

Create a nested JSON document.

Convert an object into JSON.

Parse JSON into JavaScript objects.

Handle invalid JSON.

Transform API response data using map().

Filter products by price.

Calculate total order value using reduce().

Process a paginated API response.

**Chapter 22 — Fetch and REST APIs**

Retrieve users using Fetch.

Create a POST request.

Implement PUT and PATCH requests.

Implement a DELETE request.

Handle HTTP status codes.

Create loading and error states.

Implement API search parameters.

Implement pagination.

Create an AbortController example.

Implement request timeout.

Configure Express CORS.

Build a reusable API utility.

Build a complete CRUD REST API.

Connect a React frontend to Express.

**Chapter 23 — Real-Time Communication**

Understand HTTP vs WebSocket.

Create a WebSocket client.

Send and receive JSON messages.

Handle connection lifecycle events.

Implement automatic reconnection.

Set up a Socket.IO server.

Connect a Socket.IO frontend.

Implement broadcast messaging.

Create chat rooms.

Build real-time notifications.

Integrate Socket.IO with React.

Build a persistent real-time chat application.


# Importance for MERN Stack Development

Async/await

Essential

Promises

Essential

Fetch API

Essential

REST APIs and CRUD

Essential

JSON data processing

Essential

API error handling

Essential

HTTP methods and status codes

Essential

CORS and authentication requests

Essential

Promise.all()

Essential

Event loop and execution order

Essential

Reusable API utilities

High

AbortController

High

Socket.IO

High

WebSocket protocol

Advanced

Reconnection strategies

Advanced

Suggested learning priorities for MERN developers, not measured industry statistics.

# Complete JavaScript Syllabus Progress

Parts covered

# 5 / 8

Chapters covered

# 23 / 35

Syllabus covered

# 65.7%

Part 1: JavaScript Foundations

Covered

Part 2: JavaScript Programming Concepts

Covered

Part 3: Modern JavaScript (ES6+)

Covered

Part 4: Browser Development

Covered

Part 5: Asynchronous JavaScript and API Development

Covered

Part 6: Advanced JavaScript for Development

Pending

Part 7: Professional JavaScript Development

Pending

Part 8: Development Projects

Pending

# Next: Part 6 — Advanced JavaScript for Development

| Chapter | Topics                                                                                         |
| ------- | ---------------------------------------------------------------------------------------------- |
| 24      | Advanced functions, closures, currying, composition, memoization and functional programming    |
| 25      | Object-oriented programming, classes, inheritance, encapsulation, abstraction and polymorphism |
| 26      | Prototypes, prototype chain, property descriptors, Proxy and Reflect                           |
| 27      | Error handling, custom errors, debugging, breakpoints and network debugging                    |

Part 6 focuses on JavaScript's internal mechanisms, advanced programming techniques, reusable application architecture and important technical interview concepts.
