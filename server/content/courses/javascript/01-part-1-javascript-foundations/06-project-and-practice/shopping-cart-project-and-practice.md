---
{
  "schemaVersion": 1,
  "id": "javascript-part-1-foundations-project-and-practice-shopping-cart-project-and-practice",
  "slug": "shopping-cart-project-and-practice",
  "title": "Part 1: Shopping Cart Price Calculator, Practice & Best Practices",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 1",
    "Project",
    "Practice"
  ],
  "role": "lesson",
  "topicGroup": "Part 1: Shopping Cart Project & Practice",
  "difficulty": "beginner",
  "estimatedMinutes": 45
}
---
# Part 1: Practical Development Project

## Shopping Cart Price Calculator

This project combines variables, data types, objects, arrays, operators, conditions and loops.

```javascript
const cart = [
    {
        name: "Laptop",
        price: 50000,
        quantity: 1,
        available: true
    },
    {
        name: "Mouse",
        price: 500,
        quantity: 2,
        available: true
    },
    {
        name: "Keyboard",
        price: 1500,
        quantity: 1,
        available: false
    }
];

let subtotal = 0;

for (const product of cart) {

    if (!product.available) {
        continue;
    }

    const productTotal =
        product.price * product.quantity;

    subtotal += productTotal;

    console.log(
        `${product.name}: ₹${productTotal}`
    );
}

let discount = 0;

if (subtotal >= 50000) {
    discount = subtotal * 0.10;
} else if (subtotal >= 10000) {
    discount = subtotal * 0.05;
}

const finalPrice = subtotal - discount;

console.log(`Subtotal: ₹${subtotal}`);
console.log(`Discount: ₹${discount}`);
console.log(`Final Price: ₹${finalPrice}`);
```

### Output

```plaintext
Laptop: ₹50000
Mouse: ₹1000
Subtotal: ₹51000
Discount: ₹5100
Final Price: ₹45900
```

### Shopping cart example

| Product | Price | Quantity | Availability |
| --- | --- | --- | --- |
| Laptop | ₹50,000 | 1 | Available |
| Mouse | ₹500 | 2 | Available |
| Keyboard | ₹1,500 | 1 | Unavailable |

| Calculation | Amount |
| --- | --- |
| Subtotal | ₹51,000 |
| Discount (10%) | −₹5,100 |
| Final price | ₹45,900 |

### Concepts used in this project

| Concept              | Application                |
| -------------------- | -------------------------- |
| const                | Store cart data            |
| let                  | Store changing totals      |
| Arrays               | Store multiple products    |
| Objects              | Represent product details  |
| Boolean              | Product availability       |
| Arithmetic operators | Price calculations         |
| Comparison operators | Discount eligibility       |
| Logical NOT          | Check unavailable products |
| for-of               | Iterate products           |
| continue             | Skip unavailable products  |
| if-else              | Apply discount rules       |
| Template literals    | Format output              |

# Part 1: Practice Questions

## Practice exercises (33)

### Chapter 1 & 2 — Introduction and Setup

1. Create your first external JavaScript file.
2. Execute the same JavaScript program in a browser and Node.js.
3. Display user details using console.table().
4. Create an npm project and configure a start script.
5. Identify and fix a syntax, reference and logical error.

### Chapter 3 — Variables and Data Types

6. Store a student's name, age, course and skills.
7. Demonstrate the differences between var, let and const.
8. Convert a string price into a number.
9. Check whether a value is an array or an object.
10. Demonstrate object reference behaviour.
11. Convert different values into Boolean values.
12. Create a product object and update its properties.
13. Calculate the total price from string-based form inputs.

### Chapter 4 — Operators

14. Calculate product price after a percentage discount.
15. Calculate simple interest.
16. Calculate employee salary with a bonus.
17. Check whether a number is even or odd.
18. Compare loose and strict equality.
19. Implement a login condition using logical operators.
20. Use optional chaining to access nested API data.
21. Use nullish coalescing to provide default values.
22. Merge two arrays using spread syntax.
23. Update a user object without modifying the original.

### Chapter 5 — Conditions and Loops

24. Create a student grade calculator.
25. Create a role-based dashboard selector.
26. Create a calculator using switch.
27. Print numbers from 1 to 100.
28. Calculate the sum of all product prices.
29. Display only available products.
30. Find a user by ID using break.
31. Display object properties using for-in.
32. Display product names using for-of.
33. Build a shopping cart discount calculator.


# Part 1: Important Best Practices

| Avoid                                    | Recommended                        |
| ---------------------------------------- | ---------------------------------- |
| Using `var` everywhere                   | Prefer `const` and `let`           |
| Using `==` unnecessarily                 | Prefer `===`                       |
| Depending on implicit coercion           | Explicit type conversion           |
| Unclear variable names                   | Meaningful camelCase names         |
| Inline JavaScript                        | External scripts and modules       |
| Deeply nested conditions                 | Clear conditions and early returns |
| Modifying shared objects unintentionally | Copy objects before updates        |
| Using for-in for array values            | Use for-of or array methods        |
| Assuming API properties exist            | Optional chaining and validation   |
| Using OR for every default value         | Use `??` when appropriate          |
| Ignoring errors                          | Debug using console and DevTools   |
| Infinite loops                           | Ensure termination conditions      |

# JavaScript Syllabus Progress

**Chapters covered: 5 / 35 (14.3%).**

| Part | Status |
| --- | --- |
| Part 1: JavaScript Foundations | Covered |
| Part 2: JavaScript Programming Concepts | Pending |
| Part 3: Modern JavaScript (ES6+) | Pending |
| Part 4: Browser Development | Pending |
| Part 5: Asynchronous JavaScript and APIs | Pending |
| Part 6: Advanced JavaScript | Pending |
| Part 7: Professional JavaScript Development | Pending |
| Part 8: Development Projects | Pending |

## Next: Part 2 — JavaScript Programming Concepts

Chapter 6: Functions

Chapter 7: Scope and Execution

Chapter 8: Arrays and Array Methods

Chapter 9: Objects and Object Methods

Chapter 10: Strings, Numbers and Dates

Part 2 is especially important for React.js and Node.js development because functions, array methods, objects, closures and scope are used extensively in professional applications.
