---
{
  "schemaVersion": 1,
  "id": "javascript-part-2-programming-concepts-functions-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 6: Functions — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 2",
    "Chapter 6"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 6: Functions",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# PART 2: JavaScript Programming Concepts

**Beginner to Intermediate | Chapters 6–10 | Development Focused**

In this part, you will learn the most frequently used JavaScript programming concepts in professional frontend, backend and MERN Stack development.

| Chapter | Topic                      |
| ------- | -------------------------- |
| 6       | Functions                  |
| 7       | Scope and Execution        |
| 8       | Arrays and Array Methods   |
| 9       | Objects and Object Methods |
| 10      | Strings, Numbers and Dates |

All chapters and subtopics follow your original JavaScript development syllabus.

# Chapter 6: Functions

## 6.1 Introduction to Functions

A function is a reusable block of code designed to perform a specific task. Instead of writing the same code repeatedly, you can define a function once and call it whenever required.

### Advantages of functions

- Code reusability.
- Reduced code duplication.
- Better code organization.
- Easier debugging and testing.
- Improved maintainability.
- Separation of responsibilities.
- Modular application development.

### Basic syntax

```javascript
function functionName(parameters) {
    // Function body
    return result;
}
```

### Example

```javascript
function greet() {
    console.log("Welcome to JavaScript");
}

greet();
greet();
```

Output:

```plaintext
Welcome to JavaScript
Welcome to JavaScript
```

### How a function works

| Stage | Value |
| --- | --- |
| Input | `add(10, 20)` |
| Parameters | `a = 10, b = 20` |
| Function body | `a + b` |
| Return value | 30 |

## 6.2 Function Declaration

A function declaration defines a named function using the `function` keyword.

### Syntax

```javascript
function functionName() {
    // Statements
}
```

### Example 1: Addition

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
```

Output:

```plaintext
30
```

### Example 2: Product price calculation

```javascript
function calculatePrice(price, quantity) {
    return price * quantity;
}

console.log(calculatePrice(500, 3));
```

Output:

```plaintext
1500
```

### Example 3: Function hoisting

```javascript
greet();

function greet() {
    console.log("Hello");
}
```

Output:

```plaintext
Hello
```

Function declarations are initialized before ordinary statement execution begins in their scope. Therefore, they can generally be called before their declaration.

## 6.3 Function Expression

A function expression creates a function as part of an expression, often assigning it to a variable.

### Syntax

```javascript
const functionName = function () {
    // Statements
};
```

### Example

```javascript
const multiply = function (a, b) {
    return a * b;
};

console.log(multiply(5, 4));
```

Output:

```plaintext
20
```

Unlike a function declaration, a function expression assigned to `const` cannot be called before the variable is initialized.

```javascript
greet(); // ReferenceError

const greet = function () {
    console.log("Hello");
};
```

### Function declaration vs function expression

| Feature                     | Declaration                       | Expression                       |
| --------------------------- | --------------------------------- | -------------------------------- |
| Syntax                      | `function greet(){}`              | `const greet = function(){}`     |
| Callable before declaration | Generally yes                     | No                               |
| Function name               | Required in ordinary declarations | Optional                         |
| Assignable to variables     | Yes                               | Yes                              |
| Common usage                | Reusable functions                | Callbacks and assigned functions |

## 6.4 Arrow Functions

Arrow functions were introduced in ES6 to provide a shorter function syntax.

### Basic syntax

```javascript
const functionName = (parameters) => {
    return result;
};
```

### Example 1: Normal arrow function

```javascript
const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20));
```

Output:

```plaintext
30
```

### Example 2: Implicit return

When the function body contains a single expression, braces and the `return` keyword can be omitted.

```javascript
const add = (a, b) => a + b;

console.log(add(5, 6));
```

Output:

```plaintext
11
```

### Example 3: Single parameter

```javascript
const square = number => number * number;

console.log(square(5));
```

Output:

```plaintext
25
```

### Example 4: No parameters

```javascript
const greet = () => "Hello JavaScript";

console.log(greet());
```

### Example 5: Returning an object

```javascript
const createUser = (name, age) => ({
    name: name,
    age: age
});

console.log(createUser("Suman", 22));
```

Output:

```javascript
{ name: "Suman", age: 22 }
```

Parentheses are necessary around an object literal when returning it implicitly.

### Normal functions vs arrow functions

| Feature                | Normal function               | Arrow function                   |
| ---------------------- | ----------------------------- | -------------------------------- |
| Syntax                 | Traditional                   | Shorter                          |
| `this`                 | Depends on how it is called   | Inherited from surrounding scope |
| Own `arguments` object | Yes                           | No                               |
| Constructor with `new` | Ordinary functions support it | Not supported                    |
| Implicit return        | No                            | Yes                              |
| React callbacks        | Supported                     | Frequently used                  |

### **Understanding**`this`

```javascript
const user = {
    name: "Suman",

    greet() {
        console.log(this.name);
    }
};

