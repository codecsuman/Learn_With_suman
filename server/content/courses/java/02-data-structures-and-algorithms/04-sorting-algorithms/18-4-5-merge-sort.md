---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-5-merge-sort",
  "slug": "4-5-merge-sort",
  "title": "4.5 Merge Sort",
  "order": 18,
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
## 4.5 Merge Sort

### Concept — Divide and conquer

Merge sort works through three steps.

1. Divide the array into two halves.
2. Recursively sort both halves.
3. Merge the sorted halves.

### Example

```text
Original: [8,3,5,4]

Divide into:
[8,3] and [5,4]

Divide again:
[8] [3] [5] [4]

Merge:
[3,8] and [4,5]

Final:
[3,4,5,8]
```

### Java implementation

```java
public static void mergeSort(int[] arr) {

    int[] temp = new int[arr.length];

    divide(arr, temp, 0, arr.length - 1);
}

private static void divide(
        int[] arr, int[] temp, int left, int right) {

    // Base case
    if (left >= right) {
        return;
    }

    int mid = left + (right - left) / 2;

    // Sort left half
    divide(arr, temp, left, mid);

    // Sort right half
    divide(arr, temp, mid + 1, right);

    // Merge both halves
    mergeHalves(arr, temp, left, mid, right);
}

private static void mergeHalves(
        int[] arr, int[] temp,
        int left, int mid, int right) {

    int i = left;
    int j = mid + 1;
    int k = left;

    // Compare both sorted halves
    while (i <= mid && j <= right) {

        if (arr[i] <= arr[j]) {

            temp[k++] = arr[i++];

        } else {

            temp[k++] = arr[j++];
        }
    }

    // Copy leftover left elements
    while (i <= mid) {
        temp[k++] = arr[i++];
    }

    // Copy leftover right elements
    while (j <= right) {
        temp[k++] = arr[j++];
    }

    // Copy sorted data back
    for (int p = left; p <= right; p++) {
        arr[p] = temp[p];
    }
}
```

### Complexity calculation

At each recursion level, merging processes O(n) elements in total.

The recursion tree has O(log n) levels.

\[
T(n)=2T(n/2)+O(n)
\]

\[
T(n)=O(n\log n)
\]

| Property | Complexity |
|---|---|
| Best | O(n log n) |
| Average | O(n log n) |
| Worst | O(n log n) |
| Space | O(n) |
| Stable | Yes |
| In-place | No |
