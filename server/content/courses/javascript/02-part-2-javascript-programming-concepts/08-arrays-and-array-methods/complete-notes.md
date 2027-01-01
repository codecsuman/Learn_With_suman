---
{
  "schemaVersion": 1,
  "id": "javascript-part-2-programming-concepts-arrays-and-array-methods-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 8: Arrays and Array Methods — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 2",
    "Chapter 8"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 8: Arrays and Array Methods",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# Chapter 8: Arrays and Array Methods

Arrays and array methods are among the most important JavaScript concepts for React, Node.js, API handling and database-driven applications.

## 8.1 Creating and Accessing Arrays

An array is an ordered, zero-indexed collection of values.

```javascript
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React"
];
```

Index 0

HTML

Index 1

CSS

Index 2

JavaScript

Index 3

React

Array length = 4. Last index = 3.

### Accessing elements

```javascript
console.log(skills[0]); // HTML
console.log(skills[2]); // JavaScript
console.log(skills.length); // 4
```

### Accessing the last element

```javascript
console.log(skills[skills.length - 1]);

console.log(skills.at(-1));
```

Both return:

```plaintext
React
```

### Updating elements

```javascript
skills[1] = "Tailwind CSS";

console.log(skills);
```

Output:

```javascript
["HTML", "Tailwind CSS", "JavaScript", "React"]
```

### Array of objects

```javascript
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1500 }
];

console.log(products[0].name);
```

Output:

```plaintext
Laptop
```

Arrays of objects are commonly used to represent API responses and database records.

## 8.2 Adding and Removing Elements

JavaScript provides several built-in methods for modifying arrays.

| Method      | Operation                 | Mutates original array |
| ----------- | ------------------------- | ---------------------- |
| `push()`    | Add at end                | Yes                    |
| `pop()`     | Remove from end           | Yes                    |
| `unshift()` | Add at beginning          | Yes                    |
| `shift()`   | Remove from beginning     | Yes                    |
| `splice()`  | Insert, remove or replace | Yes                    |
| `slice()`   | Extract a portion         | No                     |

## 8.3 push() and pop()

### push()

Adds one or more elements to the end and returns the new array length.

```javascript
const skills = ["HTML", "CSS"];

const length = skills.push("JavaScript");

console.log(skills);
console.log(length);
```

Output:

```plaintext
["HTML", "CSS", "JavaScript"]
3
```

### pop()

Removes and returns the last element.

```javascript
const skills = ["HTML", "CSS", "JavaScript"];

const removed = skills.pop();

console.log(removed);
console.log(skills);
```

Output:

```plaintext
JavaScript
["HTML", "CSS"]
```

## 8.4 shift() and unshift()

### shift()

Removes and returns the first element.

```javascript
const tasks = ["Task 1", "Task 2", "Task 3"];

const completed = tasks.shift();

console.log(completed);
console.log(tasks);
```

Output:

```plaintext
Task 1
["Task 2", "Task 3"]
```

### unshift()

Adds elements at the beginning and returns the new length.

```javascript
const tasks = ["Task 2", "Task 3"];

tasks.unshift("Task 1");

console.log(tasks);
```

Output:

```plaintext
["Task 1", "Task 2", "Task 3"]
```

### Array operations: initial state

| Index | Value |
| --- | --- |
| 0 | 10 |
| 1 | 20 |
| 2 | 30 |

Initial array: `[10, 20, 30]`. Length: **3**. Operations: `push()`, `pop()`, `unshift()` and `shift()`.

## 8.5 slice() and splice()

### slice()

Extracts a portion of an array without modifying the original.

Syntax:

```javascript
array.slice(start, end);
```

The start index is inclusive, and the end index is exclusive.

```javascript
const numbers = [10, 20, 30, 40, 50];

const result = numbers.slice(1, 4);

console.log(result);
console.log(numbers);
```

Output:

```plaintext
[20, 30, 40]
[10, 20, 30, 40, 50]
```

Negative indexes count from the end.

```javascript
console.log(numbers.slice(-2));
```

Output:

```plaintext
[40, 50]
```

### splice()

Modifies an array by removing, inserting or replacing elements.

Syntax:

```javascript
array.splice(start, deleteCount, ...items);
```

Removing elements:

```javascript
const numbers = [10, 20, 30, 40];

const removed = numbers.splice(1, 2);

console.log(numbers);
console.log(removed);
```

Output:

```plaintext
[10, 40]
[20, 30]
```

Inserting elements:

```javascript
const numbers = [10, 40];

numbers.splice(1, 0, 20, 30);

console.log(numbers);
```

Output:

```plaintext
[10, 20, 30, 40]
```

Replacing elements:

```javascript
const numbers = [10, 20, 30];

numbers.splice(1, 1, 100);

console.log(numbers);
```

Output:

```plaintext
[10, 100, 30]
```

### slice vs splice

| Feature           | slice()         | splice()              |
| ----------------- | --------------- | --------------------- |
| Modifies original | No              | Yes                   |
| Extracts elements | Yes             | Yes, by removing them |
| Inserts elements  | No              | Yes                   |
| Second argument   | End index       | Delete count          |
| Return value      | Extracted array | Removed elements      |

## 8.6 map()

The `map()` method creates a new array by transforming each existing element using a callback function.

### Syntax

```javascript
array.map((element, index, array) => {
    return transformedValue;
});
```

### Example 1: Double numbers

```javascript
const numbers = [1, 2, 3, 4];

const result = numbers.map(number => number * 2);

console.log(result);
```

Output:

```plaintext
[2, 4, 6, 8]
```

### Mapping each value to twice its value

| Original | Transformed |
| --- | --- |
| 1 | 2 |
| 2 | 4 |
| 3 | 6 |
| 4 | 8 |

### Example 2: Extract user names

```javascript
const users = [
    { id: 1, name: "Suman" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Amit" }
];

const names = users.map(user => user.name);

console.log(names);
```

Output:

```plaintext
["Suman", "Rahul", "Amit"]
```

### Example 3: Apply product discounts

```javascript
const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 1000 }
];

const discountedProducts = products.map(product => ({
    ...product,
    price: product.price * 0.9
}));

console.log(discountedProducts);
```

Output:

```javascript
[
    { name: "Laptop", price: 45000 },
    { name: "Mouse", price: 900 }
]
```

### Example 4: React list rendering

```jsx
function ProductList({ products }) {
    return (
        <div>
            {products.map(product => (
                <div key={product.id}>
                    <h2>{product.name}</h2>
                    <p>₹{product.price}</p>
                </div>
            ))}
        </div>
    );
}
```

`map()` is extensively used to render product cards, users, posts, jobs and messages in React.

## 8.7 filter()

The `filter()` method creates a new array containing elements that satisfy a condition.

### Syntax

```javascript
array.filter((element, index, array) => {
    return condition;
});
```

### Example 1: Even numbers

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const even = numbers.filter(number => number % 2 === 0);

console.log(even);
```

Output:

```plaintext
[2, 4, 6]
```

### Example 2: Available products

```javascript
const products = [
    { name: "Laptop", available: true },
    { name: "Mouse", available: false },
    { name: "Keyboard", available: true }
];

const available = products.filter(
    product => product.available
);

console.log(available);
```

### Example 3: Search functionality

```javascript
const skills = [
    "JavaScript",
    "Java",
    "React",
    "Node.js"
];

const query = "java";

const results = skills.filter(skill =>
    skill.toLowerCase().includes(query.toLowerCase())
);

console.log(results);
```

Output:

```plaintext
["JavaScript", "Java"]
```

### Product filtering snapshot: maximum price ₹20,000

| Product | Price |
| --- | --- |
| Laptop | ₹50,000 |
| Mobile | ₹20,000 |
| Monitor | ₹12,000 |
| Keyboard | ₹1,500 |
| Mouse | ₹500 |

Four products match: `["Mobile", "Monitor", "Keyboard", "Mouse"]`.

## 8.8 reduce()

The `reduce()` method combines array elements into a single accumulated result.

The result can be a number, string, object, array or another value.

### Syntax

```javascript
array.reduce(
    (accumulator, currentValue, index, array) => {
        return updatedAccumulator;
    },
    initialValue
);
```

### Example 1: Sum of numbers

```javascript
const numbers = [10, 20, 30, 40];

const total = numbers.reduce(
    (accumulator, current) => accumulator + current,
    0
);

console.log(total);
```

Output:

```plaintext
100
```

### Step-by-step working

| Iteration | Accumulator | Current value | Returned value |
| --------- | ----------- | ------------- | -------------- |
| 1         | 0           | 10            | 10             |
| 2         | 10          | 20            | 30             |
| 3         | 30          | 30            | 60             |
| 4         | 60          | 40            | 100            |

### Initial reduce state

| Array | Accumulator | Next current value | First calculation |
| --- | --- | --- | --- |
| `[10, 20, 30, 40]` | 0 | 10 | 0 + 10 = 10 |

### Example 2: Shopping cart total

```javascript
const cart = [
    { price: 500, quantity: 2 },
    { price: 1000, quantity: 3 }
];

const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
);

