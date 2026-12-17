---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backtracking-12-5-backtracking",
  "slug": "12-5-backtracking",
  "title": "12.5 Backtracking",
  "order": 25,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Recursion and Backtracking",
  "difficulty": "beginner"
}
---
## 12.5 Backtracking

Backtracking explores possible solutions by making a choice, exploring its consequences and undoing the choice.

### General template

```java
void backtrack() {

    if (/* solution completed */) {

        // Save answer
        return;
    }

    for (/* each available choice */) {

        // Make choice

        backtrack();

        // Undo choice
    }
}
```

### Important pattern

**Choose → Explore → Undo**
