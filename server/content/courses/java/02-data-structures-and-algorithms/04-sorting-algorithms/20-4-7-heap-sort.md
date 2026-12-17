---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-7-heap-sort",
  "slug": "4-7-heap-sort",
  "title": "4.7 Heap Sort",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sorting Algorithms",
  "difficulty": "intermediate"
}
---
## 4.7 Heap Sort

### Concept

Heap sort uses a binary heap.

In a max heap, every parent is greater than or equal to its children.

### Array representation

For an element at index `i`:

| Relationship | Formula |
|---|---|
| Left child | `2 * i + 1` |
| Right child | `2 * i + 2` |
| Parent for i > 0 | `(i - 1) / 2` |

### Java implementation

```java
public static void heapSort(int[] arr) {

    int n = arr.length;

    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--) {

        heapify(arr, n, i);
    }

    // Extract maximum elements
    for (int i = n - 1; i > 0; i--) {

        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;

        heapify(arr, i, 0);
    }
}

private static void heapify(int[] arr, int n, int root) {

    while (root < n / 2) {

        int largest = root;

        int left = 2 * root + 1;
        int right = 2 * root + 2;

        if (left < n && arr[left] > arr[largest]) {
            largest = left;
        }

        if (right < n && arr[right] > arr[largest]) {
            largest = right;
        }

        if (largest == root) {
            break;
        }

        int temp = arr[root];

        arr[root] = arr[largest];

        arr[largest] = temp;

        root = largest;
    }
}
```

### Complexity

- Building the heap — O(n)
- Extracting elements — O(n log n)
- Overall worst case — O(n log n)
- Auxiliary space — O(1) with iterative heapify
- Stable — No
- In-place — Yes