console.log(total);
```

Output:

```plaintext
4000
```

### Example 3: Frequency counting

```javascript
const skills = [
    "JavaScript",
    "React",
    "JavaScript",
    "Node.js",
    "React"
];

const frequency = skills.reduce((acc, skill) => {
    acc[skill] = (acc[skill] ?? 0) + 1;

    return acc;
}, Object.create(null));

console.log(frequency);
```

Result:

```javascript
{
    JavaScript: 2,
    React: 2,
    "Node.js": 1
}
```

### Example 4: Group users by role

```javascript
const users = [
    { name: "Suman", role: "admin" },
    { name: "Rahul", role: "student" },
    { name: "Amit", role: "student" }
];

const grouped = users.reduce((acc, user) => {
    if (!acc[user.role]) {
        acc[user.role] = [];
    }

    acc[user.role].push(user.name);

    return acc;
}, Object.create(null));

console.log(grouped);
```

Result:

```javascript
{
    admin: ["Suman"],
    student: ["Rahul", "Amit"]
}
```

**Best practice:** Provide an initial accumulator value, especially when an array might be empty.

## 8.9 forEach()

The `forEach()` method executes a callback for each existing array element.

```javascript
const skills = ["HTML", "CSS", "JavaScript"];

skills.forEach((skill, index) => {
    console.log(index, skill);
});
```

Output:

```plaintext
0 HTML
1 CSS
2 JavaScript
```

### Practical example

```javascript
const users = [
    { name: "Suman", active: true },
    { name: "Rahul", active: false }
];

