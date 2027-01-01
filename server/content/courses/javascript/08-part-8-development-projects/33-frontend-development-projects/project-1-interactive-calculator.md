---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-frontend-development-projects-project-1-interactive-calculator",
  "slug": "project-1-interactive-calculator",
  "title": "Project 1: Interactive Calculator",
  "order": 1,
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
## 33.1 Calculator Application

### Required features

Basic arithmetic, decimal numbers, clear button, delete button, percentage calculation, keyboard support and error handling.

### Concepts used

Functions, conditionals, operators, DOM manipulation, events and state management.

### Core calculation logic

```javascript
function calculate(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            if (b === 0) {
                throw new Error("Cannot divide by zero");
            }

            return a / b;

        default:
            throw new Error("Invalid operator");
    }
}
```

Avoid using `eval()` to calculate untrusted expressions.

## Build guide

Two-number arithmetic with keyboard input. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "firstNumber": 12,
  "secondNumber": 4,
  "operator": "/"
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

Display 3; reject division by zero.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
