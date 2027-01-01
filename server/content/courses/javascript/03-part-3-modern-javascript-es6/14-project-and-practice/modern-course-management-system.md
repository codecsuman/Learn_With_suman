---
{
  "schemaVersion": 1,
  "id": "javascript-part-3-modern-es6-project-and-practice-modern-course-management-system",
  "slug": "modern-course-management-system",
  "title": "Part 3: Modern Course Management Project and Practice",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 3",
    "Project",
    "Practice"
  ],
  "role": "lesson",
  "topicGroup": "Part 3: Modern Course Management Project and Practice",
  "difficulty": "intermediate",
  "estimatedMinutes": 60
}
---
# Part 3: Practical Development Project

## Modern JavaScript Course Management System

This project combines ES6+ features, Set, Map, destructuring, optional chaining, nullish coalescing, generators and reusable modules.

### Features

- Add and remove courses.
- Prevent duplicate course IDs.
- Generate unique categories.
- Search and filter courses.
- Update course details immutably.
- Calculate course progress.
- Generate paginated results.
- Separate application logic into modules.

### Project structure

```plaintext
course-management/
├── package.json
├── main.js
├── data/
│   └── courses.js
├── services/
│   └── course.service.js
└── utils/
    ├── pagination.js
    └── formatting.js
```

### Step 1: Configure ES modules

**package.json**

```json
{
    "name": "course-management",
    "version": "1.0.0",
    "type": "module",
    "scripts": {
        "start": "node main.js"
    }
}
```

### Step 2: Create course data

**data/courses.js**

```javascript
export const courses = [
    {
        id: 1,
        title: "JavaScript",
        category: "Frontend",
        completed: 8,
        totalLessons: 10
    },
    {
        id: 2,
        title: "React",
        category: "Frontend",
        completed: 5,
        totalLessons: 10
    },
    {
        id: 3,
        title: "Node.js",
        category: "Backend",
        completed: 3,
        totalLessons: 10
    },
    {
        id: 4,
        title: "MongoDB",
        category: "Database",
        completed: 2,
        totalLessons: 10
    }
];
```

### Step 3: Create the course service

**services/course.service.js**

```javascript
export function createCourseService(courses = []) {

    const courseMap = new Map(
        courses.map(course => [
            course.id,
            { ...course }
        ])
    );

    function getAll() {
        return [...courseMap.values()].map(
            course => ({ ...course })
        );
    }

    function getById(id) {
        const course = courseMap.get(id);

        return course ? { ...course } : undefined;
    }

    function addCourse(course) {
        if (courseMap.has(course.id)) {
            return false;
        }

        courseMap.set(course.id, { ...course });

        return true;
    }

    function removeCourse(id) {
        return courseMap.delete(id);
    }

    function getCategories() {
        return [
            ...new Set(
                getAll().map(course => course.category)
            )
        ];
    }

    function search(query = "") {
        return getAll().filter(course =>
            course.title
                .toLowerCase()
                .includes(query.trim().toLowerCase())
        );
    }

    function updateProgress(id, completed) {
        const course = courseMap.get(id);

        if (!course) return false;

        if (
            !Number.isInteger(completed) ||
            completed < 0 ||
            completed > course.totalLessons
        ) {
            return false;
        }

        courseMap.set(id, {
            ...course,
            completed
        });

        return true;
    }

    return {
        getAll,
        getById,
        addCourse,
        removeCourse,
        getCategories,
        search,
        updateProgress
    };
}
```

### Step 4: Create pagination utility

**utils/pagination.js**

```javascript
export function* paginate(items, pageSize = 2) {

    if (!Number.isInteger(pageSize) || pageSize <= 0) {
        throw new Error("Invalid page size");
    }

    for (let i = 0; i < items.length; i += pageSize) {
        yield items.slice(i, i + pageSize);
    }
}
```

### Step 5: Create formatting utility

**utils/formatting.js**

```javascript
export function formatProgress(course) {
    const completed = course?.completed ?? 0;
    const total = course?.totalLessons ?? 0;

    if (total <= 0) return "0%";

    return `${Math.round(completed / total * 100)}%`;
}
```

### Step 6: Main application

**main.js**

```javascript
import { courses } from "./data/courses.js";

import {
    createCourseService
} from "./services/course.service.js";

import { paginate } from "./utils/pagination.js";

import { formatProgress } from "./utils/formatting.js";

const service = createCourseService(courses);

console.log("Categories:", service.getCategories());

console.log("Search:", service.search("react"));

service.updateProgress(1, 9);

for (const course of service.getAll()) {
    console.log(
        `${course.title}: ${formatProgress(course)}`
    );
}

const pages = paginate(service.getAll(), 2);

console.log("Page 1:", pages.next().value);
console.log("Page 2:", pages.next().value);
```

### Run the project

```bash
npm start
```

### Expected progress output

```plaintext
JavaScript: 90%
React: 50%
Node.js: 30%
MongoDB: 20%
```

The application also prints the categories, search results and paginated course objects.

## Pasted course-dashboard snapshot

| Metric | Value |
| --- | --- |
| Courses | 6 |
| Categories | 3 |
| Progress | 37% |

### Snapshot: page 1 of 2 (3 per page)

| Course | Category | Progress | Completed lessons |
| --- | --- | --- | --- |
| JavaScript | Frontend | 80% | 8/10 |
| React | Frontend | 50% | 5/10 |
| Node.js | Backend | 30% | 3/10 |

Unique categories generated using Set: **Frontend, Backend, Database**.

