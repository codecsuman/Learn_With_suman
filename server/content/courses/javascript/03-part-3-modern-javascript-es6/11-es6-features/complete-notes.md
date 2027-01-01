---
{
  "schemaVersion": 1,
  "id": "javascript-part-3-modern-es6-es6-features-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 11: ES6+ Features — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 3",
    "Chapter 11"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 11: ES6+ Features",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# PART 3: Modern JavaScript (ES6+)

**Intermediate to Advanced | Chapters 11–13 | Development Focused**

Modern JavaScript introduces powerful features that make applications cleaner, more readable, maintainable and easier to develop. These concepts are particularly important for React, Node.js, Express.js and full-stack development.

| Chapter | Topic                                    |
| ------- | ---------------------------------------- |
| 11      | Modern JavaScript ES6+ Features          |
| 12      | Advanced Collections and Data Types      |
| 13      | JavaScript Modules and Code Organization |

We will cover definitions, syntax, examples, outputs, internal working, practical development applications and common mistakes.

# Chapter 11: Modern JavaScript ES6+ Features

## 11.1 Introduction to ES6+

ECMAScript (ES) is the standardized specification on which JavaScript is based.

ES6, also known as ECMAScript 2015, introduced major improvements to the JavaScript language. ES6+ refers broadly to ES6 and subsequent ECMAScript versions.

### Important ECMAScript versions

| Version    | Important features                                             |
| ---------- | -------------------------------------------------------------- |
| ES5 (2009) | Strict mode, JSON, array methods                               |
| ES6 (2015) | let, const, classes, promises, arrow functions, modules        |
| ES2016     | includes(), exponentiation operator                            |
| ES2017     | async/await, Object.entries(), Object.values()                 |
| ES2018     | Object spread/rest, Promise.finally()                          |
| ES2019     | flat(), flatMap(), Object.fromEntries()                        |
| ES2020     | Optional chaining, nullish coalescing, BigInt, dynamic imports |
| ES2021     | Logical assignment, replaceAll(), Promise.any()                |
| ES2022     | Private class fields, at(), top-level await                    |
| ES2023     | toSorted(), toReversed(), toSpliced(), with()                  |
| ES2024     | Object.groupBy(), Map.groupBy(), Promise.withResolvers()       |
| ES2025     | Iterator helpers, Set methods, RegExp.escape()                 |

Modern JavaScript is not a separate programming language. It is the continued evolution of JavaScript.

## 11.2 let and const

Before ES6, developers primarily used `var` to declare variables. ES6 introduced `let` and `const` to provide better control over variable scope and reassignment.

### let

Used when a variable needs to be reassigned.

```javascript
let count = 0;

count = 10;
count = 20;

console.log(count);
```

Output:

```plaintext
20
```

### const

Used when a variable binding should not be reassigned.

```javascript
const appName = "Learn JavaScript";

console.log(appName);

appName = "New App"; // TypeError
```

### const with objects

```javascript
const user = {
    name: "Suman",
    role: "student"
};

user.role = "developer";

console.log(user);
```

Output:

```javascript
{
    name: "Suman",
    role: "developer"
}
```

`const` prevents reassignment of the variable, not modification of the referenced object.

The binding remains fixed, but the object's properties can change.

### var vs let vs const

| Feature                     | var           | let | const |
| --------------------------- | ------------- | --- | ----- |
| Block scope                 | No            | Yes | Yes   |
| Function scope              | Yes           | Yes | Yes   |
| Reassignment                | Yes           | Yes | No    |
| Redeclaration in same scope | Generally yes | No  | No    |
| Initialization required     | No            | No  | Yes   |
| Temporal Dead Zone          | No            | Yes | Yes   |

**Best practice:** Use `const` by default, use `let` when reassignment is necessary, and avoid `var` in modern application code.

## 11.3 Arrow Functions

Arrow functions provide a concise way to write function expressions.

### Traditional function

```javascript
function add(a, b) {
    return a + b;
}
```

### Modern arrow function

```javascript
const add = (a, b) => a + b;

console.log(add(10, 20));
```

Output:

```plaintext
30
```

### Different arrow function syntaxes

```javascript
const greet = () => "Hello";

const square = n => n * n;

const multiply = (a, b) => a * b;

const calculate = (a, b) => {
    const result = a + b;
    return result;
};

const createUser = name => ({ name });
```

### Lexical this

Arrow functions inherit `this` from their surrounding environment.

```javascript
const user = {
    name: "Suman",

    greet() {
        const display = () => {
            console.log(this.name);
        };

        display();
    }
};

user.greet();
```

Output:

```plaintext
Suman
```

The arrow function inherits `this` from the surrounding `greet()` method.

### React application

```jsx
<button onClick={() => setCount(count + 1)}>
    Increase
</button>
```

### Express application

```javascript
app.get("/api/users", (req, res) => {
    res.json({
        message: "Users fetched successfully"
    });
});
```

Arrow functions are commonly used for callbacks, array transformations, event handlers and API route handlers.

## 11.4 Template Literals

Template literals use backticks instead of ordinary quotation marks.

They support variable interpolation, expressions and multiline strings.

### Variable interpolation

```javascript
const name = "Suman";
const skill = "JavaScript";

console.log(`${name} is learning ${skill}`);
```

Output:

```plaintext
Suman is learning JavaScript
```

### Expressions inside template literals

```javascript
const price = 500;
const quantity = 3;

console.log(`Total price: ₹${price * quantity}`);
```

Output:

```plaintext
Total price: ₹1500
```

### Multiline strings

```javascript
const message = `
Welcome to our application.

Learn JavaScript.
Build modern projects.
`;

console.log(message);
```

### Dynamic API URLs

```javascript
const userId = 101;

const url = `/api/users/${userId}`;

console.log(url);
```

Output:

```plaintext
/api/users/101
```

### Dynamic CSS classes in React

```jsx
<div className={`card ${isActive ? "active" : ""}`}>
    Product
</div>
```

Template literals are frequently used in dynamic URLs, logging, messages, CSS classes and application interfaces.

## 11.5 Destructuring Assignment

Destructuring allows developers to extract values from arrays and objects into separate variables.

### Array destructuring

Traditional approach:

```javascript
const skills = ["HTML", "CSS", "JavaScript"];

const first = skills[0];
const second = skills[1];
```

Modern approach:

```javascript
const skills = ["HTML", "CSS", "JavaScript"];

const [first, second, third] = skills;

console.log(first);
console.log(second);
console.log(third);
```

Output:

```plaintext
HTML
CSS
JavaScript
```

Index 0

HTML

**first**

Index 1

CSS

**second**

Index 2

JavaScript

**third**

### Skipping elements

```javascript
const [first, , third] = [10, 20, 30];

console.log(first, third);
```

Output:

```plaintext
10 30
```

### Default values

```javascript
const [name, role = "student"] = ["Suman"];

console.log(name, role);
```

Output:

```plaintext
Suman student
```

### Object destructuring

```javascript
const user = {
    name: "Suman",
    age: 22,
    role: "developer"
};

const { name, age, role } = user;

console.log(name, age, role);
```

Output:

```plaintext
Suman 22 developer
```

### Renaming properties

```javascript
const user = {
    name: "Suman"
};

const { name: username } = user;

console.log(username);
```

Output:

```plaintext
Suman
```

### Nested destructuring

```javascript
const user = {
    name: "Suman",

    address: {
        city: "Kolkata",
        country: "India"
    }
};

const {
    address: { city, country }
} = user;

console.log(city, country);
```

Output:

```plaintext
Kolkata India
```

### Function parameter destructuring

```javascript
function displayProduct({ name, price }) {
    console.log(`${name}: ₹${price}`);
}

displayProduct({
    name: "Laptop",
    price: 50000
});
```

Output:

```plaintext
Laptop: ₹50000
```

### React useState

```javascript
const [count, setCount] = useState(0);
```

### React component props

```jsx
function ProductCard({ name, price, image }) {
    return (
        <div>
            <img src={image} alt={name} />
            <h2>{name}</h2>
            <p>₹{price}</p>
        </div>
    );
}
```

### Express request body

```javascript
const { email, password } = req.body;
```

Destructuring is one of the most frequently used ES6 features in MERN development.

## 11.6 Spread Operator (...)

Spread syntax expands iterable values or copies enumerable object properties, depending on the context.

### Copying arrays

```javascript
const original = [10, 20, 30];

const copy = [...original];

copy.push(40);

console.log(original);
console.log(copy);
```

Output:

```plaintext
[10, 20, 30]
[10, 20, 30, 40]
```

### Merging arrays

```javascript
const frontend = ["HTML", "CSS", "React"];

const backend = ["Node.js", "Express"];

const skills = [...frontend, ...backend];

console.log(skills);
```

Output:

```javascript
["HTML", "CSS", "React", "Node.js", "Express"]
```

### Passing array elements as arguments

```javascript
const numbers = [10, 20, 30, 40];

console.log(Math.max(...numbers));
```

Output:

```plaintext
40
```

### Copying and updating objects

```javascript
const user = {
    name: "Suman",
    role: "student"
};

const updatedUser = {
    ...user,
    role: "developer"
};

console.log(updatedUser);
```

Output:

```javascript
{
    name: "Suman",
    role: "developer"
}
```

### Spread example

| Original array | Update | New array |
| --- | --- | --- |
| `["HTML", "CSS", "JavaScript"]` | `const updated = [...skills, "React"];` | `["HTML", "CSS", "JavaScript", "React"]` |

The original array remains unchanged.

### React immutable state updates

```javascript
setUsers(previousUsers => [
    ...previousUsers,
    newUser
]);
```

### Updating nested objects

```javascript
const user = {
    name: "Suman",
    address: {
        city: "Kolkata"
    }
};

const updated = {
    ...user,

    address: {
        ...user.address,
        city: "Delhi"
    }
};
```

Spread syntax performs a shallow copy. Nested objects must be copied separately when necessary.

## 11.7 Rest Operator (...)

Rest syntax collects remaining values into an array or remaining object properties into an object.

### Rest parameters

```javascript
function sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(10, 20, 30, 40));
```

Output:

```plaintext
100
```

### Array rest destructuring

```javascript
const [first, ...remaining] = [10, 20, 30, 40];

console.log(first);
console.log(remaining);
```

Output:

```plaintext
10
[20, 30, 40]
```

### Object rest destructuring

```javascript
const user = {
    id: 101,
    name: "Suman",
    role: "developer"
};

const { id, ...details } = user;

console.log(details);
```

Output:

```javascript
{
    name: "Suman",
    role: "developer"
}
```

### Spread vs Rest

**Spread — expands values**

**Rest — collects values**

| Spread                                      | Rest                                                  |
| ------------------------------------------- | ----------------------------------------------------- |
| Expands values                              | Collects values                                       |
| Used in function calls                      | Used in function parameters                           |
| Copies arrays and objects                   | Collects remaining elements or properties             |
| `add(...numbers)`                           | `function add(...numbers)`                            |
| Can appear multiple times in array literals | Must appear last in a parameter or destructuring list |

## 11.8 Default Parameters

Default parameters provide fallback values for missing or undefined arguments.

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

### Using expressions as defaults

```javascript
function calculate(price, quantity = 1, total = price * quantity) {
    return total;
}

console.log(calculate(500));
console.log(calculate(500, 3));
```

Output:

```plaintext
500
1500
```

### API pagination example

```javascript
function getProducts({
    page = 1,
    limit = 10,
    search = ""
} = {}) {
    return {
        page,
        limit,
        search
    };
}

console.log(getProducts());
```

Output:

```javascript
{
    page: 1,
    limit: 10,
    search: ""
}
```

Remember that default parameters do not replace `null`, `false`, `0` or empty strings.

## 11.9 Enhanced Object Literals

ES6 introduced shorter and more flexible object creation syntax.

### Property shorthand

```javascript
const name = "Suman";
const role = "developer";

const user = { name, role };

console.log(user);
```

### Method shorthand

```javascript
const calculator = {
    add(a, b) {
        return a + b;
    },

    subtract(a, b) {
        return a - b;
    }
};

console.log(calculator.add(10, 5));
```

Output:

```plaintext
15
```

### Computed property names

```javascript
const field = "email";

const user = {
    [field]: "user@example.com"
};

console.log(user);
```

Output:

```javascript
{ email: "user@example.com" }
```

### Dynamic React form handling

```javascript
function handleChange(event) {
    const { name, value } = event.target;

    setForm(previous => ({
        ...previous,
        [name]: value
    }));
}
```

### Computed property example

```json
{
  "name": "Suman",
  "email": "user@example.com",
  "role": "developer"
}
```

A single function can handle multiple form fields using dynamic property names.

## 11.10 Optional Chaining (?.)

Optional chaining allows safe access to properties or methods when an intermediate value might be `null` or `undefined`.

Introduced in ES2020.

### Without optional chaining

```javascript
const user = {};

console.log(user.address.city);
```

Output:

```plaintext
TypeError
```

### With optional chaining

```javascript
const user = {};

console.log(user.address?.city);
```

Output:

```plaintext
undefined
```

### Multiple nested properties

```javascript
const user = {
    profile: {
        address: {
            city: "Kolkata"
        }
    }
};

console.log(user?.profile?.address?.city);
```

Output:

```plaintext
Kolkata
```

**user**

?. — Check for null or undefined

**profile**

?. — Check for null or undefined

**address**

?. — Check for null or undefined

**city**

If an optional step encounters null or undefined, the continuous chain returns undefined.

### Optional array access

```javascript
const products = null;

console.log(products?.[0]);
```

Output:

```plaintext
undefined
```

### Optional function call

```javascript
const user = {};

user.greet?.();
```

No error occurs because `greet` is undefined.

However, if `greet` exists and is not callable, a TypeError can still occur.

### React API data rendering

```jsx
<h2>{user?.profile?.name}</h2>

<p>{user?.address?.city}</p>

<img src={user?.profile?.photo} alt="Profile" />
```

This is useful when API data has not loaded yet or when certain fields are optional.

## 11.11 Nullish Coalescing Operator (??)

The nullish coalescing operator provides a fallback value only when the left operand is `null` or `undefined`.

```javascript
const username = null;

console.log(username ?? "Guest");
```

Output:

```plaintext
Guest
```

### Difference between || and ??

```javascript
const quantity = 0;

console.log(quantity || 10);
console.log(quantity ?? 10);
```

Output:

```plaintext
10
0
```

The logical OR operator checks for falsy values, while nullish coalescing checks only for nullish values.

| Value     | `value \|\| "Default"` | `value ?? "Default"` |
| --------- | ------------------------ | -------------------- |
| null      | Default                  | Default              |
| undefined | Default                  | Default              |
| 0         | Default                  | 0                    |
| false     | Default                  | false                |
| ""        | Default                  | ""                   |
| NaN       | Default                  | NaN                  |
| "Hello"   | Hello                    | Hello                |

### Default-value comparison for 0

| Logical OR | Nullish coalescing |
| --- | --- |
| `0 \|\| "Default"` returns `"Default"` | `0 ?? "Default"` returns `0` |

### Combining optional chaining and nullish coalescing

```javascript
const user = {};

const city = user?.address?.city ?? "Unknown";

console.log(city);
```

Output:

```plaintext
Unknown
```

### Practical application

```javascript
const settings = {
    darkMode: false,
    volume: 0
};

const darkMode = settings.darkMode ?? true;
const volume = settings.volume ?? 50;

console.log(darkMode);
console.log(volume);
```

Output:

```plaintext
false
0
```

Valid user preferences are preserved instead of being replaced with defaults.

## 11.12 Logical Assignment Operators

Introduced in ES2021, logical assignment operators combine conditional evaluation with assignment.

| Operator  | Name                   | Assigns when                       |
| --------- | ---------------------- | ---------------------------------- |
| `\|\|=` | Logical OR assignment  | Current value is falsy             |
| `&&=`     | Logical AND assignment | Current value is truthy            |
| `??=`     | Nullish assignment     | Current value is null or undefined |

### Logical OR assignment

```javascript
let username = "";

username ||= "Guest";

console.log(username);
```

Output:

```plaintext
Guest
```

### Logical AND assignment

```javascript
let message = "hello";

message &&= message.toUpperCase();

console.log(message);
```

Output:

```plaintext
HELLO
```

### Nullish assignment

```javascript
let theme = null;

theme ??= "dark";

console.log(theme);
```

Output:

```plaintext
dark
```

### Application configuration

```javascript
const config = {
    port: 0,
    theme: null,
    language: undefined
};

config.port ??= 3000;
config.theme ??= "dark";
config.language ??= "en";

console.log(config);
```

Output:

```javascript
{
    port: 0,
    theme: "dark",
    language: "en"
}
```

These operators are useful for configuration defaults, conditional initialization and state management.

## 11.13 Dynamic Imports

Dynamic imports allow JavaScript modules to be loaded when they are needed instead of loading everything immediately.

### Static import

```javascript
import { calculate } from "./calculator.js";
```

### Dynamic import

```javascript
async function loadCalculator() {
    const module = await import("./calculator.js");

    console.log(module.calculate(10, 20));
}
```

The `import()` expression returns a Promise that resolves to a module namespace object.

### Example

**calculator.js**

```javascript
export function calculate(a, b) {
    return a + b;
}
```

**main.js**

```javascript
async function run() {
    const { calculate } = await import("./calculator.js");

    console.log(calculate(10, 20));
}

run();
```

Output:

```plaintext
30
```

### Static loading vs dynamic loading

**Static imports**

Application starts

Home

Dashboard

Reports

Statically imported dependencies are loaded as part of the module graph.

**Dynamic imports**

Application starts

Home module

User opens dashboard

Load dashboard module

### React lazy loading

```jsx
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard.jsx"));

function App() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <Dashboard />
        </Suspense>
    );
}
```

The dynamically imported component should provide a default export when used with `React.lazy()` in this form.

### Advantages

Dynamic imports support code splitting, reduce unnecessary initial loading, improve startup performance when used appropriately and help load large features on demand.

### Error handling

```javascript
async function loadModule() {
    try {
        const module = await import("./utils.js");

        module.run();
    } catch (error) {
        console.error("Module loading failed", error);
    }
}
```

## 11.14 ES Modules Introduction

ES modules allow developers to divide JavaScript applications into separate reusable files.

**math.js**

```javascript
export const PI = 3.14159;

export function add(a, b) {
    return a + b;
}
```

**main.js**

```javascript
import { PI, add } from "./math.js";

console.log(PI);
console.log(add(10, 20));
```

Output:

```plaintext
3.14159
30
```

Modules improve code organization, reusability, maintainability and testing. They will be explained in detail in Chapter 13.
