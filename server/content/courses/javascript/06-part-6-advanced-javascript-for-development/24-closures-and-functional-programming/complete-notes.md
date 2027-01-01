---
{
  "schemaVersion": 1,
  "id": "javascript-part-6-advanced-javascript-closures-and-functional-programming-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 24: Closures and Functional Programming — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 6",
    "Chapter 24"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 24: Closures and Functional Programming",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# PART 6: Advanced JavaScript for Development

**Advanced Level | Chapters 24–27 | Frontend & Backend Development**

This part focuses on advanced JavaScript concepts, internal mechanisms, reusable programming patterns, object-oriented programming and professional debugging techniques.

These concepts will help you write cleaner, more scalable and maintainable applications using JavaScript, React, Node.js and Express.js.

| Chapter | Topics                                        |
| ------- | --------------------------------------------- |
| 24      | Advanced Functions and Functional Programming |
| 25      | Object-Oriented Programming (OOP)             |
| 26      | Prototypes and Advanced Objects               |
| 27      | Error Handling and Debugging                  |

# Chapter 24: Advanced Functions and Functional Programming

## 24.1 Closures

A closure is the combination of a function and its surrounding lexical environment. It allows a function to access variables from its outer scope even after the outer function has finished executing.

### Example

```javascript
function outer() {
    let name = "Suman";

    function inner() {
        console.log(name);
    }

    return inner;
}

const result = outer();

result();
```

Output:

```plaintext
Suman
```

### Internal working

**outer() — Lexical environment**

`name = "Suman"`

**inner()**

`console.log(name)`

`const result = outer()`

outer() finishes execution

**result()**

The returned function retains access to name.

Output: Suman

The outer function's execution context is removed from the call stack, but the lexical environment needed by the returned function remains accessible.

### Practical example: Counter

```javascript
function createCounter() {
    let count = 0;

    return function () {
        count++;

        return count;
    };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```

Output:

```plaintext
1
2
3
```

### Independent closures

```javascript
const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter2()); // 1
console.log(counter1()); // 3
```

Each invocation of `createCounter()` creates a separate lexical environment.

**Static example: closure demonstration**

counter1 environment

# 0

counter1()

counter2 environment

# 0

counter2()

Both functions maintain independent private state.

### Real-world applications

Closures are used in React hooks, event handlers, private variables, caching, memoization, function factories, middleware and callback functions.

## 24.2 Encapsulation Using Closures

Encapsulation means protecting internal data and exposing controlled methods for accessing or modifying it.

### Example: Bank account

```javascript
function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            if (Number.isFinite(amount) && amount > 0) {
                balance += amount;
            }
        },

        withdraw(amount) {
            if (
                Number.isFinite(amount) &&
                amount > 0 &&
                amount <= balance
            ) {
                balance -= amount;
            }
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount(5000);

account.deposit(2000);
account.withdraw(1000);

console.log(account.getBalance());
console.log(account.balance);
```

Output:

```plaintext
6000
undefined
```

The `balance` variable cannot be directly accessed as an object property. It is protected inside the closure.

Private variable — balance

# ₹5,000

Transaction amount

deposit()

withdraw()

Educational simulation of controlled access to private state.

## 24.3 Factory Functions

A factory function is a function that creates and returns an object without requiring the `new` keyword.

### Example

```javascript
function createUser(name, email, role = "student") {
    return {
        name,
        email,
        role,

        introduce() {
            return `I am ${name}, a ${role}`;
        }
    };
}

const user1 = createUser(
    "Suman",
    "user@example.com"
);

const user2 = createUser(
    "Rahul",
    "admin@example.com",
    "admin"
);

console.log(user1.introduce());
console.log(user2.introduce());
```

Output:

```plaintext
I am Suman, a student
I am Rahul, a admin
```

### Factory function for API configuration

```javascript
function createApiClient(baseURL) {
    return {
        async get(endpoint) {
            const response = await fetch(
                `${baseURL}${endpoint}`
            );

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            return response.json();
        }
    };
}

const api = createApiClient("/api");

const products = await api.get("/products");
```

This pattern allows developers to create reusable, independently configured API clients.

## 24.4 Higher-Order Functions

A higher-order function is a function that accepts another function as an argument, returns a function, or both.

### Accepting a function

```javascript
function calculate(a, b, operation) {
    return operation(a, b);
}

const add = (a, b) => a + b;
const multiply = (a, b) => a * b;

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, multiply));
```

Output:

```plaintext
15
50
```

### Returning a function

```javascript
function multiplier(number) {
    return value => value * number;
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(10));
console.log(triple(10));
```

Output:

```plaintext
20
30
```

### Built-in higher-order functions

| Function    | Purpose                           |
| ----------- | --------------------------------- |
| `map()`     | Transform elements                |
| `filter()`  | Select matching elements          |
| `reduce()`  | Accumulate a result               |
| `forEach()` | Execute a callback for elements   |
| `find()`    | Find the first matching element   |
| `some()`    | Check whether any element matches |
| `every()`   | Check whether all elements match  |

### Express middleware example

```javascript
function authorize(...allowedRoles) {
    return function (req, res, next) {
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        next();
    };
}

app.get(
    "/admin/dashboard",
    authenticate,
    authorize("admin"),
    dashboardController
);
```

The `authorize()` function returns middleware configured for specific roles. The example assumes authentication middleware has already verified the user's identity.

## 24.5 Function Composition

Function composition combines multiple functions so that the output of one becomes the input of another.

### Example

```javascript
const double = x => x * 2;
const addFive = x => x + 5;
const square = x => x * x;

const result = square(addFive(double(5)));

console.log(result);
```

Output:

```plaintext
225
```

Input

# 5

double()

# 10

addFive()

# 15

square()

# 225

### Creating a compose function

```javascript
const compose = (...functions) => value =>
    functions.reduceRight(
        (result, fn) => fn(result),
        value
    );

const calculate = compose(
    square,
    addFive,
    double
);

console.log(calculate(5)); // 225
```

### Creating a pipe function

```javascript
const pipe = (...functions) => value =>
    functions.reduce(
        (result, fn) => fn(result),
        value
    );

const calculate = pipe(
    double,
    addFive,
    square
);

console.log(calculate(5)); // 225
```

| compose()                      | pipe()                      |
| ------------------------------ | --------------------------- |
| Right-to-left execution        | Left-to-right execution     |
| Uses `reduceRight()`           | Uses `reduce()`             |
| Mathematical composition style | Sequential processing style |

### Practical example: Input normalization

```javascript
const trim = value => value.trim();

const lowercase = value => value.toLowerCase();

const normalizeEmail = pipe(trim, lowercase);

console.log(
    normalizeEmail("  USER@EXAMPLE.COM  ")
);
```

Output:

```plaintext
user@example.com
```

Normalization is not a replacement for input validation or security checks.

## 24.6 Currying

Currying transforms a function that accepts multiple arguments into a sequence of functions that each accept one argument.

### Normal function

```javascript
function add(a, b, c) {
    return a + b + c;
}

console.log(add(10, 20, 30));
```

### Curried function

```javascript
function add(a) {
    return function (b) {
        return function (c) {
            return a + b + c;
        };
    };
}

console.log(add(10)(20)(30));
```

Output:

```plaintext
60
```

### Arrow function syntax

```javascript
const add = a => b => c => a + b + c;

console.log(add(10)(20)(30));
```

### Internal working

**add(10)**

Closure remembers a = 10

**(20)**

Closure remembers a = 10, b = 20

**(30)**

Returns 10 + 20 + 30 = 60

### Practical example: Discount calculation

```javascript
const discount = percentage => price =>
    price - price * percentage / 100;

const studentDiscount = discount(20);
const premiumDiscount = discount(30);

console.log(studentDiscount(1000));
console.log(premiumDiscount(1000));
```

Output:

```plaintext
800
700
```

**Currying playground**

Product price

₹1000

Discount percentage20%

discount(20)(1000)

# ₹800

Savings: ₹200

## 24.7 Partial Application

Partial application creates a new function by fixing some arguments of an existing function.

```javascript
function multiply(a, b, c) {
    return a * b * c;
}

const multiplyByTwo = multiply.bind(null, 2);

console.log(multiplyByTwo(3, 4));
```

Output:

```plaintext
24
```

### Using closures

```javascript
const partial = (fn, ...fixedArgs) =>
    (...remainingArgs) =>
        fn(...fixedArgs, ...remainingArgs);

const add = (a, b, c) => a + b + c;

const addTen = partial(add, 10);

console.log(addTen(20, 30));
```

Output:

```plaintext
60
```

### Currying vs partial application

| Currying                                                | Partial application            |
| ------------------------------------------------------- | ------------------------------ |
| Converts a multi-argument function into unary functions | Fixes selected arguments       |
| `add(1)(2)(3)`                                          | `addOne(2, 3)`                 |
| Returns a sequence of functions                         | Returns a specialized function |

## 24.8 Memoization

Memoization is an optimization technique that caches previously calculated results to avoid repeating expensive calculations.

### Without memoization

```javascript
function square(number) {
    console.log("Calculating...");

    return number * number;
}

console.log(square(5));
console.log(square(5));
```

Output:

```plaintext
Calculating...
25
Calculating...
25
```

### With memoization

```javascript
function memoize(fn) {
    const cache = new Map();

    return function (value) {
        if (cache.has(value)) {
            console.log("From cache");

            return cache.get(value);
        }

        const result = fn(value);

        cache.set(value, result);

        return result;
    };
}

const square = memoize(number => {
    console.log("Calculating...");

    return number * number;
});

console.log(square(5));
console.log(square(5));
console.log(square(10));
```

Output:

```plaintext
Calculating...
25
From cache
25
Calculating...
100
```

### Static example: memoization simulator

Enter a number to calculate its square

Calculate

Cache hits

# 0

Calculations

# 0

**Cache memory**

Cache is empty

Clear cache

### Memoization in React

```javascript
const filteredProducts = useMemo(() => {
    return products.filter(product =>
        product.name.toLowerCase().includes(
            search.toLowerCase()
        )
    );
}, [products, search]);
```

React can reuse the calculated result when the dependencies remain unchanged.

Memoization is useful for expensive calculations, but unnecessary memoization increases complexity and memory usage. The simple JavaScript implementation above supports one argument and does not automatically evict old cache entries.

## 24.9 Immutability

Immutability means creating new values instead of modifying existing data directly.

### Mutable operation

```javascript
const user = {
    name: "Suman",
    age: 22
};

user.age = 23;
```

The original object is modified.

### Immutable operation

```javascript
const user = {
    name: "Suman",
    age: 22
};

const updatedUser = {
    ...user,
    age: 23
};

console.log(user.age);
console.log(updatedUser.age);
```

Output:

```plaintext
22
23
```

### Immutable array operations

```javascript
const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mouse" }
];

// Add
const added = [
    ...products,
    { id: 3, name: "Keyboard" }
];

// Remove
const removed = products.filter(
    product => product.id !== 1
);

// Update
const updated = products.map(product =>
    product.id === 2
        ? { ...product, name: "Gaming Mouse" }
        : product
);
```

### Mutable vs immutable methods

| Mutates original array | Returns a new array |
| ---------------------- | ------------------- |
| `push()`               | `concat()`          |
| `pop()`                | `slice()`           |
| `splice()`             | `toSpliced()`       |
| `sort()`               | `toSorted()`        |
| `reverse()`            | `toReversed()`      |
| Index assignment       | `with()`            |

### Nested object updates

```javascript
const user = {
    name: "Suman",
    address: {
        city: "Kolkata",
        country: "India"
    }
};

const updatedUser = {
    ...user,

    address: {
        ...user.address,
        city: "Arambagh"
    }
};
```

Spread syntax creates a shallow copy. Nested objects must be copied separately when updating them immutably.

### React state management

```javascript
setUser(previous => ({
    ...previous,
    name: "New Name"
}));
```

Immutable updates help React detect state changes through reference comparisons.

## 24.10 Pure Functions

A pure function satisfies two conditions:

- The same input always produces the same output.
- It does not produce externally observable side effects.

### Pure function

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20)); // 30
console.log(add(10, 20)); // 30
```

### Impure function

```javascript
let total = 0;