### Concepts implemented in this project

| Concept            | Application                         |
| ------------------ | ----------------------------------- |
| const and let      | Variable management                 |
| Arrow functions    | Data transformation                 |
| Template literals  | Progress formatting                 |
| Destructuring      | Module imports and data extraction  |
| Spread             | Immutable course updates            |
| Default parameters | Search and pagination               |
| Optional chaining  | Safe course property access         |
| Nullish coalescing | Fallback progress values            |
| Set                | Unique course categories            |
| Map                | Course storage and lookup           |
| Generators         | Pagination                          |
| ES modules         | Separate files and responsibilities |
| Closures           | Encapsulated course collection      |

The code project is an in-memory learning application. The pasted dashboard snapshot includes additional sample courses; neither version includes persistent database storage.

# Part 3: Common Mistakes and Best Practices

| Common mistake                              | Recommended approach                                |
| ------------------------------------------- | --------------------------------------------------- |
| Assuming const makes objects immutable      | Understand binding vs object mutation               |
| Using arrow functions for every method      | Use ordinary methods when receiver `this` is needed |
| Assuming spread performs deep copying       | Copy nested structures appropriately                |
| Using OR for all default values             | Use ?? when valid falsy values must be preserved    |
| Accessing missing nested properties         | Use optional chaining                               |
| Using Set to deduplicate objects by content | Deduplicate using a unique property                 |
| Treating Map as directly JSON-compatible    | Convert it before serialization                     |
| Trying to iterate WeakMap                   | Use Map when iteration is required                  |
| Assuming garbage collection is immediate    | Treat GC timing as nondeterministic                 |
| Expanding infinite generators into arrays   | Consume a limited number of values                  |
| Mixing Number and BigInt arithmetic         | Convert explicitly                                  |
| Treating Symbol properties as private       | Use appropriate encapsulation                       |
| Mixing module systems without configuration | Configure ESM or CommonJS correctly                 |
| Writing all logic in one file               | Separate responsibilities                           |
| Creating circular dependencies              | Restructure shared functionality                    |

# Part 3: Practice Exercises

## Practice exercises (37)

### Chapter 11 — ES6+ Features

1. Convert traditional functions into arrow functions.
2. Create dynamic API URLs using template literals.
3. Extract nested user properties using destructuring.
4. Merge two arrays using spread syntax.
5. Update a nested object immutably.
6. Calculate total product prices using rest parameters.
7. Create a pagination function with default parameters.
8. Build a dynamic form object using computed properties.
9. Safely access missing API response properties.
10. Compare || and ?? with six different values.
11. Use all three logical assignment operators.
12. Load a utility module using dynamic import().

### Chapter 12 — Collections and Data Types

13. Remove duplicate numbers using Set.
14. Generate unique product categories.
15. Implement union and intersection of two Sets.
16. Create a shopping cart using Map.
17. Count repeated words using Map.
18. Remove duplicate objects by ID.
19. Convert an object to Map and back.
20. Track processed objects using WeakSet.
21. Store object metadata using WeakMap.
22. Create a custom range iterator.
23. Create a generator for sequential IDs.
24. Generate paginated results using yield.
25. Create unique object keys using Symbols.
26. Perform exact large integer calculations using BigInt.
27. Serialize BigInt values into JSON-compatible strings.

### Chapter 13 — Modules

28. Create a math module with named exports.
29. Create a module with a default export.
30. Combine named and default imports.
31. Rename imported functions using aliases.
32. Create a reusable validation module.
33. Create currency and date utility modules.
34. Configure ES modules in Node.js.
35. Convert CommonJS code into ES modules.
36. Organize an Express application into routes and controllers.
37. Demonstrate and resolve a circular dependency.



# Importance for MERN Stack Development

| Concept | Priority |
| --- | --- |
| Destructuring | Essential |
| Spread and rest syntax | Essential |
| ES modules | Essential |
| Arrow functions | Essential |
| let and const | Essential |
| Optional chaining and nullish coalescing | Essential |
| Code organization | Essential |
| Template literals | Essential |
| Dynamic imports | High |
| Set and Map | High |
| Logical assignment | High |
| Iterators and generators | Advanced |
| WeakMap and WeakSet | Advanced |
| Symbols and BigInt | Advanced |

Suggested learning priorities for MERN development, not measured industry statistics.

# JavaScript Syllabus Progress

**Chapters covered after Part 3: 13 / 35 (37.1%).**

| Part | Status |
| --- | --- |
| Part 1: JavaScript Foundations | Covered |
| Part 2: JavaScript Programming Concepts | Covered |
| Part 3: Modern JavaScript (ES6+) | Covered |
| Part 4: Browser Development | Pending |
| Part 5: Asynchronous JavaScript and API Development | Pending |
| Part 6: Advanced JavaScript for Development | Pending |
| Part 7: Professional JavaScript Development | Pending |
| Part 8: Development Projects | Pending |

## Next: Part 4 — Browser Development

| Chapter | Topics                                                                             |
| ------- | ---------------------------------------------------------------------------------- |
| 14      | DOM manipulation, selectors, elements, dynamic rendering                           |
| 15      | Events, event listeners, bubbling, capturing, delegation                           |
| 16      | Forms, validation, regular expressions, FormData                                   |
| 17      | Local storage, session storage, cookies, browser authentication                    |
| 18      | Browser APIs, Window, Navigator, Location, History, Clipboard, File API, Observers |

Part 4 will teach you how JavaScript interacts with actual webpages and how to build interactive frontend applications before moving into advanced React development.
