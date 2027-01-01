---
{
  "schemaVersion": 1,
  "id": "javascript-part-6-advanced-javascript-project-and-practice-complete-practice",
  "slug": "complete-practice",
  "title": "Part 6: Development Project and Practice",
  "order": 1,
  "published": true,
  "contentStatus": "published",
  "role": "lesson",
  "tags": [
    "JavaScript",
    "Part 6",
    "Practice"
  ]
}
---
# Part 6: Practical Development Project

## Object-Oriented Shopping Cart Management System

This project combines classes, private fields, getters, factory-style object creation, functional programming, immutability and custom error handling.

### Project architecture

```plaintext
shopping-cart/
├── models/
│   └── Product.js
├── services/
│   └── Cart.js
├── errors/
│   └── ValidationError.js
├── utils/
│   └── pricing.js
└── main.js
```

### Step 1: Custom error

**errors/ValidationError.js**

```javascript
export class ValidationError extends Error {
    constructor(message) {
        super(message);

        this.name = "ValidationError";
    }
}
```

### Step 2: Product model

**models/Product.js**

```javascript
import { ValidationError }
    from "../errors/ValidationError.js";

export class Product {
    constructor(id, name, price) {
        if (
            !name ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            throw new ValidationError(
                "Invalid product details"
            );
        }

        this.id = id;
        this.name = name;
        this.price = price;

        Object.freeze(this);
    }
}
```

### Step 3: Pricing utilities

**utils/pricing.js**

```javascript
export const calculateSubtotal = items =>
    items.reduce(
        (total, item) =>
            total +
            item.product.price * item.quantity,
        0
    );

export const applyDiscount = percentage => amount =>
    amount * (1 - percentage / 100);

export const applyTax = percentage => amount =>
    amount * (1 + percentage / 100);

export const pipe = (...functions) => value =>
    functions.reduce(
        (result, fn) => fn(result),
        value
    );
```

### Step 4: Cart service

**services/Cart.js**

```javascript
import { calculateSubtotal }
    from "../utils/pricing.js";

import { ValidationError }
    from "../errors/ValidationError.js";

export class Cart {
    #items = [];

    addProduct(product, quantity = 1) {
        if (
            !Number.isInteger(quantity) ||
            quantity <= 0
        ) {
            throw new ValidationError(
                "Invalid quantity"
            );
        }

        const existing = this.#items.find(
            item => item.product.id === product.id
        );

        if (existing) {
            this.#items = this.#items.map(item =>
                item.product.id === product.id
                    ? {
                        ...item,
                        quantity: item.quantity + quantity
                    }
                    : item
            );

        } else {
            this.#items = [
                ...this.#items,
                { product, quantity }
            ];
        }
    }

    removeProduct(id) {
        this.#items = this.#items.filter(
            item => item.product.id !== id
        );
    }

    get items() {
        return this.#items.map(item => ({
            ...item
        }));
    }

    get subtotal() {
        return calculateSubtotal(this.#items);
    }

    get totalQuantity() {
        return this.#items.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }

    clear() {
        this.#items = [];
    }
}
```

### Step 5: Main application

**main.js**

```javascript
import { Product } from "./models/Product.js";

import { Cart } from "./services/Cart.js";

import {
    applyDiscount,
    applyTax,
    pipe
} from "./utils/pricing.js";

try {
    const laptop = new Product(
        1,
        "Laptop",
        50000
    );

    const mouse = new Product(
        2,
        "Mouse",
        500
    );

    const cart = new Cart();

    cart.addProduct(laptop);
    cart.addProduct(mouse, 2);

    const calculateTotal = pipe(
        applyDiscount(10),
        applyTax(18)
    );

    console.table(cart.items);

    console.log("Quantity:", cart.totalQuantity);

    console.log("Subtotal:", cart.subtotal);

    console.log(
        "Final total:",
        calculateTotal(cart.subtotal)
    );

} catch (error) {
    console.error(error.message);
}
```

### Expected output

```plaintext
Quantity: 3
Subtotal: 51000
Final total: 54162
```

To run using Node.js, initialize the project and enable ES modules:

```bash
npm init -y
npm pkg set type=module
node main.js
```

### Static example: project demonstration

## Shopping cart

3 items

**Laptop**

₹50,000

1

**Mouse**

₹500

2

**Keyboard**

₹1,500

0

**Monitor**

₹12,000

0

Discount10%

Example tax rate18%

Subtotal

₹51,000

Discount

−₹5,100

Tax

₹8,262

Final total

# ₹54,162

Clear cartLocal educational demonstration of the shopping cart logic. No purchases or real transactions are made.

### Concepts used in this project

| Concept         | Implementation             |
| --------------- | -------------------------- |
| Classes         | Product and Cart           |
| Encapsulation   | Private cart items         |
| Abstraction     | Public cart methods        |
| Getters         | Subtotal and quantity      |
| Currying        | Discount and tax utilities |
| Composition     | Pricing pipeline           |
| Immutability    | Cart updates               |
| Pure functions  | Price calculations         |
| Object.freeze() | Product protection         |
| Custom errors   | ValidationError            |
| ES modules      | Separate project files     |
| Error handling  | try/catch                  |