function add(amount) {
    total += amount;

    return total;
}

console.log(add(10)); // 10
console.log(add(10)); // 20
```

The function modifies external state and returns different results for the same input.

### Common side effects

| Operation                   | Side effect? |
| --------------------------- | ------------ |
| Calculating a sum           | No           |
| Returning a new object      | No           |
| Modifying a global variable | Yes          |
| Updating the DOM            | Yes          |
| Writing to localStorage     | Yes          |
| Sending an API request      | Yes          |
| Writing to a database       | Yes          |
| Logging to the console      | Yes          |

Impure functions are necessary in real applications. The goal is to separate side effects from predictable business logic.

## 24.11 Functional Programming

Functional programming is a programming paradigm that emphasizes functions, composition, immutable data and predictable transformations.

### Traditional approach

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

let result = [];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        result.push(numbers[i] * 2);
    }
}

console.log(result);
```

### Functional approach

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const result = numbers
    .filter(number => number % 2 === 0)
    .map(number => number * 2);

console.log(result);
```

Output for both:

```plaintext
[4, 8, 12]
```

### Real-world example: Shopping cart

```javascript
const cart = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mouse", price: 500, quantity: 2 },
    { name: "Keyboard", price: 1500, quantity: 1 }
];

const subtotal = cart.reduce(
    (total, item) =>
        total + item.price * item.quantity,
    0
);

const applyDiscount = percentage => amount =>
    amount * (1 - percentage / 100);

const applyTax = percentage => amount =>
    amount * (1 + percentage / 100);

const calculateTotal = pipe(
    applyDiscount(10),
    applyTax(18)
);

console.log(subtotal);
console.log(calculateTotal(subtotal));
```

Output:

```plaintext
52500
55755
```

The tax and discount percentages are illustrative programming inputs.

### Functional programming principles

| Principle               | Benefit                      |
| ----------------------- | ---------------------------- |
| Pure functions          | Predictable behaviour        |
| Immutability            | Safer state management       |
| Higher-order functions  | Reusable logic               |
| Composition             | Modular operations           |
| Currying                | Specialized functions        |
| Declarative programming | Readable code                |
| Controlled side effects | Easier testing and debugging |
