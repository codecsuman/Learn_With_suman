---
{
  "schemaVersion": 1,
  "id": "javascript-part-1-foundations-conditional-statements-and-loops-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 5: Conditional Statements and Loops — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 1",
    "Chapter 5"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 5: Conditional Statements and Loops",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# Chapter 5: Conditional Statements and Loops

## 5.1 Conditional Statements

Conditional statements allow a program to make decisions based on conditions.

For example, a website may display a dashboard when a user is authenticated or a login page when they are not.

## 5.2 If Statement

The `if` statement executes a block of code when its condition is truthy.

Syntax:

```javascript
if (condition) {
    // Execute code
}
```

Example:

```javascript
const age = 20;

if (age >= 18) {
    console.log("Eligible to vote");
}
```

Output:

```plaintext
Eligible to vote
```

## 5.3 If-Else Statement

The `if-else` statement chooses between two blocks of code.

Example:

```javascript
const isLoggedIn = false;

if (isLoggedIn) {
    console.log("Welcome to dashboard");
} else {
    console.log("Please login");
}
```

Output:

```plaintext
Please login
```

## 5.4 Else-If Statement

The `else if` statement allows multiple conditions to be checked sequentially.

```javascript
const marks = 82;

if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else if (marks >= 40) {
    console.log("Grade D");
} else {
    console.log("Fail");
}
```

Output:

```plaintext
Grade A
```

Once a condition evaluates to true, the remaining branches are skipped.

### Grade calculation for 82/100

| Condition | Result |
| --- | --- |
| marks >= 90 | False |
| marks >= 80 | A |
| marks >= 70 | Skipped |
| marks >= 60 | Skipped |
| marks >= 40 | Skipped |
| else | Skipped |

Final grade: **A**.

## 5.5 Nested Conditions

A nested condition is a conditional statement inside another conditional statement.

```javascript
const isLoggedIn = true;
const role = "admin";

if (isLoggedIn) {

    if (role === "admin") {
        console.log("Admin dashboard");
    } else {
        console.log("User dashboard");
    }

} else {
    console.log("Please login");
}
```

Output:

```plaintext
Admin dashboard
```

### Practical example: Role-based access

| Login state | User role | Conditional interface rendered |
| --- | --- | --- |
| User is logged in | Admin | Admin Dashboard |

In real applications, backend authorization must also be enforced. Frontend conditional rendering alone does not provide security.

## 5.6 Switch Statement

A switch statement compares an expression against multiple case values using strict equality semantics.

Syntax:

```javascript
switch (expression) {
    case value1:
        // Code
        break;

    case value2:
        // Code
        break;

    default:
        // Default code
}
```

### Example: User role

```javascript
const role = "recruiter";

switch (role) {

    case "admin":
        console.log("Admin Dashboard");
        break;

    case "student":
        console.log("Student Dashboard");
        break;

    case "recruiter":
        console.log("Recruiter Dashboard");
        break;

    default:
        console.log("Invalid Role");
}
```

Output:

```plaintext
Recruiter Dashboard
```

### Multiple cases

```javascript
const day = "Sunday";

switch (day) {

    case "Saturday":
    case "Sunday":
        console.log("Weekend");
        break;

    default:
        console.log("Working day");
}
```

Output:

```plaintext
Weekend
```

Without `break`, execution can fall through into the next case.

### If-else vs switch

| If-else                      | Switch                                 |
| ---------------------------- | -------------------------------------- |
| Supports complex conditions  | Best for discrete matching values      |
| Supports ranges              | Uses strict equality matching          |
| Flexible Boolean expressions | Often cleaner for multiple fixed cases |
| Suitable for validation      | Suitable for roles and status values   |

## 5.7 Truthy and Falsy Values

JavaScript converts values into Boolean values when evaluating conditions.

### Falsy values

The commonly encountered falsy values are:

```javascript
false
0
-0
0n
""
null
undefined
NaN
```

Browsers also have the unusual legacy falsy object `document.all`.

### Truthy values

Almost every other value is truthy, including:

```javascript
true
1
-10
"Hello"
"0"
"false"
[]
{}
Infinity
```

### Example

```javascript
const username = "";

if (username) {
    console.log("Username exists");
} else {
    console.log("Username is missing");
}
```

Output:

```plaintext
Username is missing
```

### Important array mistake

```javascript
const products = [];

if (products) {
    console.log("Products available");
}
```

An empty array is truthy, so this condition executes.

Correct approach:

```javascript
if (products.length > 0) {
    console.log("Products available");
} else {
    console.log("No products found");
}
```

## 5.8 Introduction to Loops

Loops repeatedly execute a block of code until a condition changes or an iterable is exhausted.

JavaScript provides several looping structures.

| Loop       | Best use                         |
| ---------- | -------------------------------- |
| `for`      | Known number of iterations       |
| `while`    | Condition-based repetition       |
| `do-while` | Execute at least once            |
| `for...of` | Iterate iterable values          |
| `for...in` | Iterate enumerable property keys |

## 5.9 For Loop

A `for` loop generally consists of initialization, condition and update expressions.

Syntax:

```javascript
for (initialization; condition; update) {
    // Loop body
}
```

Example:

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Output:

```plaintext
1
2
3
4
5
```

### Internal working

Initialization: `i = 1`.

### Step-by-step execution

For `for (let i = 1; i <= 5; i++)`, the initial value of `i` is **1** and the condition `i <= 5` is **true**. The output shown above is **1, 2, 3, 4, 5**.

### Example: Iterating products

```javascript
const products = ["Laptop", "Mobile", "Keyboard"];

for (let i = 0; i < products.length; i++) {
    console.log(products[i]);
}
```

Output:

```plaintext
Laptop
Mobile
Keyboard
```

### Example: Calculating total price

```javascript
const prices = [500, 1000, 1500];

let total = 0;

for (let i = 0; i < prices.length; i++) {
    total += prices[i];
}

console.log(total);
```

Output:

```plaintext
3000
```

## 5.10 While Loop

A while loop repeatedly executes code while its condition remains truthy.

Syntax:

```javascript
while (condition) {
    // Code
}
```

Example:

```javascript
let count = 1;

while (count <= 5) {
    console.log(count);
    count++;
}
```

Output:

```plaintext
1
2
3
4
5
```

### Practical example: Processing pending tasks

```javascript
let pendingTasks = 3;

while (pendingTasks > 0) {
    console.log("Processing task");

    pendingTasks--;
}

console.log("All tasks completed");
```

Output:

```plaintext
Processing task
Processing task
Processing task
All tasks completed
```

Always ensure the loop condition can eventually become false.

## 5.11 Do-While Loop

A do-while loop executes its body at least once before checking the condition.

Syntax:

```javascript
do {
    // Code
} while (condition);
```

Example:

```javascript
let count = 10;

do {
    console.log(count);
    count++;
} while (count < 5);
```

Output:

```plaintext
10
```

Even though the condition is false, the loop body executes once.

### While vs do-while

**While**

Check condition

Execute if true

May execute zero times

**Do-while**

Execute body

Check condition

Executes at least once

## 5.12 For-of Loop

The `for...of` loop iterates over values from iterable objects.

### Array example

```javascript
const skills = ["HTML", "CSS", "JavaScript"];

for (const skill of skills) {
    console.log(skill);
}
```

Output:

```plaintext
HTML
CSS
JavaScript
```

### String example

```javascript
for (const character of "Hello") {
    console.log(character);
}
```

Output:

```plaintext
H
e
l
l
o
```

### Array of objects

```javascript
const users = [
    { name: "Suman", role: "admin" },
    { name: "Rahul", role: "student" }
];

for (const user of users) {
    console.log(user.name, user.role);
}
```

Output:

```plaintext
Suman admin
Rahul student
```

### Accessing index and value

```javascript
const skills = ["HTML", "CSS", "JavaScript"];

for (const [index, skill] of skills.entries()) {
    console.log(index, skill);
}
```

Output:

```plaintext
0 HTML
1 CSS
2 JavaScript
```

## 5.13 For-in Loop

The `for...in` loop iterates over enumerable string property keys of an object, including inherited enumerable properties.

```javascript
const user = {
    name: "Suman",
    age: 22,
    role: "developer"
};

for (const key in user) {
    console.log(key, user[key]);
}
```

Output:

```plaintext
name Suman
age 22
role developer
```

To restrict iteration to an object's own properties:

```javascript
for (const key in user) {

    if (Object.hasOwn(user, key)) {
        console.log(key, user[key]);
    }

}
```

### For-in vs for-of

```javascript
const skills = ["HTML", "CSS", "JavaScript"];

for (const index in skills) {
    console.log(index);
}
```

Output:

```plaintext
0
1
2
```

```javascript
for (const skill of skills) {
    console.log(skill);
}
```

Output:

```plaintext
HTML
CSS
JavaScript
```

| Feature         | for-in                               | for-of                  |
| --------------- | ------------------------------------ | ----------------------- |
| Iterates        | Property keys                        | Iterable values         |
| Arrays          | Index keys and enumerable properties | Values                  |
| Plain objects   | Supported                            | Not iterable by default |
| Strings         | Enumerable index keys                | Characters/code points  |
| Map and Set     | Not suitable for entries             | Supported               |
| Recommended use | Object properties                    | Arrays and iterables    |

## 5.14 Break Statement

The `break` statement immediately exits the nearest enclosing loop or switch.

```javascript
for (let i = 1; i <= 10; i++) {

    if (i === 5) {
        break;
    }

    console.log(i);
}
```

Output:

```plaintext
1
2
3
4
```

### Practical example: Finding a product

```javascript
const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Keyboard" }
];

for (const product of products) {

    if (product.id === 2) {
        console.log(product.name);
        break;
    }

}
```

Output:

```plaintext
Mobile
```

## 5.15 Continue Statement

The `continue` statement skips the remaining code in the current iteration and moves to the next iteration.

```javascript
for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log(i);
}
```

Output:

```plaintext
1
2
4
5
```

### Practical example: Skip unavailable products

```javascript
const products = [
    { name: "Laptop", available: true },
    { name: "Mobile", available: false },
    { name: "Keyboard", available: true }
];

for (const product of products) {

    if (!product.available) {
        continue;
    }

    console.log(product.name);
}
```

Output:

```plaintext
Laptop
Keyboard
```

### Break example: stop when i equals 4

| i | Action |
| --- | --- |
| 1 | Print |
| 2 | Print |
| 3 | Print |
| 4 | Stop |
| 5–10 | Not run |


Console output

1 2 3
