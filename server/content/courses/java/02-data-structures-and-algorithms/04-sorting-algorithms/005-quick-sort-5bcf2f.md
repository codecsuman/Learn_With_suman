---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-quick-sort-5bcf2f785b",
  "slug": "quick-sort",
  "title": "Quick sort",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6789,
  "sourceEndLine": 6834,
  "sourceHeading": "Quick Sort"
}
---
### 4.5 Quick Sort

Quick sort selects a pivot, partitions elements around the pivot, then recursively sorts the two sides.

```java
static void quickSort(int[] arr, int low, int high) {

    if (low >= high) return;

    int p = partition(arr, low, high);

    quickSort(arr, low, p - 1);
    quickSort(arr, p + 1, high);
}

static int partition(int[] arr, int low, int high) {

    int pivot = arr[high];

    int i = low - 1;

    for (int j = low; j < high; j++) {

        if (arr[j] <= pivot) {

            i++;

            swap(arr, i, j);
        }
    }

    swap(arr, i + 1, high);

    return i + 1;
}

static void swap(int[] arr, int i, int j) {

    int temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}
```

This implementation uses Lomuto partitioning.
- Best/average: O(n log n).
- Worst: O(n²).
- Average recursion space: O(log n).
- Worst recursion space: O(n).
- Unstable.
Randomizing pivot selection can reduce the likelihood of worst-case behavior on distinct-key inputs. Three-way partitioning is useful when many duplicates exist.
