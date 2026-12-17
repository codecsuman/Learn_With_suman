---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundament-best-average-and-worst-case-complexity-17ae2b7d7e",
  "slug": "best-average-and-worst-case-complexity",
  "title": "Best, average and worst-case complexity",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 5075,
  "sourceEndLine": 5105,
  "sourceHeading": "Best, Average and Worst-Case Complexity"
}
---
### 1.6 Best, Average and Worst-Case Complexity


### Consider linear search:


```java
static int search(int[] arr, int target) {

    for (int i = 0; i < arr.length; i++) {

        if (arr[i] == target) {

            return i;
        }
    }

    return -1;
}
```


### For:

[10, 20, 30, 40, 50]

| Case | Example | Complexity |
| --- | --- | --- |
| Best | Target is 10 | Θ(1) |
| Average | Target uniformly distributed across positions | Θ(n) |
| Worst | Target is 50 or absent | Θ(n) |

Common algorithm complexities

| Algorithm | Best | Average | Worst |
| --- | --- | --- | --- |
| Linear search | O(1) | O(n) | O(n) |
| Binary search | O(1) | O(log n) | O(log n) |
| Optimized bubble sort | O(n) | O(n²) | O(n²) |
| Selection sort | O(n²) | O(n²) | O(n²) |
| Insertion sort | O(n) | O(n²) | O(n²) |
| Merge sort | O(n log n) | O(n log n) | O(n log n) |
| Quick sort | O(n log n) | O(n log n) | O(n²) |
| Heap sort | O(n log n)* | O(n log n) | O(n log n) |

*For typical distinct-key analysis; particular inputs and implementations can differ.
