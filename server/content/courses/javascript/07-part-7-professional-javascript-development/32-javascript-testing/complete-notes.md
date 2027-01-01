---
{
  "schemaVersion": 1,
  "id": "javascript-part-7-professional-javascript-javascript-testing-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 32: JavaScript Testing — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 7",
    "Chapter 32"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 32: JavaScript Testing",
  "difficulty": "advanced",
  "estimatedMinutes": 30
}
---
# Chapter 32: JavaScript Testing

## 32.1 Introduction to Testing

Software testing verifies whether an application behaves as expected.

Testing helps developers detect bugs, prevent regressions, refactor confidently and maintain application reliability.

## 32.2 Types of Testing

The traditional testing pyramid encourages many focused tests and fewer expensive end-to-end tests. The appropriate balance varies by application.

| Test type   | Purpose                      | Example                  |
| ----------- | ---------------------------- | ------------------------ |
| Unit        | Test individual functions    | Discount calculation     |
| Integration | Test cooperating components  | Express API and database |
| End-to-end  | Test complete user workflows | Login and checkout       |

## 32.3 Unit Testing

Unit testing verifies small, isolated units of application behaviour.

### Function to test

**math.js**

```javascript
export function add(a, b) {
    return a + b;
}
```

### Test file

**math.test.js**

```javascript
import { test, expect } from "vitest";

import { add } from "./math.js";

test("adds two numbers", () => {
    expect(add(10, 20)).toBe(30);
});
```

## 32.4 Jest

Jest is a JavaScript testing framework supporting assertions, mocking, test suites and coverage reporting.

Install:

```bash
npm install -D jest
```

CommonJS example:

```javascript
function multiply(a, b) {
    return a * b;
}

test("multiplies two numbers", () => {
    expect(multiply(5, 4)).toBe(20);
});
```

Run:

```bash
npx jest
```

Jest can require additional configuration depending on the project's module system, JSX and transformation requirements.

## 32.5 Vitest

Vitest is a modern testing framework that integrates conveniently with Vite-based applications.

Install:

```bash
npm install -D vitest
```

**package.json**

```json
{
    "scripts": {
        "test": "vitest",
        "test:run": "vitest run"
    }
}
```

### Example

```javascript
import { describe, it, expect } from "vitest";

describe("Calculator", () => {
    it("adds numbers", () => {
        expect(10 + 20).toBe(30);
    });

    it("subtracts numbers", () => {
        expect(20 - 10).toBe(10);
    });
});
```

### Jest vs Vitest

| Jest                                     | Vitest                           |
| ---------------------------------------- | -------------------------------- |
| Established testing ecosystem            | Modern Vite integration          |
| Extensive mocking support                | Extensive mocking support        |
| Widely used in existing projects         | Convenient for Vite applications |
| May require transformation configuration | Can reuse Vite configuration     |

For a new React and Vite project, Vitest is a convenient choice.

## 32.6 Assertions

Assertions compare actual behaviour with expected behaviour.

```javascript
expect(10 + 20).toBe(30);

expect([1, 2, 3]).toEqual([1, 2, 3]);

expect("JavaScript").toContain("Script");

expect(true).toBeTruthy();

expect(null).toBeNull();
```

### Common assertions

| Matcher          | Purpose                             |
| ---------------- | ----------------------------------- |
| `toBe()`         | Exact value or reference comparison |
| `toEqual()`      | Structural equality                 |
| `toContain()`    | Check collection or string content  |
| `toHaveLength()` | Check length                        |
| `toBeTruthy()`   | Check truthiness                    |
| `toBeFalsy()`    | Check falsiness                     |
| `toBeNull()`     | Check null                          |
| `toBeDefined()`  | Check defined value                 |
| `toThrow()`      | Check thrown error                  |
| `toBeCloseTo()`  | Compare floating-point numbers      |

### Testing errors

```javascript
function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero");
    }

    return a / b;
}

test("rejects division by zero", () => {
    expect(() => divide(10, 0))
        .toThrow("Division by zero");
});
```

## 32.7 Test Suites

A test suite groups related test cases.

```javascript
import {
    describe,
    it,
    expect
} from "vitest";

describe("Shopping cart", () => {
    it("calculates subtotal", () => {
        expect(500 * 2).toBe(1000);
    });

    it("applies discount", () => {
        expect(1000 * 0.9).toBe(900);
    });

    it("calculates tax", () => {
        expect(1000 * 1.18).toBeCloseTo(1180);
    });
});
```

### Arrange, Act, Assert pattern

```javascript
test("calculates product total", () => {
    // Arrange
    const price = 500;
    const quantity = 3;

    // Act
    const total = price * quantity;

    // Assert
    expect(total).toBe(1500);
});
```

**Arrange**Prepare inputs

**Act**Execute behaviour

**Assert**Verify result

### Lifecycle hooks

```javascript
beforeEach(() => {
    // Prepare test data
});

afterEach(() => {
    // Clean up resources
});

beforeAll(() => {
    // One-time setup
});

afterAll(() => {
    // One-time cleanup
});
```

