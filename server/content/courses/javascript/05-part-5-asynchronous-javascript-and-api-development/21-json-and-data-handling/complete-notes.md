---
{
  "schemaVersion": 1,
  "id": "javascript-part-5-async-and-apis-json-and-data-handling-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 21: JSON and Data Handling — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 5",
    "Chapter 21"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 21: JSON and Data Handling",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 21: JSON and API Data Processing

## 21.1 What is JSON?

JSON stands for **JavaScript Object Notation**.

It is a lightweight, language-independent text format used to exchange structured data between applications.

JSON is commonly used for frontend-backend communication, REST APIs, configuration files and data serialization.

### Example JSON

```json
{
    "id": 101,
    "name": "Suman",
    "email": "user@example.com",
    "isActive": true,
    "skills": ["JavaScript", "React", "Node.js"]
}
```

## 21.2 JSON Syntax Rules

| Supported      | Not supported directly |
| -------------- | ---------------------- |
| Strings        | Functions              |
| Numbers        | undefined              |
| Boolean values | Symbol                 |
| null           | BigInt                 |
| Objects        | Comments               |
| Arrays         | Trailing commas        |

JSON object keys and string values must use double quotes.

### Valid JSON

```json
{
    "name": "JavaScript",
    "price": 500,
    "available": true
}
```

### Invalid JSON

```javascript
{
    name: 'JavaScript',
    price: 500,
}
```

The second example may resemble a valid JavaScript object literal, but it is not valid JSON.

## 21.3 JSON vs JavaScript Object

| JavaScript object                  | JSON                       |
| ---------------------------------- | -------------------------- |
| In-memory JavaScript value         | Text format                |
| Can contain methods                | Cannot contain methods     |
| Keys can be unquoted in some cases | Keys require double quotes |
| Can contain undefined              | Does not support undefined |
| Supports object references         | Represents serialized data |

## 21.4 JSON Objects and Arrays

### JSON object

```json
{
    "id": 1,
    "name": "Laptop",
    "price": 50000
}
```

### JSON array

```json
[
    {
        "id": 1,
        "name": "Laptop"
    },
    {
        "id": 2,
        "name": "Mouse"
    }
]
```

### Nested JSON

```json
{
    "user": {
        "id": 101,
        "name": "Suman",
        "address": {
            "city": "Kolkata",
            "country": "India"
        },
        "skills": [
            "JavaScript",
            "React"
        ]
    }
}
```

After parsing this JSON, access nested values using:

```javascript
console.log(data.user.name);

console.log(data.user.address.city);

console.log(data.user.skills[0]);
```

Output:

```plaintext
Suman
Kolkata
JavaScript
```

## 21.5 JSON.stringify()

Converts a JavaScript value into JSON text when supported.

```javascript
const user = {
    name: "Suman",
    age: 22
};

const json = JSON.stringify(user);

console.log(json);
console.log(typeof json);
```

Output:

```plaintext
{"name":"Suman","age":22}
string
```

### Formatting JSON

```javascript
console.log(JSON.stringify(user, null, 2));
```

Output:

```json
{
  "name": "Suman",
  "age": 22
}
```

### Selecting properties

```javascript
const user = {
    name: "Suman",
    email: "user@example.com",
    role: "developer"
};

const json = JSON.stringify(user, [
    "name",
    "role"
]);

console.log(json);
```

Output:

```json
{"name":"Suman","role":"developer"}
```

### Serialization limitations

```javascript
const data = {
    name: "JavaScript",
    value: undefined,
    greet() {},
    number: NaN
};

console.log(JSON.stringify(data));
```

Output:

```json
{"name":"JavaScript","number":null}
```

Circular references and ordinary BigInt values can cause `JSON.stringify()` to throw an error.

## 21.6 JSON.parse()

Converts valid JSON text into a JavaScript value.

```javascript
const json = '{"name":"Suman","age":22}';

const user = JSON.parse(json);

console.log(user.name);
console.log(typeof user);
```

Output:

```plaintext
Suman
object
```

### Handling invalid JSON

```javascript
try {
    const data = JSON.parse("{invalid json}");

    console.log(data);

} catch (error) {
    console.log("Invalid JSON format");
}
```

### Static example: JSON parser

JSON input

{"name":"Suman","skills":["JavaScript","React"],"active":true}

Valid JSON

Format JSON

Parsed JavaScript value

{\
 "name": "Suman",\
 "skills": [\
   "JavaScript",\
   "React"\
 ],\
 "active": true\
}

Type: object

## 21.7 JSON Data Exchange

In Express:

```javascript
app.use(express.json());
```

This middleware parses supported incoming JSON request bodies and makes the parsed value available through `req.body`.

Sending a JSON response:

```javascript
app.get("/api/user", (req, res) => {
    res.json({
        success: true,
        user: {
            id: 101,
            name: "Suman"
        }
    });
});
```

## 21.8 Understanding API Responses

A common API response structure is:

```json
{
    "success": true,
    "message": "Products retrieved successfully",
    "data": [
        {
            "id": 1,
            "name": "Laptop",
            "price": 50000
        },
        {
            "id": 2,
            "name": "Mouse",
            "price": 500
        }
    ],
    "pagination": {
        "page": 1,
        "limit": 10,
        "total": 2
    }
}
```

Accessing response information:

```javascript
console.log(response.success);

console.log(response.data[0].name);

console.log(response.pagination.total);
```

Output:

```plaintext
true
Laptop
2
```

There is no universal requirement for APIs to use this exact response structure.

## 21.9 Transforming API Data

Suppose an API returns the following products:

```javascript
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1500 },
    { id: 4, name: "Monitor", price: 12000 }
];
```

### Using map()

```javascript
const names = products.map(product => product.name);

console.log(names);
```

Output:

```plaintext
["Laptop", "Mouse", "Keyboard", "Monitor"]
```

### Using filter()

```javascript
const affordable = products.filter(
    product => product.price <= 10000
);
```

Result: Mouse and Keyboard.

### Using reduce()

```javascript
const total = products.reduce(
    (sum, product) => sum + product.price,
    0
);

console.log(total);
```

Output:

```plaintext
64000
```

### Combining methods

```javascript
const result = products
    .filter(product => product.price <= 15000)
    .sort((a, b) => a.price - b.price)
    .map(product => ({
        name: product.name,
        price: `₹${product.price}`
    }));

console.log(result);
```

Output:

```javascript
[
    { name: "Mouse", price: "₹500" },
    { name: "Keyboard", price: "₹1500" },
    { name: "Monitor", price: "₹12000" }
]
```

### Static example: API data processing

**Product API response processor**

Maximum price

₹30,000

Category

AllComputersAccessories

Sort by price

Low to highHigh to low

5 of 6 products

Mouse

Accessories

**₹500**

Keyboard

Accessories

**₹1,500**

Headphones

Accessories

**₹2,500**

Monitor

Computers

**₹12,000**

Tablet

Computers

**₹25,000**



reduce() — total price

# ₹41,500

Sample API data processed using filter(), sort() and reduce().
