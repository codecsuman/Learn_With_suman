---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-advanced-development-projects-project-5-multi-step-form-builder",
  "slug": "project-5-multi-step-form-builder",
  "title": "Project 5: Multi-step Form Builder",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 8",
    "Chapter 35",
    "Project"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 35: Advanced Development Projects",
  "difficulty": "advanced",
  "estimatedMinutes": 90
}
---
## 35.5 Multi-Step Form Builder

### Core state management

```javascript
const formState = {
    currentStep: 0,

    data: {
        personal: {},
        education: {},
        experience: {}
    }
};
```

### Dynamic form schema

```javascript
const fields = [
    {
        name: "fullName",
        label: "Full Name",
        type: "text",
        required: true
    },
    {
        name: "email",
        label: "Email",
        type: "email",
        required: true
    }
];
```

### Advanced features

Dynamic fields, conditional questions, step-specific validation, draft saving, progress indicator, reusable form components and final review.

## Build guide

Validate a form one step at a time. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "step": 1,
  "values": {
    "name": "Suman",
    "email": "suman@example.com",
    "course": "JavaScript"
  }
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

Back navigation preserves values and final submission includes every step.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
