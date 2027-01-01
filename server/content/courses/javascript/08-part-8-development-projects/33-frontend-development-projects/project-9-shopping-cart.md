---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-frontend-development-projects-project-9-shopping-cart",
  "slug": "project-9-shopping-cart",
  "title": "Project 9: Shopping Cart",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 8",
    "Chapter 33",
    "Project"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 33: Frontend Development Projects",
  "difficulty": "beginner",
  "estimatedMinutes": 45
}
---
## 33.9 Shopping Cart Application

### Features

Product listing, add to cart, remove products, update quantities, calculate subtotal, discount, tax and total.

### Cart data

```javascript
let cart = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        quantity: 1
    }
];
```

### Add product

```javascript
function addToCart(product) {
    const existing = cart.find(
        item => item.id === product.id
    );

    if (existing) {
        cart = cart.map(item =>
            item.id === product.id
                ? {
                    ...item,
                    quantity: item.quantity + 1
                }
                : item
        );
    } else {
        cart = [
            ...cart,
            { ...product, quantity: 1 }
        ];
    }
}
```

### Calculate total

```javascript
const total = cart.reduce(
    (sum, item) =>
        sum + item.price * item.quantity,
    0
);
```

### Remove product

```javascript
cart = cart.filter(item => item.id !== productId);
```

In a full-stack application, the server must independently verify prices, discounts, inventory and order totals.

## Build guide

Manage cart quantities and totals. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "items": [
    {
      "id": 1,
      "name": "Notebook",
      "price": 100,
      "quantity": 2
    },
    {
      "id": 2,
      "name": "Pen",
      "price": 20,
      "quantity": 3
    }
  ]
}
```

### Implementation steps

1. Create the page structure and render the sample records.
2. Keep application state separate from rendering and event handlers.
3. Implement the main workflow described above using small functions.
4. Add validation plus loading, empty, success and error states where applicable.
5. Connect persistence or API requests, keeping the sample data available for isolated practice.
6. Check the acceptance example below and document how to run the project.

### Acceptance example

The cart subtotal is 260; removing the pens leaves 200.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
