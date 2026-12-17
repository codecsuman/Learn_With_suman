---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-heap-sort-3fa49ef501",
  "slug": "heap-sort",
  "title": "Heap sort",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6835,
  "sourceEndLine": 6886,
  "sourceHeading": "Heap Sort"
}
---
### 4.6 Heap Sort

Heap sort builds a max heap and repeatedly moves the maximum element to the end.

```java
static void heapSort(int[] arr) {

    int n = arr.length;

    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--) {

        heapify(arr, n, i);
    }

    // Move largest element to end
    for (int i = n - 1; i > 0; i--) {

        swap(arr, 0, i);

        heapify(arr, i, 0);
    }
}

static void heapify(int[] arr, int n, int i) {

    while (true) {

        int largest = i;

        int l = 2 * i + 1;
        int r = 2 * i + 2;

        if (l < n && arr[l] > arr[largest]) {

            largest = l;
        }

        if (r < n && arr[r] > arr[largest]) {

            largest = r;
        }

        if (largest == i) break;

        swap(arr, i, largest);

        i = largest;
    }
}
```

Reuse the swap() method from quick sort.

Time: O(n log n) worst case. Space: O(1) with iterative heapify. Unstable.

Building the initial heap takes O(n), not O(n log n).
