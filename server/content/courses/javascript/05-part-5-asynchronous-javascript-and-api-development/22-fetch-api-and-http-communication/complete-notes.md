---
{
  "schemaVersion": 1,
  "id": "javascript-part-5-async-and-apis-fetch-api-and-http-communication-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 22: Fetch API and HTTP Communication — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 5",
    "Chapter 22"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 22: Fetch API and HTTP Communication",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 22: Fetch API and REST API Development

## 22.1 What is an API?

API stands for **Application Programming Interface**.

A web API provides a defined interface through which applications can communicate over a network.

For example, a React frontend communicates with an Express backend using HTTP requests.

**React Frontend**

User interface

HTTP request / JSON response

**Node.js + Express API**

Routes, middleware and business logic

**MongoDB**

Database operations

## 22.2 HTTP and HTTPS

HTTP stands for Hypertext Transfer Protocol.

It defines how requests and responses are exchanged between clients and servers.

HTTPS is HTTP protected by TLS encryption, providing confidentiality, integrity and server authentication.

| HTTP                                | HTTPS                                 |
| ----------------------------------- | ------------------------------------- |
| Not encrypted by default            | Encrypted using TLS                   |
| Default port 80                     | Default port 443                      |
| Vulnerable to network interception  | Protects data in transit              |
| Suitable for some local development | Essential for production applications |

## 22.3 HTTP Request Structure

An HTTP request typically contains a method, URL, headers and optionally a body.

```http
POST /api/users HTTP/1.1
Host: example.com
Content-Type: application/json

{
    "name": "Suman",
    "email": "user@example.com"
}
```

### HTTP response

```http
HTTP/1.1 201 Created
Content-Type: application/json

{
    "success": true,
    "message": "User created"
}
```

## 22.4 HTTP Methods

| Method  | Purpose                                 | CRUD operation |
| ------- | --------------------------------------- | -------------- |
| GET     | Retrieve resources                      | Read           |
| POST    | Submit data or create resources         | Create         |
| PUT     | Replace a resource representation       | Update         |
| PATCH   | Partially modify a resource             | Update         |
| DELETE  | Remove a resource                       | Delete         |
| HEAD    | Retrieve response metadata without body | —              |
| OPTIONS | Retrieve communication options          | —              |

### REST endpoint examples

| Method | Endpoint            | Action                 |
| ------ | ------------------- | ---------------------- |
| GET    | `/api/products`     | Retrieve all products  |
| GET    | `/api/products/101` | Retrieve product 101   |
| POST   | `/api/products`     | Create product         |
| PUT    | `/api/products/101` | Replace product        |
| PATCH  | `/api/products/101` | Modify selected fields |
| DELETE | `/api/products/101` | Delete product         |

## 22.5 Fetch API

The Fetch API provides a Promise-based interface for making HTTP requests.

### Syntax

```javascript
fetch(url, options);
```

### Basic example

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => {
        if (!response.ok) {
            throw new Error("Request failed");
        }

        return response.json();
    })
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

### Using async/await

```javascript
async function getUsers() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const users = await response.json();

    console.log(users);
}

getUsers().catch(console.error);
```

### Fetch execution lifecycle

Call fetch(url)

Browser initiates HTTP request

Server processes request

Response headers become available

Check response.ok and status

Read response body with response.json()

Process data and update UI

## 22.6 GET Request

Used to retrieve data.

```javascript
async function getProducts() {
    const response = await fetch("/api/products", {
        method: "GET"
    });

    if (!response.ok) {
        throw new Error("Unable to retrieve products");
    }

    return response.json();
}
```

GET is the default Fetch method.

```javascript
fetch("/api/products");
```

## 22.7 POST Request

Used to submit data, commonly to create resources.

```javascript
async function createProduct() {
    const product = {
        name: "Laptop",
        price: 50000,
        category: "Electronics"
    };

    const response = await fetch("/api/products", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(product)
    });

    if (!response.ok) {
        throw new Error("Product creation failed");
    }

    return response.json();
}
```

### Important components

| Component        | Responsibility                 |
| ---------------- | ------------------------------ |
| method           | HTTP operation                 |
| headers          | Request metadata               |
| body             | Data being submitted           |
| JSON.stringify() | Converts object into JSON text |
| response.json()  | Reads and parses response body |

## 22.8 PUT Request

Commonly used to replace a resource representation.

```javascript
async function updateProduct(id) {
    const response = await fetch(`/api/products/${id}`, {
        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: "Gaming Laptop",
            price: 65000,
            category: "Electronics"
        })
    });

    if (!response.ok) {
        throw new Error("Update failed");
    }

    return response.json();
}
```

## 22.9 PATCH Request

Used for partial updates.

```javascript
async function updatePrice(id, price) {
    const response = await fetch(`/api/products/${id}`, {
        method: "PATCH",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({ price })
    });

    if (!response.ok) {
        throw new Error("Price update failed");
    }

    return response.json();
}
```

### PUT vs PATCH