user.greet();
```

Output:

```plaintext
Suman
```

An arrow function does not create its own `this` binding.

```javascript
const user = {
    name: "Suman",

    greet: () => {
        console.log(this.name);
    }
};
```

Here, `this` does not automatically refer to `user`. The result depends on the surrounding execution environment.

**Best practice:** Use ordinary method syntax when a method needs to access its receiver through `this`.

## 6.5 Anonymous Functions

An anonymous function is a function expression without an explicit function name.

```javascript
const greet = function () {
    console.log("Hello");
};

greet();
```

Anonymous functions are commonly used as callbacks.

```javascript
setTimeout(function () {
    console.log("Executed after approximately 2 seconds");
}, 2000);
```

Browser event example:

```javascript
button.addEventListener("click", function () {
    console.log("Button clicked");
});
```

Here, `button` must reference an existing DOM element.

## 6.6 Parameters and Arguments

Parameters are the variables defined in a function declaration. Arguments are the actual values supplied when calling the function.

```javascript
function greet(name, age) {
    console.log(`${name} is ${age} years old`);
}

greet("Suman", 22);
```

Output:

```plaintext
Suman is 22 years old
```

### Missing arguments

```javascript
function greet(name) {
    console.log(name);
}

greet();
```

Output:

```plaintext
undefined
```

### Extra arguments

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20, 30));
```

Output:

```plaintext
30
```

The third argument is not used by the function body.

## 6.7 Default Parameters

Default parameters provide fallback values when an argument is missing or explicitly `undefined`.

```javascript
function greet(name = "Guest") {
    return `Welcome ${name}`;
}

console.log(greet());
console.log(greet("Suman"));
```

Output:

```plaintext
Welcome Guest
Welcome Suman
```

### Practical example: Pagination

```javascript
function getProducts(page = 1, limit = 10) {
    return {
        page,
        limit
    };
}

console.log(getProducts());
console.log(getProducts(2, 20));
```

Output:

```javascript
{ page: 1, limit: 10 }
{ page: 2, limit: 20 }
```

### Important behaviour

```javascript
function show(value = 100) {
    console.log(value);
}

show(undefined); // 100
show(null);      // null
show(0);         // 0
show(false);     // false
```

Default parameters only activate for missing or undefined arguments.

## 6.8 Rest Parameters

Rest parameters collect remaining arguments into an array.

### Syntax

```javascript
function functionName(...argumentsArray) {
    // Statements
}
```

### Example

```javascript
function sum(...numbers) {
    let total = 0;

    for (const number of numbers) {
        total += number;
    }

    return total;
}

console.log(sum(10, 20));
console.log(sum(10, 20, 30, 40));
```

Output:

```plaintext
30
100
```

### Combining normal and rest parameters

```javascript
function createUser(name, ...skills) {
    return {
        name,
        skills
    };
}

console.log(
    createUser("Suman", "JavaScript", "React", "Node.js")
);
```

Output:

```javascript
{
    name: "Suman",
    skills: ["JavaScript", "React", "Node.js"]
}
```

The rest parameter must be the final parameter.

## 6.9 Return Values

The `return` statement sends a value back to the caller and terminates the function's execution.

```javascript
function multiply(a, b) {
    return a * b;
}

const result = multiply(5, 10);

console.log(result);
```

Output:

```plaintext
50
```

### Function without return

```javascript
function greet() {
    console.log("Hello");
}

const result = greet();

console.log(result);
```

Output:

```plaintext
Hello
undefined
```

### Early return

Early returns are useful for reducing unnecessary nested conditions.

```javascript
function checkAccess(user) {
    if (!user) {
        return "Please login";
    }

    if (user.role !== "admin") {
        return "Access denied";
    }

    return "Access granted";
}

console.log(checkAccess({ role: "admin" }));
```

Output:

```plaintext
Access granted
```

### Returning multiple values

A function returns one value, but that value can be an object or array containing multiple values.

```javascript
function calculate(a, b) {
    return {
        sum: a + b,
        difference: a - b,
        product: a * b
    };
}

console.log(calculate(10, 5));
```

Output:

```javascript
{ sum: 15, difference: 5, product: 50 }
```

## 6.10 Callback Functions

A callback is a function passed to another function so that the receiving function can execute it.

```javascript
function processUser(name, callback) {
    callback(name);
}

function greet(name) {
    console.log(`Hello ${name}`);
}

processUser("Suman", greet);
```

Output:

```plaintext
Hello Suman
```

### Execution flow

`processUser("Suman", greet)`

name = "Suman"

callback = greet

`callback(name)`

Executes greet("Suman")

