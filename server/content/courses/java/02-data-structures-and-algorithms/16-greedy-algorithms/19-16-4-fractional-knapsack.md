---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-16-4-fractional-knapsack",
  "slug": "16-4-fractional-knapsack",
  "title": "16.4 Fractional Knapsack",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Greedy Algorithms",
  "difficulty": "intermediate"
}
---
## 16.4 Fractional Knapsack

Items can be divided into fractions.

Calculate:

\[
ratio=\frac{value}{weight}
\]

Sort items by decreasing ratio.

| Item | Weight | Value | Ratio |
|---|---:|---:|---:|
| A | 10 | 60 | 6 |
| B | 20 | 100 | 5 |
| C | 30 | 120 | 4 |

Capacity = 50.

Take:

- Entire A → 60
- Entire B → 100
- 20 units of C → 80

Maximum value = **240**.

For 0/1 Knapsack, this greedy approach can fail because items cannot be divided.
