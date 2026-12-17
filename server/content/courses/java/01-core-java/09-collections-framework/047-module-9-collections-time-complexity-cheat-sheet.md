---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-module-9-collections-time-complexity-cheat-sheet",
  "slug": "module-9-collections-time-complexity-cheat-sheet",
  "title": "Module 9 — Collections Time Complexity Cheat Sheet",
  "order": 47,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "intermediate"
}
---
## Module 9 — Collections Time Complexity Cheat Sheet

| Data Structure | Access or key lookup | Search by element | Insert | Remove |
|---|---|---|---|---|
| ArrayList | O(1) | O(n) | O(1)* at end | O(n) |
| LinkedList | O(n) | O(n) | O(1) at ends | O(1) at ends |
| Vector | O(1) | O(n) | O(1)* at end | O(n) |
| Stack | O(1) top | O(n) | O(1)* | O(1) top |
| HashSet | — | O(1) average | O(1) average | O(1) average |
| LinkedHashSet | — | O(1) average | O(1) average | O(1) average |
| TreeSet | — | O(log n) | O(log n) | O(log n) |
| HashMap | O(1) average | O(n) by value, typical | O(1) average | O(1) average |
| LinkedHashMap | O(1) average | O(n) by value | O(1) average | O(1) average |
| TreeMap | O(log n) | O(n) by value | O(log n) | O(log n) |
| PriorityQueue | O(1) head | O(n) | O(log n) | O(log n) head |
| ArrayDeque | O(1) ends | O(n) | O(1)* at ends | O(1) at ends |

`*` — Amortized complexity.
