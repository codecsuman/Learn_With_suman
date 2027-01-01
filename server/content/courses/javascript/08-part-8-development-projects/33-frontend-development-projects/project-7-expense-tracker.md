---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-frontend-development-projects-project-7-expense-tracker",
  "slug": "project-7-expense-tracker",
  "title": "Project 7: Expense Tracker",
  "order": 7,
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
## 33.7 Expense Tracker

### Calculation logic

```javascript
const totalExpenses = transactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

const totalIncome = transactions
    .filter(item => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

const balance = totalIncome - totalExpenses;
```

### Additional features

Monthly reports, category filters, transaction editing, charts, CSV export and persistent storage.

## Build guide

Track income and expenses by category. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "income": 10000,
  "expenses": [
    {
      "id": 1,
      "category": "Food",
      "amount": 800
    },
    {
      "id": 2,
      "category": "Travel",
      "amount": 1200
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

Expenses total 2000 and the remaining balance is 8000.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