This is an educational, in-memory project rather than a production e-commerce system. A real application would also require server-side pricing validation, authentication, persistent storage and reliable monetary rounding.

# Part 6: Common Mistakes and Best Practices

| Common mistake                         | Recommended approach                           |
| -------------------------------------- | ---------------------------------------------- |
| Unnecessary global variables           | Use lexical scope and closures                 |
| Directly modifying React state         | Use immutable updates                          |
| Memoizing every function               | Memoize expensive calculations when beneficial |
| Excessive inheritance                  | Prefer composition where appropriate           |
| Exposing internal class state          | Use private fields and controlled methods      |
| Creating duplicate constructor methods | Share methods through prototypes               |
| Forgetting `super()`                   | Initialize parent before accessing `this`      |
| Assuming spread creates a deep copy    | Copy nested objects appropriately              |
| Assuming Object.freeze() is recursive  | Freeze nested objects when necessary           |
| Modifying built-in prototypes          | Avoid global prototype modifications           |
| Throwing plain strings                 | Throw Error objects                            |
| Empty catch blocks                     | Handle or propagate errors                     |
| Ignoring rejected Promises             | Implement async error handling                 |
| Returning sensitive stack traces       | Return safe production error messages          |
| Debugging only with console.log()      | Use breakpoints and Network tools              |

# Part 6: Practice Exercises

## Practice tracker

Practice checklist: 49 items (static reference).
**Chapter 24 — Closures and Functional Programming**

Create a private counter using closures.

Build a bank account using encapsulation.

Create a reusable user factory.

Implement a higher-order calculator.

Create a compose() function.

Create a pipe() function.

Implement curried addition.

Build a curried discount calculator.

Implement partial application.

Create a memoization utility.

Perform immutable nested object updates.

Build a functional shopping cart calculator.

**Chapter 25 — Object-Oriented JavaScript**

Create objects using constructor functions.

Create a Student class.

Build a Product class with getters.

Implement static utility methods.

Validate properties using setters.

Create User, Admin and Student classes.

Practice extends and super.

Implement a private bank balance.

Create a polymorphic payment interface.

Build an abstracted API service.

Implement composition using reusable objects.

Build an object-oriented library management system.

**Chapter 26 — Prototypes and Advanced Objects**

Inspect an object's prototype.

Trace a prototype chain.

Share methods using prototypes.

Implement Object.create() inheritance.

Compare object references.

Create shallow and deep copies.

Define read-only properties.

Create non-enumerable properties.

Implement a validation Proxy.

Practice Reflect methods.

Compare freeze(), seal() and preventExtensions().

**Chapter 27 — Error Handling and Debugging**

Demonstrate SyntaxError, ReferenceError and TypeError.

Handle invalid JSON.

Create a custom ValidationError.

Implement an API error class.

Handle asynchronous Promise rejections.

Create Express error middleware.

Implement a reusable async handler.

Practice Chrome DevTools console methods.

Debug a function using breakpoints.

Use conditional breakpoints.

Inspect API request payloads.

Debug authentication errors.

Debug CORS errors.

Analyze slow API requests.


# Importance for MERN Stack Development

| Topic                          | Learning priority |
| ------------------------------ | ----------------- |
| Closures                       | Essential         |
| Higher-order functions         | Essential         |
| Immutability                   | Essential         |
| Pure functions                 | Essential         |
| Async error handling           | Essential         |
| API debugging                  | Essential         |
| Chrome DevTools                | Essential         |
| Express error middleware       | Essential         |
| Function composition           | High              |
| Encapsulation and abstraction  | High              |
| Classes and OOP                | High              |
| Prototypes and prototype chain | High              |
| Custom errors                  | High              |
| Memoization                    | High              |
| Currying                       | Intermediate      |
| Partial application            | Intermediate      |
| Property descriptors           | Advanced          |
| Proxy and Reflect              | Advanced          |

For your MERN development goals, prioritize closures, immutable React state updates, functional programming, API debugging and Express error handling before spending too much time on advanced metaprogramming.

# Complete JavaScript Syllabus Progress

Parts covered

# 6 / 8

Chapters covered

# 27 / 35

Syllabus covered

# 77.1%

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

Covered

Part 7: Professional JavaScript Development

Pending

Part 8: Development Projects

Pending

Progress represents syllabus coverage, not assessed mastery.

# Next: Part 7 — Professional JavaScript Development

| Chapter | Topics                                                                                         |
| ------- | ---------------------------------------------------------------------------------------------- |
| 28      | Node.js fundamentals, runtime, Buffer, EventEmitter, process and modules                       |
| 29      | NPM, package.json, Vite, Babel, Webpack, ESLint and Prettier                                   |
| 30      | Performance optimization, garbage collection, memory leaks, debouncing, throttling and caching |
| 31      | JavaScript security, XSS, CSRF, cookies, tokens, CSP and secure APIs                           |
| 32      | Unit testing, integration testing, Jest, Vitest, mocking and Playwright                        |

**Remaining syllabus: 2 parts and 8 chapters.**
