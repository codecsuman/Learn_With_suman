---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-selection-sort-04bee26c72",
  "slug": "selection-sort",
  "title": "Selection sort",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6696,
  "sourceEndLine": 6717,
  "sourceHeading": "Selection Sort"
}
---
### 4.2 Selection Sort

Find the smallest remaining element and place it in its correct position.

```java
static void selectionSort(int[] arr) {

    for (int i = 0; i < arr.length - 1; i++) {

        int min = i;

        for (int j = i + 1; j < arr.length; j++) {

            if (arr[j] < arr[min]) {

                min = j;
            }
        }

        int temp = arr[i];
        arr[i] = arr[min];
        arr[min] = temp;
    }
}
```

Time: O(n²) in all cases. Space: O(1). Usually unstable.
