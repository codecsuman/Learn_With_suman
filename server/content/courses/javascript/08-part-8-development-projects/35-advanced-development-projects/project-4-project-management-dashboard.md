---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-advanced-development-projects-project-4-project-management-dashboard",
  "slug": "project-4-project-management-dashboard",
  "title": "Project 4: Project Management Dashboard",
  "order": 4,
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
## 35.4 Project Management Dashboard

### Features

Project creation, team members, task assignment, Kanban board, deadlines, comments, priorities, activity logs and progress tracking.

### Task model

```javascript
const task = {
    id: crypto.randomUUID(),

    projectId: "project-101",

    title: "Build dashboard",

    status: "in-progress",

    priority: "high",

    assignedTo: "user-101",

    dueDate: "2027-02-15"
};
```

### Updating task status

```javascript
function updateTaskStatus(tasks, id, status) {
    return tasks.map(task =>
        task.id === id
            ? { ...task, status }
            : task
    );
}
```

### Calculate project progress

```javascript
function getProgress(tasks) {
    if (tasks.length === 0) {
        return 0;
    }

    const completed = tasks.filter(
        task => task.status === "done"
    ).length;

    return completed / tasks.length * 100;
}
```

## Build guide

Move tasks between workflow columns. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "tasks": [
    {
      "id": "t1",
      "title": "Build login page",
      "status": "todo"
    },
    {
      "id": "t2",
      "title": "Write API tests",
      "status": "done"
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

Initial completion is 50%; completing both tasks produces 100%.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
