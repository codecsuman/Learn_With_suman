---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundamentals-1-9-amortized-complexity",
  "slug": "1-9-amortized-complexity",
  "title": "1.9 Amortized Complexity",
  "order": 912,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Algorithm Fundamentals",
  "difficulty": "intermediate"
}
---
## 1.9 Amortized Complexity

Amortized complexity measures the average cost per operation over a sequence of operations, including occasional expensive operations.

### Example — ArrayList insertion

```java
ArrayList<Integer> list = new ArrayList<>();

list.add(10);
list.add(20);
list.add(30);
list.add(40);
```

An `ArrayList` uses an internal array.

When there is enough capacity, adding an element at the end generally takes O(1).

When the internal array becomes full, the implementation may need to:

1. Allocate a larger array.
2. Copy existing elements.
3. Insert the new element.

An individual resize operation can take O(n).

With geometric capacity growth, performing `n` appends costs O(n) in total.

Therefore:

\[
\frac{O(n)}{n}=O(1)
\]

**Amortized append complexity:** O(1)

### Common Java data structure complexities

| Data structure | Operation | Complexity |
|---|---|---|
| Array | Index access | O(1) |
| Array | Search unsorted | O(n) |
| ArrayList | Get | O(1) |
| ArrayList | Append | O(1) amortized |
| ArrayList | Insert at beginning | O(n) |
| LinkedList | Access by index | O(n) |
| LinkedList | Add first | O(1) |
| HashMap | Get/put | O(1) expected |
| HashSet | Add/contains | O(1) expected |
| TreeMap | Get/put | O(log n) |
| TreeSet | Add/contains | O(log n) |
| PriorityQueue | Offer/poll | O(log n) |
| PriorityQueue | Peek | O(1) |
| ArrayDeque | Add/remove at ends | O(1) amortized |

### Module 1 interview questions

1. What is time complexity?
2. What is auxiliary space?
3. What is the difference between O, Ω and Θ?
4. Why do we ignore constant factors?
5. Why is binary search O(log n)?
6. Can nested loops execute in O(n)?
7. What is recursion stack space?
8. What is amortized complexity?
9. Why does ArrayList insertion sometimes take O(n)?
10. What is a time-space trade-off?