users.forEach(user => {
    console.log(`${user.name}: ${user.active}`);
});
```

### map() vs forEach()

| Feature              | map()          | forEach()               |
| -------------------- | -------------- | ----------------------- |
| Return value         | New array      | undefined               |
| Primary purpose      | Transformation | Perform an operation    |
| Method chaining      | Yes            | Not on its return value |
| React list rendering | Recommended    | Not suitable directly   |
| Break statement      | Not supported  | Not supported           |

`forEach()` does not wait for asynchronous callbacks to finish. For sequential asynchronous operations, use `for...of` with `await`.

## 8.10 find() and findIndex()

### find()

Returns the first element that satisfies a condition.

```javascript
const users = [
    { id: 1, name: "Suman" },
    { id: 2, name: "Rahul" }
];

const user = users.find(user => user.id === 2);

console.log(user);
```

Output:

```javascript
{ id: 2, name: "Rahul" }
```

Returns `undefined` if no matching element exists.

### findIndex()

Returns the index of the first matching element.

```javascript
const numbers = [10, 20, 30, 40];

const index = numbers.findIndex(number => number > 25);

console.log(index);
```

Output:

```plaintext
2
```

Returns `-1` if no match exists.

### find() vs filter()

```javascript
const numbers = [10, 20, 30, 40];

