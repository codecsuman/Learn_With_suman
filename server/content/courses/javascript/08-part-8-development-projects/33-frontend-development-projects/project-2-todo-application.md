---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-frontend-development-projects-project-2-todo-application",
  "slug": "project-2-todo-application",
  "title": "Project 2: Todo Application",
  "order": 2,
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
## 33.2 To-Do List Application

### Features

Add, edit, delete, complete, search and filter tasks. Persist tasks using localStorage.

### Data structure

```javascript
let tasks = [
    {
        id: 1,
        title: "Learn JavaScript",
        completed: false
    }
];
```

### Adding tasks

```javascript
function addTask(title) {
    tasks = [
        ...tasks,
        {
            id: crypto.randomUUID(),
            title,
            completed: false
        }
    ];

    saveTasks();
}
```

### Updating tasks

```javascript
function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? {
                ...task,
                completed: !task.completed
            }
            : task
    );

    saveTasks();
}
```

### Saving tasks

```javascript
function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}
```

## Build guide

Add, complete and filter tasks. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Review JavaScript functions",
      "done": false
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

Completing the task changes the active count from 1 to 0.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