| PUT                                        | PATCH                         |
| ------------------------------------------ | ----------------------------- |
| Typically replaces resource representation | Modifies selected parts       |
| Usually sends complete representation      | Often sends selected fields   |
| Defined as idempotent                      | Not necessarily idempotent    |
| Example: replace product                   | Example: update product price |

## 22.10 DELETE Request

Used to remove resources.

```javascript
async function deleteProduct(id) {
    const response = await fetch(`/api/products/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }

    console.log("Product deleted");
}
```

A successful DELETE request may return `204 No Content`. Do not automatically call `response.json()` when there is no response body.

## 22.11 HTTP Headers

Headers provide additional information about HTTP requests and responses.

```javascript
const response = await fetch("/api/profile", {
    headers: {
        "Accept": "application/json",
        "Authorization": `Bearer ${token}`
    }
});
```

| Header        | Purpose                              |
| ------------- | ------------------------------------ |
| Content-Type  | Format of the transmitted body       |
| Accept        | Preferred response format            |
| Authorization | Authentication credentials           |
| Cache-Control | Caching instructions                 |
| Origin        | Request origin information           |
| Cookie        | Applicable browser cookies           |
| Set-Cookie    | Server instructions to store cookies |

Browsers control certain headers, including `Cookie` and `Origin`. Frontend JavaScript cannot freely set every HTTP header.

## 22.12 Request Body

A request body contains data submitted to a server.

### JSON body

```javascript
fetch("/api/users", {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        name: "Suman"
    })
});
```

### FormData body

```javascript
const formData = new FormData();

formData.append("name", "Suman");
formData.append("photo", selectedFile);

fetch("/api/profile", {
    method: "POST",
    body: formData
});
```

### URL-encoded body

```javascript
const data = new URLSearchParams({
    username: "developer",
    action: "subscribe"
});

fetch("/api/form", {
    method: "POST",
    body: data
});
```

## 22.13 Response Object

```javascript
const response = await fetch("/api/products");

console.log(response.status);
console.log(response.ok);
console.log(response.statusText);
console.log(response.headers);
console.log(response.url);
```

### Reading response bodies

| Method          | Returns           |
| --------------- | ----------------- |
| `json()`        | Parsed JSON value |
| `text()`        | String            |
| `blob()`        | Blob object       |
| `arrayBuffer()` | Binary data       |
| `formData()`    | FormData object   |

A response body is normally consumed once. Use `response.clone()` when there is a legitimate need to consume a separate copy.

## 22.14 HTTP Status Codes

## 1xx

Informational

100 Continue

## 2xx

Successful

200 OK · 201 Created · 204 No Content

## 3xx

Redirection

301 Moved Permanently · 304 Not Modified

## 4xx

Client errors

400 Bad Request · 401 Unauthorized · 404 Not Found

## 5xx

Server errors

500 Internal Server Error · 503 Service Unavailable

### Important status codes for MERN development

| Code | Meaning                             |
| ---- | ----------------------------------- |
| 200  | Request successful                  |
| 201  | Resource created                    |
| 204  | Successful, no response body        |
| 400  | Invalid request                     |
| 401  | Authentication required or invalid  |
| 403  | Access forbidden                    |
| 404  | Resource not found                  |
| 405  | Method not allowed                  |
| 409  | Resource conflict                   |
| 422  | Request content cannot be processed |
| 429  | Too many requests                   |
| 500  | Internal server error               |
| 502  | Bad gateway                         |
| 503  | Service unavailable                 |
| 504  | Gateway timeout                     |

## 22.15 API Error Handling

One of the most important Fetch concepts is that HTTP errors such as 404 and 500 do not automatically reject the Fetch Promise.

### Incorrect approach

```javascript
try {
    const response = await fetch("/api/products");

    const data = await response.json();

    console.log(data);

} catch (error) {
    console.error(error);
}
```

The code may treat an HTTP error response as successful.

### Correct approach

```javascript
async function getProducts() {
    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error(
                `Request failed: ${response.status}`
            );
        }

        return await response.json();

    } catch (error) {
        console.error(error.message);

        throw error;
    }
}
```

### Static example: HTTP response simulator

Simulate HTTP response

| Fetch Promise      | Fulfilled        |
| ------------------ | ---------------- |
| response.ok        | true             |
| Application action | Process response |

## 22.16 Query Parameters

Query parameters allow clients to specify filtering, searching, sorting and pagination options.

Example:

```plaintext
/api/products?category=electronics&page=2&limit=10
```

### Creating query parameters

```javascript
const params = new URLSearchParams({
    search: "laptop",
    category: "electronics",
    page: "2",
    limit: "10",
    sort: "price"
});

const response = await fetch(
    `/api/products?${params.toString()}`
);
```

### Express backend

```javascript
app.get("/api/products", (req, res) => {
    const { search, category, page, limit } = req.query;

    // Validate parameters and query the database.

    res.json({
        search,
        category,
        page,
        limit
    });
});
```

### Route parameters vs query parameters

| Route parameters            | Query parameters                  |
| --------------------------- | --------------------------------- |
| `/api/products/101`         | `/api/products?page=2`            |
| Identify specific resources | Specify optional request criteria |
| Express `req.params`        | Express `req.query`               |

## 22.17 AbortController

AbortController allows applications to cancel supported asynchronous operations, including Fetch requests.

```javascript
const controller = new AbortController();

