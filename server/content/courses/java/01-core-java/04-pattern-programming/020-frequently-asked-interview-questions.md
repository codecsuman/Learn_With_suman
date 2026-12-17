---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-frequently-asked-interview-questions",
  "slug": "frequently-asked-interview-questions",
  "title": "20. Frequently Asked Interview Questions",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Pattern Programming"
  ],
  "role": "lesson",
  "topicGroup": "Pattern Programming",
  "difficulty": "intermediate"
}
---
## 20. Frequently Asked Interview Questions

#### Q1. What is a nested loop?

A nested loop is a loop written inside another loop. The inner loop executes whenever control reaches it during an outer-loop iteration.

#### Q2. Why do we use nested loops in pattern programming?

The outer loop generally controls rows, while the inner loop controls the elements within each row.

#### Q3. What is the difference between `print()` and `println()`?

`print()` keeps the cursor on the current line. `println()` moves the cursor to the next line after printing.

#### Q4. What is the time complexity of a square pattern?

O(n²), because it prints `n × n` elements.

#### Q5. What is the time complexity of a triangular pattern?

O(n²), because the total number of elements is

\[
\frac{n(n+1)}{2}
\]

#### Q6. Does every nested loop have O(n²) complexity?

No. Complexity depends on the number of iterations.

```java
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= n; j++) {
        System.out.print("*");
    }
}
```

The time complexity is O(n) because the outer loop runs a fixed three times.

#### Q7. Why do we use `2 * i - 1` in pyramid patterns?

It generates consecutive odd numbers, allowing every row to increase by two stars while maintaining symmetry.

#### Q8. Can we print patterns without nested loops?

Yes. We can use recursion, string repetition or a single loop with mathematical calculations.

Example using Java 11 or later

```java
int n = 5;

for (int i = 1; i <= n; i++) {
    System.out.println("*".repeat(i));
}
```

The total output size is still O(n²).

#### Q9. How do you identify hollow pattern conditions?

Identify the positions belonging to the boundaries. Print stars at those positions and spaces everywhere else.

#### Q10. How is pattern programming related to DSA?

Pattern programming develops foundational skills used in

- Array traversal
- Matrix traversal
- Two-dimensional arrays
- Recursion
- Mathematical problem-solving
- Coordinate-based problems
- Simulation
- Conditional logic
- Time complexity analysis
