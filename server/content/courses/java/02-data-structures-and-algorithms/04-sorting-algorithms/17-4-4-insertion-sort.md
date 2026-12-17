---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-4-insertion-sort",
  "slug": "4-4-insertion-sort",
  "title": "4.4 Insertion Sort",
  "order": 17,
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
## 4.4 Insertion Sort

### Concept

Maintain a sorted section and insert each new element into its correct position.

It works similarly to arranging playing cards in your hand.

```java
public static void insertionSort(int[] arr) {

    for (int i = 1; i < arr.length; i++) {

        int key = arr[i];

        int j = i - 1;

        // Shift larger elements to the right
        while (j >= 0 && arr[j] > key) {

            arr[j + 1] = arr[j];

            j--;
        }

        // Insert the current element
        arr[j + 1] = key;
    }
}
```

### Dry run

| Key | Array after insertion |
|---:|---|
| Initial | `[5,3,4,1,2]` |
| 3 | `[3,5,4,1,2]` |
| 4 | `[3,4,5,1,2]` |
| 1 | `[1,3,4,5,2]` |
| 2 | `[1,2,3,4,5]` |

| Property | Complexity |
|---|---|
| Best | O(n) |
| Average | O(n²) |
| Worst | O(n²) |
| Space | O(1) |
| Stable | Yes |
| In-place | Yes |

Insertion sort is particularly useful for small or nearly sorted arrays.
