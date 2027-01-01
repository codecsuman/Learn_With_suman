---
{
  "schemaVersion": 1,
  "id": "javascript-part-1-foundations-operators-and-expressions-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 4: Operators and Expressions — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 1",
    "Chapter 4"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 4: Operators and Expressions",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# Chapter 4: Operators and Expressions

## 4.1 What are Operators?

Operators are symbols or keywords that perform operations on values.

```javascript
const result = 10 + 20;
```

Here, `10` and `20` are operands, `+` is an operator, and `10 + 20` is an expression.

An expression produces a value.

## 4.2 Arithmetic Operators

| Operator | Meaning        | Example  | Result |
| -------- | -------------- | -------- | ------ |
| `+`      | Addition       | `10 + 3` | 13     |
| `-`      | Subtraction    | `10 - 3` | 7      |
| `*`      | Multiplication | `10 * 3` | 30     |
| `/`      | Division       | `10 / 2` | 5      |
| `%`      | Remainder      | `10 % 3` | 1      |
| `**`     | Exponentiation | `2 ** 3` | 8      |

### Example: E-commerce calculation

```javascript
const price = 2000;
const quantity = 3;
const discountPercentage = 10;

const subtotal = price * quantity;
const discount = subtotal * discountPercentage / 100;
const total = subtotal - discount;

console.log(total);
```

Output:

```plaintext
5400
```

### Shopping cart calculation

| Item | Value |
| --- | --- |
| Product price | ₹2,000 |
| Quantity | 3 |
| Discount | 10% |
| Subtotal | ₹6,000 |
| Discount amount | −₹600 |
| Final price | ₹5,400 |

## 4.3 Assignment Operators

Assignment operators assign or update variable values.

| Operator | Example   | Equivalent   |
| -------- | --------- | ------------ |
| `=`      | `x = 10`  | Assign 10    |
| `+=`     | `x += 5`  | `x = x + 5`  |
| `-=`     | `x -= 5`  | `x = x - 5`  |
| `*=`     | `x *= 5`  | `x = x * 5`  |
| `/=`     | `x /= 5`  | `x = x / 5`  |
| `%=`     | `x %= 5`  | `x = x % 5`  |
| `**=`    | `x **= 2` | `x = x ** 2` |

Example:

```javascript
let balance = 1000;

balance += 500;
balance -= 200;

console.log(balance);
```

Output:

```plaintext
1300
```

### Logical assignment operators

```javascript
let username = "";

username ||= "Guest";

console.log(username);
```

Output:

```plaintext
Guest
```

| Operator  | Assignment condition               |
| --------- | ---------------------------------- |
| `\|\|=` | Current value is falsy             |
| `&&=`     | Current value is truthy            |
| `??=`     | Current value is null or undefined |

## 4.4 Comparison Operators

Comparison operators compare values and return a Boolean.

| Operator | Meaning               | Example     | Result |
| -------- | --------------------- | ----------- | ------ |
| `==`     | Loose equality        | `5 == "5"`  | true   |
| `===`    | Strict equality       | `5 === "5"` | false  |
| `!=`     | Loose inequality      | `5 != "5"`  | false  |
| `!==`    | Strict inequality     | `5 !== "5"` | true   |
| `>`      | Greater than          | `10 > 5`    | true   |
| `<`      | Less than             | `10 < 5`    | false  |
| `>=`     | Greater than or equal | `10 >= 10`  | true   |
| `<=`     | Less than or equal    | `5 <= 10`   | true   |

### Loose equality vs strict equality

```javascript
console.log(10 == "10");  // true
console.log(10 === "10"); // false
```

Loose equality can perform type coercion. Strict equality does not perform type coercion.

### Object comparison

```javascript
console.log({ name: "Suman" } === { name: "Suman" });
```

Output:

```plaintext
false
```

Although their contents are identical, they are different objects.

```javascript
const user1 = { name: "Suman" };
const user2 = user1;

console.log(user1 === user2);
```

Output:

```plaintext
true
```

## 4.5 Logical Operators

Logical operators are used to combine conditions and select values.

| Operator | Name        |
| -------- | ----------- |
| `&&`     | Logical AND |
| `\|\|` | Logical OR  |
| `!`      | Logical NOT |

### Logical AND

```javascript
const isLoggedIn = true;
const isAdmin = true;

console.log(isLoggedIn && isAdmin);
```

Output:

```plaintext
true
```

### Logical OR

```javascript
const isAdmin = false;
const isModerator = true;

console.log(isAdmin || isModerator);
```

Output:

```plaintext
true
```

### Logical NOT

```javascript
const isLoggedIn = false;

console.log(!isLoggedIn);
```

Output:

```plaintext
true
```

### Truth table

| A     | B     | A && B | A \|\| B |
| ----- | ----- | ------ | -------- |
| true  | true  | true   | true     |
| true  | false | false  | true     |
| false | true  | false  | true     |
| false | false | false  | false    |

### Short-circuit evaluation

Logical AND returns the first falsy operand or the last operand.

```javascript
console.log("Hello" && "World"); // World
console.log(0 && "World");       // 0
```

Logical OR returns the first truthy operand or the last operand.

```javascript
console.log("" || "Guest");       // Guest
console.log("Suman" || "Guest");  // Suman
```

React commonly uses logical AND for conditional rendering.

```jsx
{isLoggedIn && <Dashboard />}
```

## 4.6 Ternary Operator

The ternary operator is a compact conditional expression.

Syntax:

```javascript
condition ? valueIfTrue : valueIfFalse;
```

Example:

```javascript
const age = 20;

const status = age >= 18 ? "Adult" : "Minor";

console.log(status);
```

Output:

```plaintext
Adult
```

React example:

```jsx
<button>
    {isLoggedIn ? "Logout" : "Login"}
</button>
```

Avoid deeply nested ternary expressions because they reduce readability.

## 4.7 Increment and Decrement

### Increment

```javascript
let count = 5;

count++;

console.log(count);
```

Output:

```plaintext
6
```

### Decrement

```javascript
let count = 5;

count--;

console.log(count);
```

Output:

```plaintext
4
```

### Prefix vs postfix

```javascript
let a = 5;
let b = ++a;

console.log(a); // 6
console.log(b); // 6
```

Prefix increments the value before producing the expression result.

```javascript
let a = 5;
let b = a++;

console.log(a); // 6
console.log(b); // 5
```

Postfix produces the original value before incrementing it.

| Expression | Original x | Expression result | Final x |
| ---------- | ---------- | ----------------- | ------- |
| `++x`      | 5          | 6                 | 6       |
| `x++`      | 5          | 5                 | 6       |
| `--x`      | 5          | 4                 | 4       |
| `x--`      | 5          | 5                 | 4       |

## 4.8 String Concatenation

String concatenation combines multiple strings.

```javascript
const firstName = "Suman";
const lastName = "Jhanp";

const fullName = firstName + " " + lastName;

console.log(fullName);
```

Output:

```plaintext
Suman Jhanp
```

## 4.9 Template Literals

Template literals use backticks and support expression interpolation and multiline strings.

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

console.log(`Total: ₹${price * quantity}`);
```

Output:

```plaintext
Total: ₹1500
```

### Multiline strings

```javascript
const message = `
Welcome to JavaScript.
Learn frontend development.
Build real-world applications.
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

## 4.10 Optional Chaining

Optional chaining (`?.`) safely accesses properties when a value might be null or undefined.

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

### Nested properties

```javascript
const response = {
    data: {
        user: {
            name: "Suman"
        }
    }
};

console.log(response?.data?.user?.name);
```

Output:

```plaintext
Suman
```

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

Optional chaining is particularly useful when working with API responses and React components.

## 4.11 Nullish Coalescing Operator

The nullish coalescing operator (`??`) provides a fallback only when the left operand is null or undefined.

```javascript
const username = null;

const displayName = username ?? "Guest";

console.log(displayName);
```

Output:

```plaintext
Guest
```

### Difference between OR and nullish coalescing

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

| Value        | `value \|\| "Default"` | `value ?? "Default"` |
| ------------ | ------------------------ | -------------------- |
| null         | Default                  | Default              |
| undefined    | Default                  | Default              |
| 0            | Default                  | 0                    |
| false        | Default                  | false                |
| Empty string | Default                  | Empty string         |
| Hello        | Hello                    | Hello                |

### Combining optional chaining and nullish coalescing

```javascript
const user = {};

const city = user.address?.city ?? "Unknown";

console.log(city);
```

Output:

```plaintext
Unknown
```

## 4.12 Spread and Rest Syntax

Spread and rest both use three dots (`...`), but their purposes are different.

### Spread syntax

Spread expands elements or properties.

#### Copying arrays

```javascript
const numbers = [1, 2, 3];

const copiedNumbers = [...numbers];

console.log(copiedNumbers);
```

Output:

```plaintext
[1, 2, 3]
```

#### Merging arrays

```javascript
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express"];

const skills = [...frontend, ...backend];

console.log(skills);
```

Output:

```plaintext
["HTML", "CSS", "JavaScript", "Node.js", "Express"]
```

#### Updating objects

```javascript
const user = {
    name: "Suman",
    age: 22
};

const updatedUser = {
    ...user,
    age: 23
};

console.log(updatedUser);
```

Output:

```javascript
{ name: "Suman", age: 23 }
```

Spread creates a shallow copy, not a deep copy.

### Rest syntax

Rest collects multiple values into a single array or object.

```javascript
function displaySkills(...skills) {
    console.log(skills);
}

displaySkills("HTML", "CSS", "JavaScript");
```

Output:

```plaintext
["HTML", "CSS", "JavaScript"]
```

### Array destructuring with rest

```javascript
const numbers = [10, 20, 30, 40];

const [first, ...remaining] = numbers;

console.log(first);
console.log(remaining);
```

Output:

```plaintext
10
[20, 30, 40]
```

**Spread**

[10, 20, 30]

10

20

30

Expands values

**Rest**

10

20

30

[10, 20, 30]

Collects values

## 4.13 Operator Precedence

Operator precedence determines how operators are grouped within an expression.

```javascript
const result = 10 + 5 * 2;

console.log(result);
```

Output:

```plaintext
20
```

Multiplication has higher precedence than addition.

```javascript
const result = (10 + 5) * 2;

console.log(result);
```

Output:

```plaintext
30
```

### Common precedence order

| Priority | Operators                                        |
| -------- | ------------------------------------------------ |
| 1        | Grouping `()`                                    |
| 2        | Member access, optional chaining, function calls |
| 3        | Postfix `++`, `--`                               |
| 4        | Unary `!`, `typeof`, prefix increment/decrement  |
| 5        | Exponentiation `**`                              |
| 6        | `*`, `/`, `%`                                    |
| 7        | `+`, `-`                                         |
| 8        | Relational comparisons                           |
| 9        | Equality comparisons                             |
| 10       | `&&`                                             |
| 11       | `\|\|`, `??`                                   |
| 12       | Ternary `? :`                                    |
| 13       | Assignment                                       |

This table covers common operators rather than every JavaScript operator.

JavaScript also requires parentheses when directly combining `??` with `&&` or `||`.
