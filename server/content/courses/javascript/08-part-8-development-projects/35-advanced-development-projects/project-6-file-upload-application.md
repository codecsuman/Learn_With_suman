---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-advanced-development-projects-project-6-file-upload-application",
  "slug": "project-6-file-upload-application",
  "title": "Project 6: File Upload Application",
  "order": 6,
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
## 35.6 File Upload Application

### Features

Single and multiple uploads, drag-and-drop, image preview, file size validation, upload progress, cancellation, deletion and cloud storage.

### Frontend file selection

```javascript
const input = document.querySelector("#file");

input.addEventListener("change", event => {
    const file = event.target.files[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
        alert("Maximum file size is 5 MB");

        return;
    }

    console.log(file.name);
    console.log(file.type);
    console.log(file.size);
});
```

### Upload using FormData

```javascript
async function uploadFile(file) {
    const formData = new FormData();

    formData.append("file", file);

    const response = await fetch("/api/upload", {
        method: "POST",

        credentials: "include",

        body: formData
    });

    if (!response.ok) {
        throw new Error("Upload failed");
    }

    return response.json();
}
```

Do not manually set the multipart Content-Type header when sending FormData through Fetch. The browser generates the required boundary.

### Backend upload flow

User selects file

Frontend preliminary validation

Multipart request

Backend authentication and validation

File processing and storage

Database metadata saved

Upload response returned

Backend validation must verify permitted file types, size, content and authorization. Client-provided MIME types and file extensions are not sufficient security checks.

## Build guide

Preview and upload a selected file. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "fileName": "profile.png",
  "mimeType": "image/png",
  "sizeBytes": 120000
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

Preview an allowed file, show upload progress and reject an oversized file.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
