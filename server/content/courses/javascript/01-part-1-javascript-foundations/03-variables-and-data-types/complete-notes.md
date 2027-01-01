---
{
  "schemaVersion": 1,
  "id": "javascript-part-1-foundations-variables-and-data-types-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 3: Variables and Data Types — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 1",
    "Chapter 3"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 3: Variables and Data Types",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# Chapter 3: Variables and Data Types

## 3.1 What is a Variable?

A variable is a named binding used to store or reference a value.

```javascript
let username = "Suman";
let age = 22;
let isLoggedIn = true;
```

JavaScript provides three variable declaration keywords:

- `var`
- `let`
- `const`

## 3.2 var, let and const

### var

`var` is the traditional variable declaration keyword.

```javascript
var score = 10;

var score = 20;

score = 30;

console.log(score);
```

Output:

```plaintext
30
```

`var` supports redeclaration and reassignment and is function-scoped rather than block-scoped.

### let

`let` is used when a variable needs to be reassigned.

```javascript
let score = 10;

score = 20;

console.log(score);
```

Output:

```plaintext
20
```

Redeclaration in the same scope is not allowed.

```javascript
let score = 10;
let score = 20; // SyntaxError
```

### const

`const` creates a binding that cannot be reassigned.

```javascript
const country = "India";

country = "Japan"; // TypeError
```

A `const` declaration normally requires initialization.

```javascript
const price; // SyntaxError
```

### Comparison

| Feature                     | var             | let            | const                |
| --------------------------- | --------------- | -------------- | -------------------- |
| Scope                       | Function        | Block          | Block                |
| Redeclaration in same scope | Yes             | No             | No                   |
| Reassignment                | Yes             | Yes            | No                   |
| Hoisted                     | Yes             | Yes            | Yes                  |
| Access before declaration   | undefined       | ReferenceError | ReferenceError       |
| Initialization required     | No              | No             | Yes                  |
| Modern development          | Avoid generally | Recommended    | Preferred by default |

### Block scope example

```javascript
if (true) {
    var a = 10;
    let b = 20;
    const c = 30;
}

console.log(a); // 10
console.log(b); // ReferenceError
console.log(c); // ReferenceError
```

The last statement would not execute unless the preceding error is handled.

### Important: const objects can be modified

```javascript
const user = {
    name: "Suman",
    age: 22
};

user.age = 23;

console.log(user);
```

Output:

```javascript
{ name: "Suman", age: 23 }
```

`const` prevents reassignment of the binding, not modification of the object itself.

```javascript
user = {}; // TypeError
```

## 3.3 Variable Declaration and Initialization

### Declaration

```javascript
let username;
```

### Initialization

```javascript
let username = "Suman";
```

### Assignment

```javascript
username = "Rahul";
```

### Multiple declarations

```javascript
let name = "Suman",
    age = 22,
    city = "Kolkata";
```

### Variable naming rules

Valid names:

```javascript
let username;
let userName;
let user_name;
let _count;
let $price;
let student1;
```

Invalid names:

```javascript
let 1student;
let user-name;
let user name;
let class;
```

### Naming conventions

| Convention       | Example       | Common usage                  |
| ---------------- | ------------- | ----------------------------- |
| camelCase        | `userName`    | Variables and functions       |
| PascalCase       | `UserProfile` | Classes and React components  |
| UPPER_SNAKE_CASE | `MAX_RETRIES` | Fixed configuration constants |
| snake_case       | `user_name`   | Some API and database fields  |

## 3.4 JavaScript Data Types

JavaScript has seven primitive data types and the Object type.

**JavaScript Data Types**

**Primitive**

String

Number

Boolean

Undefined

Null

BigInt

Symbol

**Non-primitive (Object)**

Object

Array

Function

Date

Map

Set

RegExp

## 3.5 Primitive Data Types

Primitive values are immutable values that are not objects.

### A. String

A string represents textual data.

```javascript
const firstName = "Suman";
const lastName = 'Jhanp';
const message = `Hello ${firstName}`;
```

Strings can be created using single quotes, double quotes or backticks.

```javascript
const language = "JavaScript";

console.log(language.length);
console.log(language[0]);
console.log(language.toUpperCase());
```

Output:

```plaintext
10
J
JAVASCRIPT
```

Strings are immutable.

```javascript
let text = "Hello";

text[0] = "Y";

console.log(text);
```

In non-strict code, the output remains `Hello`. In strict mode, the attempted assignment can throw an error.

### B. Number

JavaScript uses the Number type for both integer and floating-point values.

```javascript
const age = 22;
const price = 999.99;
const temperature = -10;
const result = 1e3;
```

Special numeric values include:

```javascript
console.log(10 / 0);       // Infinity
console.log(-10 / 0);      // -Infinity
console.log(0 / 0);        // NaN
console.log(Number("abc")); // NaN
```

`NaN` means Not-a-Number, although its JavaScript type is `number`.

### Floating-point precision

```javascript
console.log(0.1 + 0.2);
```

Output:

```plaintext
0.30000000000000004
```

This occurs because JavaScript numbers use binary floating-point representation.

For financial calculations, consider integer minor units such as paise or an appropriate decimal arithmetic library.

### C. Boolean

Boolean represents either `true` or `false`.

```javascript
const isLoggedIn = true;
const isAdmin = false;

console.log(10 > 5);
```

Output:

```plaintext
true
```

Practical use:

```javascript
const isAuthenticated = true;

if (isAuthenticated) {
    console.log("Show dashboard");
}
```

### D. Undefined

`undefined` generally represents a value that has not been assigned or is missing.

```javascript
let username;

console.log(username);
```

Output:

```plaintext
undefined
```

Another example:

```javascript
const user = {
    name: "Suman"
};

console.log(user.email);
```

Output:

```plaintext
undefined
```

### E. Null

`null` represents an intentional absence of a value.

```javascript
let selectedProduct = null;
let currentUser = null;
```

Practical use in authentication:

```javascript
let currentUser = null;

// After successful login
currentUser = {
    name: "Suman",
    role: "student"
};
```

### Null vs undefined

| Feature            | null                | undefined                   |
| ------------------ | ------------------- | --------------------------- |
| Meaning            | Intentional absence | Missing or unassigned value |
| Typical assignment | Explicit            | Often automatic             |
| `typeof`           | object              | undefined                   |
| Primitive          | Yes                 | Yes                         |

```javascript
console.log(null == undefined);  // true
console.log(null === undefined); // false
```

### F. BigInt

BigInt represents integers larger than the safe integer range of Number.

```javascript
const largeNumber = 9007199254740993n;

console.log(largeNumber);
```

Create BigInt using:

```javascript
const number = BigInt("9007199254740993");
```

Arithmetic:

```javascript
const a = 100n;
const b = 200n;

console.log(a + b);
```

Output:

```plaintext
300n
```

Number and BigInt cannot generally be mixed directly in arithmetic.

```javascript
console.log(10n + 5); // TypeError
```

### G. Symbol

A Symbol is a unique primitive value, commonly used as an object property key.

```javascript
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2);
```

Output:

```plaintext
false
```

Example:

```javascript
const userId = Symbol("userId");

const user = {
    name: "Suman",
    [userId]: 101
};

console.log(user[userId]);
```

Output:

```plaintext
101
```

## 3.6 Non-Primitive Data Types

Objects are mutable collections of properties or specialized object structures.

### A. Object

```javascript
const student = {
    name: "Suman",
    age: 22,
    course: "B.Tech",
    isActive: true
};

console.log(student.name);
console.log(student["course"]);
```

Output:

```plaintext
Suman
B.Tech
```

### B. Array

An array is an ordered collection of values.

```javascript
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React"
];

console.log(skills[0]);
console.log(skills.length);
```

Output:

```plaintext
HTML
4
```

Arrays can contain different data types.

```javascript
const data = [
    "Suman",
    22,
    true,
    null,
    { city: "Kolkata" }
];
```

### C. Function

A function is a callable object containing reusable code.

```javascript
function greet() {
    return "Hello JavaScript";
}

console.log(greet());
```

Output:

```plaintext
Hello JavaScript
```

## 3.7 Primitive Values vs Object References

Primitive assignments copy the primitive value.

```javascript
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

Object assignments copy the reference value, so both variables can refer to the same object.

```javascript
const user1 = {
    name: "Suman"
};

const user2 = user1;

user2.name = "Rahul";

console.log(user1.name);
```

Output:

```plaintext
Rahul
```

**Primitive assignment**

Changing b does not change a.

**Object reference assignment**

Both variables reference the same object.

This distinction is particularly important when updating React state.

## 3.8 Dynamic Typing

JavaScript is dynamically typed, meaning a variable is not restricted to a single data type.

```javascript
let value = 100;

console.log(typeof value);

value = "Hello";

console.log(typeof value);

value = true;

console.log(typeof value);
```

Output:

```plaintext
number
string
boolean
```

Unlike statically typed languages such as Java, JavaScript does not require a variable's type to be declared explicitly.

## 3.9 Type Checking

The `typeof` operator determines the general type of a value.

```javascript
console.log(typeof "Hello");
console.log(typeof 100);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 100n);
console.log(typeof Symbol());
console.log(typeof {});
console.log(typeof []);
console.log(typeof function () {});
```

Output:

| Value          | typeof result |
| -------------- | ------------- |
| `"Hello"`      | string        |
| `100`          | number        |
| `true`         | boolean       |
| `undefined`    | undefined     |
| `null`         | object        |
| `100n`         | bigint        |
| `Symbol()`     | symbol        |
| `{}`           | object        |
| `[]`           | object        |
| `function(){}` | function      |

The `typeof null` result is a historical JavaScript behaviour. Null is still a primitive value.

### Checking arrays

```javascript
console.log(Array.isArray([1, 2, 3]));
console.log(Array.isArray({}));
```

Output:

```plaintext
true
false
```

### Checking NaN

```javascript
console.log(Number.isNaN(NaN));
console.log(Number.isNaN("Hello"));
```

Output:

```plaintext
true
false
```

### Checking object instances

```javascript
const today = new Date();

