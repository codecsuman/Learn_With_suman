---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-merge-sort-a60800b56e",
  "slug": "merge-sort",
  "title": "Merge sort",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6741,
  "sourceEndLine": 6788,
  "sourceHeading": "Merge Sort"
}
---
### 4.4 Merge Sort

Merge sort uses divide and conquer.

### 1. Divide the array into two halves.


### 2. Recursively sort each half.


### 3. Merge the sorted halves.

Divide into individual elements, then merge back in sorted order.

```java
static void mergeSort(int[] a, int l, int r) {

    if (l >= r) return;

    int m = l + (r - l) / 2;

    mergeSort(a, l, m);

    mergeSort(a, m + 1, r);

    merge(a, l, m, r);
}

static void merge(int[] a, int l, int m, int r) {

    int[] temp = new int[r - l + 1];

    int i = l, j = m + 1, k = 0;

    while (i <= m && j <= r) {

        if (a[i] <= a[j]) {

            temp[k++] = a[i++];

        } else {

            temp[k++] = a[j++];
        }
    }

    while (i <= m) temp[k++] = a[i++];
    while (j <= r) temp[k++] = a[j++];

    for (int x = 0; x < temp.length; x++) {

        a[l + x] = temp[x];
    }
}
```


### Call:

mergeSort(arr, 0, arr.length - 1);
Time: O(n log n). Peak auxiliary space: O(n). Stable.
