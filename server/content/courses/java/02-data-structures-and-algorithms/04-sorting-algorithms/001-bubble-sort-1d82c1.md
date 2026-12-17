---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-bubble-sort-1d82c120b9",
  "slug": "bubble-sort",
  "title": "Bubble sort",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6666,
  "sourceEndLine": 6695,
  "sourceHeading": "Bubble Sort"
}
---
### 4.1 Bubble Sort

Repeatedly compare adjacent elements and swap if they appear in the wrong order.

```java
static void bubbleSort(int[] arr) {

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

        if (!swapped) break;
    }
}
```

After every full pass, the largest remaining element reaches its correct position.
- Best: O(n) with early exit.
- Average/worst: O(n²).
- Space: O(1).
- Stable: Yes.
