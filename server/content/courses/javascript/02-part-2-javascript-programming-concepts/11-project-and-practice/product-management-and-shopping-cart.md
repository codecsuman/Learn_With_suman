---
{
  "schemaVersion": 1,
  "id": "javascript-part-2-programming-concepts-project-and-practice-product-management-and-shopping-cart",
  "slug": "product-management-and-shopping-cart",
  "title": "Part 2: Product Management & Shopping Cart Project and Practice",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 2",
    "Project",
    "Practice"
  ],
  "role": "lesson",
  "topicGroup": "Part 2: Product Management & Shopping Cart Project and Practice",
  "difficulty": "beginner",
  "estimatedMinutes": 60
}
---
# Part 2: Practical Development Project

## Product Management and Shopping Cart System

This project combines functions, closures, arrays, objects, string methods, number formatting and immutable data updates.

### Complete JavaScript code

```javascript
const products = [
    {
        id: 1,
        name: "Laptop",
        category: "electronics",
        price: 50000,
        stock: 5
    },
    {
        id: 2,
        name: "Mouse",
        category: "accessories",
        price: 500,
        stock: 20
    },
    {
        id: 3,
        name: "Keyboard",
        category: "accessories",
        price: 1500,
        stock: 10
    }
];

// Search products

function searchProducts(query = "") {
    return products.filter(product =>
        product.name
            .toLowerCase()
            .includes(query.trim().toLowerCase())
    );
}

// Filter products

function filterByCategory(category) {
    return products.filter(product =>
        product.category === category
    );
}

// Sort products

function sortByPrice() {
    return [...products].sort(
        (a, b) => a.price - b.price
    );
}

// Format currency

function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(price);
}

// Shopping cart using closure

function createCart() {
    let items = [];

    function addProduct(productId) {
        const product = products.find(
            item => item.id === productId
        );

        if (!product || product.stock <= 0) {
            return false;
        }

        const existing = items.find(
            item => item.id === productId
        );

        if (existing) {
            if (existing.quantity >= product.stock) {
                return false;
            }

            items = items.map(item =>
                item.id === productId
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            );
        } else {
            items = [
                ...items,
                {
                    ...product,
                    quantity: 1
                }
            ];
        }

        return true;
    }

    function removeProduct(productId) {
        items = items.filter(
            item => item.id !== productId
        );
    }

    function getTotal() {
        return items.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );
    }

    function getItems() {
        return structuredClone(items);
    }

    return {
        addProduct,
        removeProduct,
        getTotal,
        getItems
    };
}

const cart = createCart();

cart.addProduct(1);
cart.addProduct(2);
cart.addProduct(2);

console.log(cart.getItems());

console.log(
    "Total:",
    formatPrice(cart.getTotal())
);
```

### Output

```plaintext
Laptop × 1
Mouse × 2

Total: ₹51,000.00
```

The actual `getItems()` console output contains the complete product objects with their quantities.

### Pasted product-store snapshot

| Product | Price | Stock |
| --- | --- | --- |
| Laptop | ₹50,000 | 5 |
| Mouse | ₹500 | 20 |
| Keyboard | ₹1,500 | 10 |
| Monitor | ₹12,000 | 5 |
| Headphones | ₹2,000 | 8 |

Initial shopping cart: **0 items**, empty, total **₹0.00**.

### Concepts implemented

| JavaScript concept  | Project application            |
| ------------------- | ------------------------------ |
| Functions           | Separate business logic        |
| Closures            | Private shopping cart state    |
| `find()`            | Locate a product               |
| `filter()`          | Search, categories and removal |
| `map()`             | Update product quantity        |
| `reduce()`          | Calculate total price          |
| `sort()`            | Sort product prices            |
| Spread syntax       | Immutable updates              |
| Objects             | Product information            |
| String methods      | Case-insensitive searching     |
| `structuredClone()` | Independent cart data          |
| `Intl.NumberFormat` | Currency formatting            |

This is a client-side learning project. A production e-commerce application must validate stock, prices and orders on the server.

# Part 2: Practice Exercises

## Practice exercises (57)

### Chapter 6 — Functions

1. Create a function to calculate product discounts.
2. Convert five normal functions into arrow functions.
3. Create a calculator using callback functions.
4. Create a function with default pagination parameters.
5. Calculate total marks using rest parameters.
6. Create a higher-order function that returns a multiplier.
7. Create an IIFE to initialize application settings.
8. Render nested categories using recursion.
9. Write a pure function to update a user object.
10. Create a reusable email-format validation function.