console.log(numbers.find(n => n > 15));
console.log(numbers.filter(n => n > 15));
```

Output:

```plaintext
20
[20, 30, 40]
```

## 8.11 some() and every()

### some()

Returns true if at least one element satisfies the condition.

```javascript
const users = [
    { role: "student" },
    { role: "admin" }
];

const hasAdmin = users.some(user => user.role === "admin");

console.log(hasAdmin);
```

Output:

```plaintext
true
```

### every()

Returns true if all existing elements satisfy the condition.

```javascript
const marks = [60, 70, 80, 90];

const allPassed = marks.every(mark => mark >= 40);

console.log(allPassed);
```

Output:

```plaintext
true
```

### Product availability snapshot

| Check | Result |
| --- | --- |
| At least one available? `some()` | true |
| All products available? `every()` | false |

For empty arrays, `some()` returns false and `every()` returns true.

## 8.12 sort()

The `sort()` method sorts an array in place and returns the same array.

### String sorting

```javascript
const names = ["Rahul", "Amit", "Suman"];

names.sort();

console.log(names);
```

Output:

```plaintext
["Amit", "Rahul", "Suman"]
```

### Numeric sorting problem

```javascript
const numbers = [100, 20, 5, 30];

numbers.sort();

console.log(numbers);
```

Output:

```plaintext
[100, 20, 30, 5]
```

By default, values are compared as strings using UTF-16 code unit ordering.

### Numeric ascending order

```javascript
numbers.sort((a, b) => a - b);
```

Result:

```plaintext
[5, 20, 30, 100]
```

### Numeric descending order

```javascript
numbers.sort((a, b) => b - a);
```

Result:

```plaintext
[100, 30, 20, 5]
```

### Comparator behaviour

| Return value | Meaning                   |
| ------------ | ------------------------- |
| Negative     | a comes before b          |
| Positive     | b comes before a          |
| Zero         | Keep their relative order |

### Sorting products

```javascript
const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 }
];

products.sort((a, b) => a.price - b.price);
```

### Non-mutating sorting

```javascript
const sorted = [...products].sort(
    (a, b) => a.price - b.price
);
```

Modern JavaScript also provides:

```javascript
const sorted = products.toSorted(
    (a, b) => a.price - b.price
);
```

### Products sorted by ascending price

| Product | Price |
| --- | --- |
| Mouse | ₹500 |
| Keyboard | ₹1,500 |
| Monitor | ₹12,000 |
| Laptop | ₹50,000 |

## 8.13 includes()

Checks whether an array contains a particular value.

```javascript
const skills = ["HTML", "CSS", "JavaScript"];

console.log(skills.includes("JavaScript"));
console.log(skills.includes("Python"));
```

Output:

```plaintext
true
false
```

### Practical example: Permission checking

```javascript
const allowedRoles = ["admin", "recruiter"];

const role = "admin";

if (allowedRoles.includes(role)) {
    console.log("Access granted");
}
```

Actual authorization must still be enforced on the backend.

## 8.14 Array Destructuring

Array destructuring extracts elements into individual variables.

```javascript
const skills = ["HTML", "CSS", "JavaScript"];

const [first, second, third] = skills;

console.log(first);
console.log(second);
```

Output:

```plaintext
HTML
CSS
```

### Skipping elements

```javascript
const numbers = [10, 20, 30];

const [first, , third] = numbers;

console.log(first, third);
```

Output:

```plaintext
10 30
```

### Default values

```javascript
const [a, b = 100] = [10];

console.log(a, b);
```

Output:

```plaintext
10 100
```

### Rest destructuring

```javascript
const [first, ...remaining] = [10, 20, 30, 40];

