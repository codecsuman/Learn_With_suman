---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-queue-15-3-heapify-and-heap-sort",
  "slug": "15-3-heapify-and-heap-sort",
  "title": "15.3 Heapify and Heap Sort",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Heap and Priority Queue",
  "difficulty": "intermediate"
}
---
## 15.3 Heapify and Heap Sort

Heapify restores the heap property after an element is changed.

```java
static void heapify(int[] arr, int n, int i) {

    int largest = i;

    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) {

        largest = left;
    }

    if (right < n && arr[right] > arr[largest]) {

        largest = right;
    }

    if (largest != i) {

        int temp = arr[i];

        arr[i] = arr[largest];

        arr[largest] = temp;

        heapify(arr, n, largest);
    }
}

static void heapSort(int[] arr) {

    int n = arr.length;

    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--) {

        heapify(arr, n, i);
    }

    // Move largest element to the end
    for (int i = n - 1; i > 0; i--) {

        int temp = arr[0];

        arr[0] = arr[i];

        arr[i] = temp;

        heapify(arr, i, 0);
    }
}
```

Time O(n log n).

The recursive implementation uses O(log n) stack space. Iterative heapify can reduce auxiliary space to O(1).