### Chapter 7 — Scope and Execution

11. Demonstrate global, function and block scope.
12. Demonstrate lexical scope using nested functions.
13. Explain variable shadowing with three scopes.
14. Compare var, let and const hoisting.
15. Demonstrate the Temporal Dead Zone.
16. Draw the call stack for three nested functions.
17. Create a private counter using closures.
18. Create two independent counter instances.
19. Create a function factory using closures.
20. Create a private shopping cart using closures.

### Chapter 8 — Arrays

21. Add and remove array elements using four methods.
22. Extract and replace elements using slice and splice.
23. Transform product prices using map.
24. Filter available products.
25. Calculate shopping cart totals using reduce.
26. Find a user by ID.
27. Check permissions using some and includes.
28. Validate all form fields using every.
29. Sort products by price and name.
30. Implement case-insensitive product search.
31. Update a product without mutating the original array.
32. Group users by their roles.
33. Chain filter, map and reduce.
34. Implement basic pagination using slice.
35. Create independent copies of nested arrays.

### Chapter 9 — Objects

36. Create a nested user profile object.
37. Access dynamic properties using bracket notation.
38. Create an object method using this.
39. Extract and rename properties using destructuring.
40. Merge user information using spread.
41. Create a dynamic form object using computed properties.
42. Convert an object into keys, values and entries.
43. Demonstrate Object.assign mutation.
44. Compare Object.freeze and Object.seal.
45. Demonstrate shallow and deep copying.
46. Update a nested object immutably.
47. Explain object reference behaviour.

### Chapter 10 — Strings, Numbers and Dates

48. Clean and normalize form input.
49. Generate a URL slug from a title.
50. Create a text truncation function.
51. Convert and validate numeric input.
52. Generate random integers for non-security purposes.
53. Format prices in Indian currency.
54. Calculate the difference between two dates.
55. Check whether a job application deadline has expired.
56. Format dates using Intl.DateTimeFormat.
57. Display relative timestamps using Intl.RelativeTimeFormat.



# Part 2: Professional Development Best Practices

| Avoid                                      | Recommended                      |
| ------------------------------------------ | -------------------------------- |
| Repeated code                              | Reusable functions               |
| Unnecessary global variables               | Local or module scope            |
| Deeply nested conditions                   | Early returns                    |
| Arrow methods that require receiver `this` | Ordinary method syntax           |
| Accessing variables before initialization  | Declare before use               |
| Mutating React state                       | Immutable updates                |
| Using map for side effects                 | forEach or for-of                |
| Using filter to find one item              | find()                           |
| Sorting numbers without comparator         | Numeric comparator               |
| Accidental shared object references        | Appropriate copying              |
| Assuming spread performs deep copying      | structuredClone when suitable    |
| Manually formatting currencies             | Intl.NumberFormat                |
| Using Math.random for security             | Cryptographically secure APIs    |
| Assuming all calendar days are 24 hours    | Timezone-aware date calculations |

# Importance for MERN Stack Development

| Concept | Priority |
| --- | --- |
| Array methods | Essential |
| Functions and callbacks | Essential |
| Objects and destructuring | Essential |
| Immutability | Essential |
| Scope and closures | Essential |
| String manipulation | High |
| Execution context and hoisting | High |
| Numbers and dates | High |
| Internationalization | Useful |
| IIFE and recursion | Useful |

Suggested learning priorities for MERN development, not measured industry statistics.

# JavaScript Syllabus Progress

**Chapters covered after Part 2: 10 / 35 (28.6%).**

| Part | Status |
| --- | --- |
| Part 1: JavaScript Foundations | Covered |
| Part 2: JavaScript Programming Concepts | Covered |
| Part 3: Modern JavaScript (ES6+) | Pending |
| Part 4: Browser Development | Pending |
| Part 5: Asynchronous JavaScript and API Development | Pending |
| Part 6: Advanced JavaScript for Development | Pending |
| Part 7: Professional JavaScript Development | Pending |
| Part 8: Development Projects | Pending |

## Next: Part 3 — Modern JavaScript (ES6+)

| Chapter | Topics                                                                                                  |
| ------- | ------------------------------------------------------------------------------------------------------- |
| 11      | ES6+ features, destructuring, spread, rest, logical assignment, dynamic imports                         |
| 12      | Set, Map, WeakSet, WeakMap, iterators, generators, Symbols, BigInt                                      |
| 13      | ES modules, CommonJS, exports, imports, reusable utilities, project organization, circular dependencies |
