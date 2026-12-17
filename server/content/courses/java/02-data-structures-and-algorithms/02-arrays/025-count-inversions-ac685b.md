---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-count-inversions-ac685bc0ac",
  "slug": "count-inversions",
  "title": "Count inversions",
  "order": 25,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Hard",
  "difficulty": "hard",
  "sourceStartLine": 5884,
  "sourceEndLine": 5937,
  "sourceHeading": "Count Inversions"
}
---
### 2.25 Count Inversions

An inversion is a pair of indices (i,j) where i precedes j and arr[i] is greater than arr[j].

Input [2,4,1,3,5].

Inversions: (2,1), (4,1), (4,3).

Answer: 3.

Optimal technique: Modified merge sort.

```java
static long countInversions(int[] arr) {

    return sortCount(arr, new int[arr.length],
                     0, arr.length - 1);
}

static long sortCount(int[] a, int[] temp,
                      int l, int r) {

    if (l >= r) return 0;

    int m = l + (r - l) / 2;

    long count = sortCount(a, temp, l, m)
               + sortCount(a, temp, m + 1, r);

    int i = l, j = m + 1, k = l;

    while (i <= m && j <= r) {

        if (a[i] <= a[j]) {

            temp[k++] = a[i++];

        } else {

            count += m - i + 1;

            temp[k++] = a[j++];
        }
    }

    while (i <= m) temp[k++] = a[i++];

    while (j <= r) temp[k++] = a[j++];

    for (i = l; i <= r; i++) {

        a[i] = temp[i];
    }

    return count;
}
```

Time: O(n log n). Space: O(n). This implementation also sorts the input.
