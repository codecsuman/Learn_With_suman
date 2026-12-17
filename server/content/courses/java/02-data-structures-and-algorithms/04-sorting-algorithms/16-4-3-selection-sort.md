---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-3-selection-sort",
  "slug": "4-3-selection-sort",
  "title": "4.3 Selection Sort",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sorting Algorithms",
  "difficulty": "beginner"
}
---
## 4.3 Selection Sort

### Concept

Find the smallest element from the unsorted section and place it at the beginning of that section.

```java
public static void selectionSort(int[] arr) {

    int n = arr.length;

    for (int i = 0; i < n - 1; i++) {

        int minIndex = i;

        // Find the smallest remaining element
        for (int j = i + 1; j < n; j++) {

            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // Place it at the correct position
        int temp = arr[i];

        arr[i] = arr[minIndex];

        arr[minIndex] = temp;
    }
}
```

### Dry run

| Pass | Array |
|---|---|
| Initial | `[64,25,12,22,11]` |
| 1 | `[11,25,12,22,64]` |
| 2 | `[11,12,25,22,64]` |
| 3 | `[11,12,22,25,64]` |
| 4 | `[11,12,22,25,64]` |

| Property | Complexity |
|---|---|
| Best | Θ(n²) |
| Average | Θ(n²) |
| Worst | Θ(n²) |
| Space | O(1) |
| Stable | No |
| In-place | Yes |

**Interview point:** Selection sort performs at most `n - 1` nontrivial swaps.