## 32.8 Mocking

Mocking replaces a real dependency with a controlled substitute during testing.

For example, you may want to test a service without sending an actual email or accessing a production database.

```javascript
import { vi, expect, test } from "vitest";

test("sends notification", () => {
    const sendEmail = vi.fn();

    sendEmail("user@example.com");

    expect(sendEmail)
        .toHaveBeenCalledWith("user@example.com");
});
```

### Mocking a return value

```javascript
const getUser = vi.fn().mockReturnValue({
    id: 1,
    name: "Suman"
});

console.log(getUser());
```

Output:

```javascript
{
    id: 1,
    name: "Suman"
}
```

### Mocking asynchronous functions

```javascript
const getProducts = vi.fn().mockResolvedValue([
    { id: 1, name: "Laptop" }
]);
```

## 32.9 Spying

A spy observes how an existing function is called.

```javascript
import { vi, test, expect } from "vitest";

test("calls logger", () => {
    const logger = {
        log(message) {
            return message;
        }
    };

    const spy = vi.spyOn(logger, "log");

    logger.log("Hello");

    expect(spy).toHaveBeenCalledTimes(1);

    expect(spy).toHaveBeenCalledWith("Hello");

    spy.mockRestore();
});
```

| Mock                             | Spy                               |
| -------------------------------- | --------------------------------- |
| Can replace implementation       | Observes an existing function     |
| Controls returned values         | Can preserve original behaviour   |
| Useful for external dependencies | Useful for verifying interactions |

## 32.10 Testing Asynchronous JavaScript

```javascript
async function getUser() {
    return {
        name: "Suman"
    };
}

test("returns user data", async () => {
    const user = await getUser();

    expect(user.name).toBe("Suman");
});
```

### Testing rejected Promises

```javascript
async function login() {
    throw new Error("Invalid credentials");
}

test("rejects invalid login", async () => {
    await expect(login())
        .rejects
        .toThrow("Invalid credentials");
});
```

Always return or await asynchronous assertions so the test runner knows when the test has completed.

## 32.11 API and Integration Testing

Supertest is commonly used to test HTTP applications such as Express APIs.

Install:

```bash
npm install -D supertest vitest
```

**app.js**

```javascript
import express from "express";

const app = express();

app.use(express.json());

app.get("/api/products", (req, res) => {
    res.status(200).json([
        {
            id: 1,
            name: "Laptop"
        }
    ]);
});

export default app;
```

**app.test.js**

```javascript
import request from "supertest";

import { test, expect } from "vitest";

import app from "./app.js";

test("GET /api/products returns products", async () => {
    const response = await request(app)
        .get("/api/products");

    expect(response.status).toBe(200);

    expect(response.body).toEqual([
        {
            id: 1,
            name: "Laptop"
        }
    ]);
});
```

For database integration tests, use an isolated test database rather than your production database.

## 32.12 End-to-End Testing with Playwright

Playwright automates browser interactions to test complete user workflows.

Install:

```bash
npm init playwright@latest
```

### Example login test

```javascript
import { test, expect } from "@playwright/test";

test("user can log in", async ({ page }) => {
    await page.goto("http://localhost:5173/login");

    await page.getByLabel("Email")
        .fill("test@example.com");

    await page.getByLabel("Password")
        .fill("test-password");

    await page.getByRole("button", {
        name: "Login"
    }).click();

    await expect(page).toHaveURL(/dashboard/);
});
```

This example assumes a running application and a configured test account.

Run tests:

```bash
npx playwright test
```

Run with visible browser:

```bash
npx playwright test --headed
```

Open test UI:

```bash
npx playwright test --ui
```

## 32.13 Test Coverage

Code coverage measures how much application code is executed by tests.

| Coverage type      | Meaning                    |
| ------------------ | -------------------------- |
| Statement coverage | Executed statements        |
| Branch coverage    | Executed decision branches |
| Function coverage  | Executed functions         |
| Line coverage      | Executed source lines      |

Install Vitest coverage support:

```bash
npm install -D @vitest/coverage-v8
```

Run:

```bash
npx vitest run --coverage
```

### Example coverage report

Illustrative test coverage

Statements

92%

Branches

78%

Functions

95%

Lines

91%

High coverage does not automatically mean high-quality tests. Assertions must verify meaningful behaviour and edge cases.

## 32.14 Debugging Failed Tests

Consider the following function:

```javascript
function calculateDiscount(price, discount) {
    return price - discount;
}
```

Test:

```javascript
expect(calculateDiscount(1000, 20))
    .toBe(800);
```

Actual result:

```plaintext
980
```

The function subtracts a fixed amount instead of a percentage.

Correct implementation:

```javascript
function calculateDiscount(price, discount) {
    return price - price * discount / 100;
}
```

### Static example: test runner

**Discount calculator test suite**

Buggy codeFixed code

return price - discount;

Run tests
