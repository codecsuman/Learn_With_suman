---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-2-bubble-sort",
  "slug": "4-2-bubble-sort",
  "title": "4.2 Bubble Sort",
  "order": 15,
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
## 4.2 Bubble Sort

### Concept

Compare adjacent elements and swap them when they are in the wrong order.

After every complete pass, the largest remaining element reaches its correct position.

```java
public static void bubbleSort(int[] arr) {

    int n = arr.length;

    for (int i = 0; i < n - 1; i++) {

        boolean swapped = false;

        for (int j = 0; j < n - i - 1; j++) {

            if (arr[j] > arr[j + 1]) {

                int temp = arr[j];

                arr[j] = arr[j + 1];

                arr[j + 1] = temp;

                swapped = true;
            }
        }

        // Stop if the array is already sorted
        if (!swapped) {
            break;
        }
    }
}
```

### Dry run

Input:

```text
[5,3,8,1,2]
```

| Pass | Array |
|---|---|
| Initial | `[5,3,8,1,2]` |
| 1 | `[3,5,1,2,8]` |
| 2 | `[3,1,2,5,8]` |
| 3 | `[1,2,3,5,8]` |
| 4 | Already sorted |

| Property | Complexity |
|---|---|
| Best | O(n) |
| Average | O(n²) |
| Worst | O(n²) |
| Space | O(1) |
| Stable | Yes |
| In-place | Yes |
