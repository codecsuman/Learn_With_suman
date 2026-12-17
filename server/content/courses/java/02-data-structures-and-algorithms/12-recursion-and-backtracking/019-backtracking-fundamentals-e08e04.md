---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-backtracking-fundamentals-e08e04e6d1",
  "slug": "backtracking-fundamentals",
  "title": "Backtracking Fundamentals",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 12343,
  "sourceEndLine": 12368,
  "sourceHeading": "Backtracking Fundamentals"
}
---
### 12.3 Backtracking Fundamentals

Backtracking explores all valid choices and reverses choices when returning from recursion.


### The standard pattern is:


```java
void backtrack(...) {

    if (/* solution completed */) {

        saveSolution();

        return;
    }

    for (/* each available choice */) {

        if (/* choice is valid */) {

            makeChoice();

            backtrack(...);

            undoChoice();
        }
    }
}
```

The most important step is undoing the choice so that the next branch begins with the correct state.
