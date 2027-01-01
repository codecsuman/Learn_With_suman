---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-frontend-development-projects-project-4-notes-application",
  "slug": "project-4-notes-application",
  "title": "Project 4: Notes Application",
  "order": 4,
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
## 33.4 Notes Application

### Data model

```javascript
const note = {
    id: crypto.randomUUID(),

    title: "JavaScript Notes",

    content: "Closures retain lexical environments.",

    category: "Programming",

    pinned: false,

    createdAt: new Date().toISOString()
};
```

### Search logic

```javascript
function searchNotes(notes, query) {
    const search = query.toLowerCase();

    return notes.filter(note =>
        note.title.toLowerCase().includes(search) ||
        note.content.toLowerCase().includes(search)
    );
}
```

### Learning outcomes

CRUD operations, array methods, localStorage, date formatting, search and dynamic rendering.

## Build guide

Create, edit, search and delete notes. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "notes": [
    {
      "id": 1,
      "title": "Closures",
      "body": "Functions retain access to their lexical scope."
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

Searching for closures returns the matching note.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
