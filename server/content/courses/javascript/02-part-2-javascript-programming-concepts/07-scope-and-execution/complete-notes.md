---
{
  "schemaVersion": 1,
  "id": "javascript-part-2-programming-concepts-scope-and-execution-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 7: Scope and Execution — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 2",
    "Chapter 7"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 7: Scope and Execution",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# Chapter 7: Scope and Execution

## 7.1 What is Scope?

Scope determines where variables and functions can be accessed within a program.

JavaScript supports global scope, function scope, block scope and module scope. Lexical scope describes how these scopes are determined by the structure of the source code.

## 7.2 Global Scope

A variable declared in the global scope can be accessed from nested scopes, unless shadowed.

```javascript
const appName = "Learn JavaScript";

function displayApp() {
    console.log(appName);
}

displayApp();

console.log(appName);
```

Output:

```plaintext
Learn JavaScript
Learn JavaScript
```

Excessive global variables can create naming conflicts and unintended dependencies.

Note that top-level declarations inside ES modules are module-scoped rather than global.

## 7.3 Function Scope

Variables declared inside a function are accessible within that function and its nested scopes.

```javascript
function login() {
    const username = "Suman";

    console.log(username);
}

login();

console.log(username);
```

Output:

```plaintext
Suman
ReferenceError
```

Variables declared with `var` inside a function are function-scoped.

## 7.4 Block Scope

A block is a group of statements enclosed within curly braces.

Variables declared with `let` and `const` are block-scoped.

```javascript
if (true) {
    let age = 22;
    const role = "admin";

    console.log(age);
}

console.log(age); // ReferenceError
```

### Difference with var

```javascript
function test() {
    if (true) {
        var a = 10;
        let b = 20;
    }

    console.log(a); // 10
    console.log(b); // ReferenceError
}

test();
```

### Scope comparison

| Scope | Declaration | Accessible bindings |
| --- | --- | --- |
| Global | `const appName = "My App";` | appName |
| Function | `const username = "Suman";` | username, appName |
| Block | `const role = "admin";` | role, username, appName |

## 7.5 Lexical Scope

Lexical scope means that variable accessibility is determined by where functions and blocks are written in the source code, not by where a function is called.

```javascript
const globalValue = 10;

function outer() {
    const outerValue = 20;

    function inner() {
        const innerValue = 30;

        console.log(
            globalValue,
            outerValue,
            innerValue
        );
    }

    inner();
}

outer();
```

Output:

```plaintext
10 20 30
```

The inner function can access variables from its surrounding lexical scopes.

### Important example

```javascript
const name = "Global";

function display() {
    console.log(name);
}

function run() {
    const name = "Local";

    display();
}

run();
```

Output:

```plaintext
Global
```

The `display()` function was defined in the global scope, so it resolves `name` there.

## 7.6 Scope Chain

When JavaScript encounters a variable, it searches for that variable in the current lexical environment. If it is not found, JavaScript searches the surrounding environments until it reaches the outermost scope.

```javascript
const a = 10;

function outer() {
    const b = 20;

    function inner() {
        const c = 30;

        console.log(a + b + c);
    }

    inner();
}

outer();
```

Output:

```plaintext
60
```

**Inner scope**

c = 30

Search surrounding scope

**Outer scope**

b = 20

Search surrounding scope

**Global scope**

a = 10

If a variable cannot be resolved anywhere in the scope chain, accessing it normally produces a `ReferenceError`.

## 7.7 Variable Shadowing

Variable shadowing occurs when an inner scope declares a variable with the same name as a variable in an outer scope.

```javascript
let name = "Global";

function display() {
    let name = "Function";

    if (true) {
        let name = "Block";

        console.log(name);
    }

    console.log(name);
}

display();

console.log(name);
```

Output:

```plaintext
Block
Function
Global
```

Each scope has its own binding for `name`.

### Illegal shadowing

```javascript
let value = 10;

{
    var value = 20;
}
```

This produces a `SyntaxError` because the `var` declaration conflicts with the lexical declaration in the surrounding scope.

## 7.8 Hoisting

Hoisting describes how JavaScript establishes declarations and bindings before executing ordinary statements in a scope.

It does not mean that JavaScript physically moves source code to the top of the file.

### var hoisting

```javascript
console.log(number);

var number = 10;

console.log(number);
```

Output:

```plaintext
undefined
10
```

Conceptually, the binding is initialized with `undefined` before the assignment executes.

### let hoisting

```javascript
console.log(number);

let number = 10;
```

Output:

```plaintext
ReferenceError
```

### const hoisting

```javascript
console.log(number);

const number = 10;
```

Output:

```plaintext
ReferenceError
```

### Function declaration hoisting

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

### Function expression with var

```javascript
greet();

var greet = function () {
    console.log("Hello");
};
```

Output:

```plaintext
TypeError: greet is not a function
```

The variable exists with the value `undefined`, but the function expression has not been assigned yet.

### Hoisting comparison

| Declaration                      | Initial binding state | Accessible before declaration executes |
| -------------------------------- | --------------------- | -------------------------------------- |
| `var`                            | undefined             | Yes                                    |
| `let`                            | Uninitialized         | No                                     |
| `const`                          | Uninitialized         | No                                     |
| Function declaration             | Function object       | Generally yes                          |
| Function expression with `const` | Uninitialized         | No                                     |
| Function expression with `var`   | undefined             | Not callable                           |

## 7.9 Temporal Dead Zone (TDZ)

The Temporal Dead Zone is the period from entering a lexical scope until a `let`, `const` or class binding is initialized.

```javascript
{
    // TDZ begins

    console.log(value); // ReferenceError

    let value = 100;

    // TDZ ends
}
```

Even `typeof` produces a ReferenceError when used on a binding in its TDZ.

```javascript
console.log(typeof value); // ReferenceError

let value = 10;
```

However:

```javascript
console.log(typeof unknownVariable);
```

Output:

```plaintext
undefined
```

An undeclared identifier and an uninitialized lexical binding are different.

## 7.10 Execution Context

An execution context is a specification-level structure used to track the evaluation of JavaScript code.

It maintains information about variables, lexical environments, function execution and other execution state.

### Common execution contexts

| Type                       | Purpose                         |
| -------------------------- | ------------------------------- |
| Global execution context   | Executes global script code     |
| Function execution context | Executes a function invocation  |
| Module execution context   | Evaluates module code           |
| Eval execution context     | Evaluates appropriate eval code |

### Conceptual execution phases

**Creation or initialization phase:** Establishes relevant bindings and execution environments.

**Execution phase:** Evaluates statements, performs assignments and invokes functions.

### Example

```javascript
var x = 10;

function square(number) {
    var result = number * number;

    return result;
}

var answer = square(x);

console.log(answer);
```

### Global initialization

| Identifier | Initial value   |
| ---------- | --------------- |
| x          | undefined       |
| square     | Function object |
| answer     | undefined       |

### Function execution

| Identifier   | Value                         |
| ------------ | ----------------------------- |
| number       | 10                            |
| result       | Initially undefined, then 100 |
| Return value | 100                           |

Finally, `answer` receives `100`.

## 7.11 Call Stack

The call stack tracks active execution contexts and follows the LIFO principle: Last In, First Out.

```javascript
function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.log("Hello");
}

first();
```

### Initial call stack snapshot

| Step | State | Stack |
| --- | --- | --- |
| 1/10 | Global execution begins | Global |

### Stack overflow

```javascript
function repeat() {
    repeat();
}

repeat();
```

This eventually produces an error such as:

```plaintext
RangeError: Maximum call stack size exceeded
```

The function keeps calling itself without terminating.

## 7.12 Closures

A closure is a function together with access to its surrounding lexical environment.

A function can retain access to outer variables even after the outer function has finished executing.

### Basic example

```javascript
function outer() {
    const message = "Hello JavaScript";

    function inner() {
        console.log(message);
    }

    return inner;
}

const greet = outer();

greet();
```

Output:

```plaintext
Hello JavaScript
```

Although `outer()` has finished, `inner()` still has access to `message`.

### Example 2: Private counter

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

### Example 3: Independent closures

```javascript
const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2

console.log(counter2()); // 1
```

Each invocation of `createCounter()` creates an independent lexical environment.

### Independent closure state

| Counter | Initial private count |
| --- | --- |
| counter1 | 0 |
| counter2 | 0 |

Each counter maintains its own independent state.

### Example 4: Data encapsulation

```javascript
function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            if (amount > 0) {
                balance += amount;
            }
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount(1000);

account.deposit(500);

console.log(account.getBalance());
```

Output:

```plaintext
1500
```

The balance cannot be directly accessed through an ordinary property of the returned object.

### Closures in real-world development

| Application          | Purpose                        |
| -------------------- | ------------------------------ |
| React hooks          | Capture values from a render   |
| Event handlers       | Remember surrounding variables |
| Debouncing           | Preserve timer state           |
| Memoization          | Preserve cached results        |
| Function factories   | Generate configured functions  |
| Data encapsulation   | Hide internal state            |
| Middleware factories | Preserve configuration         |

Closures will be explored further in Chapter 24.
