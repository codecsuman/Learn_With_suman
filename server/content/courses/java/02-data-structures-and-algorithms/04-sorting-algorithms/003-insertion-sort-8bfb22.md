---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-insertion-sort-8bfb22fac4",
  "slug": "insertion-sort",
  "title": "Insertion sort",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6718,
  "sourceEndLine": 6740,
  "sourceHeading": "Insertion Sort"
}
---
### 4.3 Insertion Sort

Build a sorted portion by inserting each new element into its correct position.

```java
static void insertionSort(int[] arr) {

    for (int i = 1; i < arr.length; i++) {

        int key = arr[i];
        int j = i - 1;

        while (j >= 0 && arr[j] > key) {

            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}
```

Best: O(n). Average/worst: O(n²). Space: O(1). Stable.
Interactive sorting visualization
BubbleSelectionInsertion
Step 1 of 7Original array
ResetPreviousNext step
