---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-api-based-development-projects-project-5-product-management-application",
  "slug": "project-5-product-management-application",
  "title": "Project 5: Product Management Application",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 8",
    "Chapter 34",
    "Project"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 34: API-Based Development Projects",
  "difficulty": "intermediate",
  "estimatedMinutes": 60
}
---
## 34.5 Product Management System

### Features

Create, read, update and delete products, upload images, manage categories, track inventory, search, sort and paginate.

### REST API design

| Method | Endpoint            | Purpose           |
| ------ | ------------------- | -----------------### Create product

```javascript
async function createProduct(product) {
    const response = await fetch("/api/products", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        credentials: "include",

        body: JSON.stringify(product)
    });

    if (!response.ok) {
        throw new Error("Unable to create product");
    }

    return response.json();
}
```

### Update product

```javascript
async function updateProduct(id, changes) {
    const response = await fetch(
        `/api/products/${encodeURIComponent(id)}`,
        {
            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "include",

            body: JSON.stringify(changes)
        }
    );

    if (!response.ok) {
        throw new Error("Update failed");
    }

    return response.json();
}
```

## Build guide

Create, edit and remove products through an API. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "products": [
    {
      "id": "p1",
      "name": "Notebook",
      "price": 100,
      "stock": 12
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

Changing the price to 120 updates the displayed product after a successful response.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
