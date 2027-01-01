---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-api-based-development-projects-project-1-github-profile-finder",
  "slug": "project-1-github-profile-finder",
  "title": "Project 1: GitHub Profile Finder",
  "order": 1,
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
## 34.1 GitHub User Finder

### Features

Search GitHub usernames, display profile pictures, biographies, followers, following, public repositories and repository links.

### API implementation

```javascript
async function getGitHubUser(username) {
    const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}`
    );

    if (response.status === 404) {
        throw new Error("User not found");
    }

    if (!response.ok) {
        throw new Error("GitHub request failed");
    }

    return response.json();
}
```

### Fetching repositories

```javascript
async function getRepositories(username) {
    const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`
    );

    if (!response.ok) {
        throw new Error("Unable to load repositories");
    }

    return response.json();
}
```

### Parallel requests

```javascript
const [user, repositories] = await Promise.all([
    getGitHubUser(username),
    getRepositories(username)
]);
```

Handle API rate limits and avoid exposing private GitHub access tokens.

## Build guide

Find a user and list repositories. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "login": "sample-developer",
  "public_repos": 2,
  "repositories": [
    {
      "id": 1,
      "name": "practice-app"
    },
    {
      "id": 2,
      "name": "notes-app"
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

Show the username and two repositories; handle 404 and rate-limit responses.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