console.log(remaining);
```

Output:

```plaintext
[20, 30, 40]
```

### Swapping variables

```javascript
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a, b);
```

Output:

```plaintext
20 10
```

### React useState

```javascript
const [count, setCount] = useState(0);
```

This uses array destructuring to extract the state value and state update function.

## 8.15 Array Immutability

Immutability means creating updated values without modifying the existing data.

JavaScript arrays are mutable by default, but immutable update patterns are particularly important in React.

### Adding an element

```javascript
const numbers = [1, 2, 3];

const updated = [...numbers, 4];
```

### Removing an element

```javascript
const numbers = [1, 2, 3, 4];

const updated = numbers.filter(n => n !== 3);
```

### Updating an element

```javascript
const numbers = [1, 2, 3];

const updated = numbers.map(n =>
    n === 2 ? 20 : n
);
```

### React state update

```javascript
setProducts(previousProducts =>
    previousProducts.map(product =>
        product.id === 2
            ? { ...product, price: 2000 }
            : product
    )
);
```

### Mutable vs immutable methods

| Mutable          | Non-mutating alternative  |
| ---------------- | ------------------------- |
| `push()`         | Spread, `concat()`        |
| `pop()`          | `slice(0, -1)`            |
| `shift()`        | `slice(1)`                |
| `unshift()`      | Spread                    |
| `splice()`       | `toSpliced()`, `filter()` |
| `sort()`         | `toSorted()`              |
| `reverse()`      | `toReversed()`            |
| Index assignment | `with()`, `map()`         |

## 8.16 Copying Arrays

### Reference assignment

```javascript
const original = [1, 2, 3];

const copy = original;

copy.push(4);

console.log(original);
```

Output:

```plaintext
[1, 2, 3, 4]
```

This is not an independent copy.

### Shallow copying methods

```javascript
const copy1 = [...original];

const copy2 = original.slice();

const copy3 = Array.from(original);

const copy4 = original.concat();
```

### Nested array problem

```javascript
const original = [
    { name: "Suman" }
];

const copy = [...original];

copy[0].name = "Rahul";

console.log(original[0].name);
```

Output:

```plaintext
Rahul
```

The outer array is copied, but the nested object is shared.

### Deep copying

```javascript
const copy = structuredClone(original);
```

This creates an independent copy of supported nested data structures.

## 8.17 Important Array Methods Summary

| Method        | Purpose                     | Return value         |
| ------------- | --------------------------- | -------------------- |
| `map()`       | Transform elements          | Array                |
| `filter()`    | Select matching elements    | Array                |
| `reduce()`    | Accumulate results          | Accumulated value    |
| `forEach()`   | Perform an operation        | undefined            |
| `find()`      | Find first matching element | Element or undefined |
| `findIndex()` | Find matching index         | Number               |
| `some()`      | Check any element           | Boolean              |
| `every()`     | Check all elements          | Boolean              |
| `includes()`  | Check value existence       | Boolean              |
| `sort()`      | Sort elements               | Same array           |
| `slice()`     | Extract elements            | Array                |
| `splice()`    | Modify array                | Removed elements     |

### Comparison: map, filter and reduce

| Method | Input | Result |
| --- | --- | --- |
| map(): double each value | `[1, 2, 3, 4, 5]` | `[2, 4, 6, 8, 10]` |
| filter(): keep even values | `[1, 2, 3, 4, 5]` | `[2, 4]` |
| reduce(): add all values | `[1, 2, 3, 4, 5]` | 15 |

### Method chaining

```javascript
const products = [
    { name: "Laptop", price: 50000, available: true },
    { name: "Mouse", price: 500, available: false },
    { name: "Keyboard", price: 1500, available: true }
];

const total = products
    .filter(product => product.available)
    .map(product => product.price)
    .reduce((sum, price) => sum + price, 0);

console.log(total);
```

Output:

```plaintext
51500
```

This combines filtering, transformation and accumulation into a single data-processing pipeline.