Hello Suman

### Calculator using callbacks

```javascript
function calculate(a, b, operation) {
    return operation(a, b);
}

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, subtract));
```

Output:

```plaintext
15
5
```

### Callback example

| Call | Return value |
| --- | --- |
| `calculate(10, 5, add)` | 15 |

Callbacks can be synchronous or asynchronous. Passing a callback does not automatically make a function asynchronous.

## 6.11 Higher-Order Functions

A higher-order function is a function that accepts another function as an argument, returns another function, or both.

### Accepting a function

```javascript
function execute(callback) {
    callback();
}

execute(() => {
    console.log("Task completed");
});
```

### Returning a function

```javascript
function multiplier(number) {
    return function (value) {
        return number * value;
    };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));
console.log(triple(5));
```

Output:

```plaintext
10
15
```

### Built-in higher-order functions

```javascript
const numbers = [1, 2, 3, 4];

const doubled = numbers.map(number => number * 2);

console.log(doubled);
```

Output:

```plaintext
[2, 4, 6, 8]
```

Methods such as `map()`, `filter()` and `reduce()` are higher-order functions.

## 6.12 First-Class Functions

JavaScript treats functions as first-class values. This means functions can be handled like other values.

Functions can be assigned to variables:

```javascript
const greet = function () {
    return "Hello";
};
```

Stored in arrays:

```javascript
const operations = [
    (a, b) => a + b,
    (a, b) => a - b
];

console.log(operations[0](10, 5));
```

Stored in objects:

```javascript
const calculator = {
    add: (a, b) => a + b,
    multiply: (a, b) => a * b
};

console.log(calculator.multiply(5, 4));
```

Passed as arguments:

```javascript
function run(callback) {
    return callback();
}

console.log(run(() => "Completed"));
```

Returned from other functions:

```javascript
function createGreeting() {
    return () => "Welcome";
}

const greet = createGreeting();

console.log(greet());
```

First-class functions form the foundation of callbacks, functional programming and higher-order functions.

## 6.13 Immediately Invoked Function Expression (IIFE)

An IIFE is a function expression that executes immediately after it is created.

### Syntax

```javascript
(function () {
    // Statements
})();
```

### Example

```javascript
(function () {
    console.log("Application initialized");
})();
```

Output:

```plaintext
Application initialized
```

### Arrow function IIFE

```javascript
(() => {
    console.log("Executed immediately");
})();
```

### Data encapsulation

```javascript
const result = (function () {
    const privateValue = 100;

    return privateValue * 2;
})();

console.log(result);
```

Output:

```plaintext
200
```

The variable `privateValue` is not directly accessible outside the function.

Modern JavaScript modules often replace traditional IIFEs for code isolation.

## 6.14 Recursive Functions

A recursive function calls itself until a termination condition is reached.

Every correctly terminating recursive solution needs a base case and progress toward that base case.

```javascript
function countdown(number) {
    if (number <= 0) {
        return;
    }

    console.log(number);

    countdown(number - 1);
}

countdown(3);
```

Output:

```plaintext
3
2
1
```

### Practical example: Nested categories

```javascript
const categories = [
    {
        name: "Electronics",
        children: [
            { name: "Mobile" },
            {
                name: "Computers",
                children: [
                    { name: "Laptop" }
                ]
            }
        ]
    }
];

function displayCategories(items, depth = 0) {
    for (const item of items) {
        console.log(" ".repeat(depth * 2) + item.name);

        if (item.children) {
            displayCategories(item.children, depth + 1);
        }
    }
}

displayCategories(categories);
```

Output:

```plaintext
Electronics
  Mobile
  Computers
    Laptop
```

Recursion is useful for nested menus, comments, folder structures and hierarchical application data.

## 6.15 Pure Functions

A pure function satisfies two conditions:

- The same inputs produce the same output.
- It does not cause observable side effects outside itself.

### Pure function

```javascript
function add(a, b) {
    return a + b;
}
```

### Impure function

```javascript
let total = 0;

function add(value) {
    total += value;

    return total;
}
```

The second function modifies external state.

### Pure object update

```javascript
function updateUser(user, newName) {
    return {
        ...user,
        name: newName
    };
}

const user = {
    name: "Suman",
    age: 22
};

const updatedUser = updateUser(user, "Rahul");

console.log(user.name);
console.log(updatedUser.name);
```

Output:

```plaintext
Suman
Rahul
```

### Pure vs impure functions

| Pure function                    | Impure function                          |
| -------------------------------- | ---------------------------------------- |
| Predictable output               | May depend on external state             |
| No observable side effects       | May produce side effects                 |
| Easier to test                   | Often harder to test                     |
| Suitable for data transformation | Suitable for I/O and external operations |
| Common in React reducers         | Common in API calls and event handlers   |