console.log(today instanceof Date);
```

Output:

```plaintext
true
```

## 3.10 Type Conversion

Type conversion is the explicit conversion of a value from one data type to another.

### String conversion

```javascript
console.log(String(100));  // "100"
console.log(String(true)); // "true"
console.log(String(null)); // "null"
```

### Number conversion

```javascript
console.log(Number("100"));   // 100
console.log(Number("12.5"));  // 12.5
console.log(Number(""));      // 0
console.log(Number("hello")); // NaN
console.log(Number(true));    // 1
console.log(Number(false));   // 0
console.log(Number(null));    // 0
console.log(Number(undefined)); // NaN
```

### parseInt()

Extracts an integer from the beginning of a string.

```javascript
console.log(parseInt("100px", 10)); // 100
console.log(parseInt("12.99", 10)); // 12
console.log(parseInt("abc", 10));   // NaN
```

### parseFloat()

Extracts a floating-point number from the beginning of a string.

```javascript
console.log(parseFloat("12.99kg")); // 12.99
console.log(parseFloat("10.5"));    // 10.5
```

### Boolean conversion

```javascript
console.log(Boolean(1));         // true
console.log(Boolean(0));         // false
console.log(Boolean("Hello"));   // true
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean([]));        // true
console.log(Boolean({}));        // true
```

### Type conversion example

Value: `"123"`

| Original type         | string |
| --------------------- | ------ |
| `String(value)`       | "123"  |
| `Number(value)`       | 123    |
| `Boolean(value)`      | true   |
| `parseInt(value, 10)` | 123    |

### Real-world example: Form input

HTML input values are usually received as strings.

```javascript
const price = "500";
const quantity = "3";

const total = Number(price) * Number(quantity);

console.log(total);
```

Output:

```plaintext
1500
```

## 3.11 Type Coercion

Type coercion is the automatic conversion of data types by JavaScript during an operation.

### String coercion

```javascript
console.log("10" + 5);
```

Output:

```plaintext
105
```

JavaScript converts the number `5` into a string.

### Numeric coercion

```javascript
console.log("10" - 5); // 5
console.log("10" * 5); // 50
console.log("10" / 5); // 2
```

### Boolean coercion

```javascript
console.log(true + 1);  // 2
console.log(false + 1); // 1
```

### Common coercion examples

| Expression      | Result  |
| --------------- | ------- |
| `"5" + 2`       | `"52"`  |
| `"5" - 2`       | `3`     |
| `"5" * 2`       | `10`    |
| `true + true`   | `2`     |
| `null + 5`      | `5`     |
| `undefined + 5` | `NaN`   |
| `"" + 10`       | `"10"`  |
| `"5" == 5`      | `true`  |
| `"5" === 5`     | `false` |

**Best practice:** Prefer explicit type conversion and strict equality to avoid unexpected behaviour.
