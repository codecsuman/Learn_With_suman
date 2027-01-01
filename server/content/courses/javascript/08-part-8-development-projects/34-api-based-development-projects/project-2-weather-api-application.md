---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-api-based-development-projects-project-2-weather-api-application",
  "slug": "project-2-weather-api-application",
  "title": "Project 2: Weather API Application",
  "order": 2,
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
## 34.2 Advanced Weather API Application

### Advanced features

City autocomplete, current location, hourly forecast, seven-day forecast, unit switching, caching, request cancellation and retry handling.

### Request cancellation

```javascript
let controller;

async function searchCity(query) {
    controller?.abort();

    controller = new AbortController();

    const params = new URLSearchParams({
        name: query,
        count: 5
    });

    const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?${params}`,
        {
            signal: controller.signal
        }
    );

    if (!response.ok) {
        throw new Error("City search failed");
    }

    return response.json();
}
```

When a user types another city name, the previous request can be cancelled.

## Build guide

Combine current weather and forecast requests. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "city": "Kolkata",
  "currentC": 28,
  "forecast": [
    {
      "day": "Monday",
      "highC": 30,
      "lowC": 24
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

Show current weather and forecast; cancel an obsolete city search.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
