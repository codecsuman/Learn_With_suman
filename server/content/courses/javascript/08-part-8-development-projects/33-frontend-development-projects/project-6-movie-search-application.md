---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-frontend-development-projects-project-6-movie-search-application",
  "slug": "project-6-movie-search-application",
  "title": "Project 6: Movie Search Application",
  "order": 6,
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
## 33.6 Movie Search Application

### Features

Movie search, posters, ratings, release dates, movie details, pagination, favourites and watchlist.

### Search implementation

```javascript
async function searchMovies(query) {
    const params = new URLSearchParams({
        q: query
    });

    const response = await fetch(
        `/api/movies?${params}`
    );

    if (!response.ok) {
        throw new Error("Movie search failed");
    }

    return response.json();
}
```

The backend endpoint can communicate with a movie data provider while protecting private API credentials.

### Concepts used

Fetch API, async/await, JSON, debouncing, dynamic rendering, error handling and localStorage.

## Build guide

Search movies and show details. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "movies": [
    {
      "id": 101,
      "title": "Learning Together",
      "year": 2025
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

Search results show title and year with a separate empty state.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
