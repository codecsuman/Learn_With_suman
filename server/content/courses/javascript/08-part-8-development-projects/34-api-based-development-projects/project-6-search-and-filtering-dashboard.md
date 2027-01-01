---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-api-based-development-projects-project-6-search-and-filtering-dashboard",
  "slug": "project-6-search-and-filtering-dashboard",
  "title": "Project 6: Search and Filtering Dashboard",
  "order": 6,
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
## 34.6 Search and Filter Dashboard

## Product dashboard

CategoryAll

Sort byDefault

Maximum price

₹60,000

8 products found

| **Product**     | **Category** | **Price** |
| --------------- | ------------ | ---------### Backend API query

```plaintext
GET /api/products?search=laptop&category=electronics&page=1&limit=10&sort=price
```

### Building query parameters

```javascript
const params = new URLSearchParams({
    search: "laptop",
    category: "electronics",
    page: "1",
    limit: "10",
    sort: "price"
});

const response = await fetch(
    `/api/products?${params}`
);
```

This pattern is useful for e-commerce websites, job portals, learning platforms and admin dashboards.

## Build guide

Synchronize search filters with request parameters. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "query": "note",
  "category": "stationery",
  "minPrice": 50,
  "maxPrice": 200,
  "page": 1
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

Changing a filter resets the page and sends the expected query parameters.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
