---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-6-quick-sort",
  "slug": "4-6-quick-sort",
  "title": "4.6 Quick Sort",
  "order": 19,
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
## 4.6 Quick Sort

### Concept

Quick sort selects a pivot and partitions elements around it.

- Smaller or equal elements move to the left.
- Larger elements move to the right.
- Both remaining sections are recursively sorted.

### Java implementation — Lomuto partition

```java
public static void quickSort(
        int[] arr, int low, int high) {

    if (low < high) {

        int pivotIndex = partition(arr, low, high);

        quickSort(arr, low, pivotIndex - 1);

        quickSort(arr, pivotIndex + 1, high);
    }
}

private static int partition(
        int[] arr, int low, int high) {

    // Select the last element as pivot
    int pivot = arr[high];

    int i = low - 1;

    for (int j = low; j < high; j++) {

        if (arr[j] <= pivot) {

            i++;

            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }

    // Put pivot at its final position
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;

    return i + 1;
}
```

### Calling the method

```java
int[] arr = {10, 7, 8, 9, 1, 5};

quickSort(arr, 0, arr.length - 1);

System.out.println(Arrays.toString(arr));
```

Output:

```text
[1, 5, 7, 8, 9, 10]
```

### Complexity

| Property | Complexity |
|---|---|
| Best | O(n log n) |
| Average | O(n log n) |
| Worst | O(n²) |
| Average stack space | O(log n) |
| Worst stack space | O(n) |
| Stable | No |
| In-place partition | Yes |

**Important interview point:** Choosing the last element as pivot can create highly unbalanced partitions for sorted arrays. Randomized pivot selection helps reduce this risk.
