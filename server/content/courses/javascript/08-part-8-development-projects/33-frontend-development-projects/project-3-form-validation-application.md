---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-frontend-development-projects-project-3-form-validation-application",
  "slug": "project-3-form-validation-application",
  "title": "Project 3: Form Validation Application",
  "order": 3,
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
## 33.3 Form Validation Application

### Features

Name validation, email validation, password strength, confirm password, real-time feedback and submission handling.

## Create account

Validation demonstration — use sample data, not your real password.Full name

Email

Sample password

Confirm password

Name contains at least 3 characters

Valid email format

Password contains at least 12 characters

Passwords match

Validate registration

### Core validation function

```javascript
function validateForm(data) {
    const errors = {};

    if (data.name.trim().length < 3) {
        errors.name = "Name is too short";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.email = "Invalid email";
    }

    if (data.password.length < 12) {
        errors.password = "Password is too short";
    }

    if (data.password !== data.confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
    }

    return errors;
}
```

## Build guide

Validate a registration form before submission. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "name": "Suman",
  "email": "suman@example.com",
  "password": "PracticeOnly123!"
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

Show field-specific errors for an empty name and invalid email.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