fetch("/api/products", {
    signal: controller.signal
})
    .then(response => response.json())
    .then(console.log)
    .catch(error => {
        if (error.name === "AbortError") {
            console.log("Request cancelled");
        } else {
            console.error(error);
        }
    });

// Cancel the request
controller.abort();
```

### Request timeout example

```javascript
async function fetchWithTimeout(url, timeout = 5000) {
    const controller = new AbortController();

    const timer = setTimeout(() => {
        controller.abort();
    }, timeout);

    try {
        const response = await fetch(url, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        return await response.json();

    } finally {
        clearTimeout(timer);
    }
}
```

### React useEffect cleanup

```javascript
useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
        try {
            const response = await fetch("/api/products", {
                signal: controller.signal
            });

            if (!response.ok) {
                throw new Error("Request failed");
            }

            const data = await response.json();

            if (!controller.signal.aborted) {
                setProducts(data);
            }

        } catch (error) {
            if (!controller.signal.aborted) {
                setError(error.message);
            }
        }
    }

    loadProducts();

    return () => controller.abort();

}, []);
```

This is useful when components unmount or when users rapidly change search parameters.

Cancelling a client request does not guarantee that a server operation already started will be reversed.

## 22.18 CORS

CORS stands for **Cross-Origin Resource Sharing**.

It is an HTTP-header-based mechanism that allows servers to specify which origins browsers may permit to access cross-origin responses.

An origin consists of:

- Protocol.
- Host.
- Port.

For example:

```plaintext
Frontend: http://localhost:5173
Backend:  http://localhost:8000
```

These are different origins because their ports differ.

### CORS architecture

Example of a cross-origin request that requires a successful preflight.

### Configuring CORS in Express

Install:

```bash
npm install cors
```

Configure:

```javascript
import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
```

### Production configuration

```javascript
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
```

Frontend:

```javascript
fetch("https://api.example.com/profile", {
    credentials: "include"
});
```

### Common CORS mistakes

| Mistake                          | Solution                                   |
| -------------------------------- | ------------------------------------------ |
| Incorrect frontend origin        | Configure exact origin                     |
| Missing CORS middleware          | Register middleware before relevant routes |
| Wildcard origin with credentials | Use an explicit allowed origin             |
| Using `mode: "no-cors"` as a fix | Configure the backend correctly            |
| Treating CORS as authentication  | Implement server-side authentication       |
| Ignoring cookie restrictions     | Configure cookie attributes appropriately  |

CORS is enforced by browsers. An API working in Postman does not necessarily mean that browser CORS configuration is correct.

## 22.19 REST API

REST stands for **Representational State Transfer**.

REST is an architectural style for designing networked applications.

### Important REST principles

- Client-server separation.
- Stateless requests.
- Cacheable responses where appropriate.
- Uniform interface.
- Layered architecture.
- Optional code-on-demand.

### REST API naming conventions

Recommended:

```plaintext
GET    /api/users
GET    /api/users/101
POST   /api/users
PATCH  /api/users/101
DELETE /api/users/101
```

Less conventional for resource-oriented REST APIs:

```plaintext
/getAllUsers
/createNewUser
/deleteUserById
```

Use resource-oriented URLs and meaningful HTTP methods and status codes.

## 22.20 Creating a Reusable API Utility

Instead of repeating Fetch logic throughout your project, create a reusable utility.

**api.js**

```javascript
const BASE_URL = "/api";

export async function apiRequest(endpoint, options = {}) {
    const headers = new Headers(options.headers);

    headers.set("Accept", "application/json");

    if (typeof options.body === "string" &&
        !headers.has("Content-Type")) {

        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(
        `${BASE_URL}${endpoint}`,
        {
            ...options,
            headers,
            credentials: options.credentials ?? "same-origin"
        }
    );

    const text = await response.text();

    const contentType =
        response.headers.get("content-type") ?? "";

    const data = text && contentType.includes("application/json")
        ? JSON.parse(text)
        : text || null;

    if (!response.ok) {
        const error = new Error(
            data?.message || `HTTP ${response.status}`
        );

        error.status = response.status;

        throw error;
    }

    return data;
}
```

**productService.js**

```javascript
import { apiRequest } from "./api.js";

export function getProducts() {
    return apiRequest("/products");
}

export function getProduct(id) {
    return apiRequest(`/products/${id}`);
}

export function createProduct(product) {
    return apiRequest("/products", {
        method: "POST",
        body: JSON.stringify(product)
    });
}

export function updateProduct(id, product) {
    return apiRequest(`/products/${id}`, {
        method: "PATCH",
        body: JSON.stringify(product)
    });
}

export function deleteProduct(id) {
    return apiRequest(`/products/${id}`, {
        method: "DELETE"
    });
}
```

This structure separates API communication from user interface components, making applications easier to maintain.
