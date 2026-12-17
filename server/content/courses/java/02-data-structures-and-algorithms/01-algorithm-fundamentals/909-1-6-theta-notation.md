---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundamentals-1-6-theta-notation",
  "slug": "1-6-theta-notation",
  "title": "1.6 Theta Notation — Θ",
  "order": 909,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Algorithm Fundamentals",
  "difficulty": "beginner"
}
---
## 1.6 Theta Notation — Θ

Theta represents a tight asymptotic bound.

An algorithm has a Θ(n) cost when its growth is bounded above and below by constant multiples of `n` for sufficiently large inputs.

```java
for (int i = 0; i < n; i++) {
    System.out.println(i);
}
```

The loop executes exactly `n` times.

Therefore, its iteration count is Θ(n).

### Big O vs Omega vs Theta

| Notation | Meaning |
|---|---|
| O | Upper bound |
| Ω | Lower bound |
| Θ | Tight bound |

**Important interview point:** Big O, Omega and Theta describe mathematical bounds. Best, average and worst cases describe input scenarios. These are separate concepts.
