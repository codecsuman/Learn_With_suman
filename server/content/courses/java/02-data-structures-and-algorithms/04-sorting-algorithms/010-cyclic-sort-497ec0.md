---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-cyclic-sort-497ec077b8",
  "slug": "cyclic-sort",
  "title": "Cyclic sort",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 7012,
  "sourceEndLine": 7040,
  "sourceHeading": "Cyclic Sort"
}
---
### 4.10 Cyclic Sort

In placement preparation, cyclic sort commonly refers to index placement for arrays containing integers from 1 through n.

```java
static void cyclicSort(int[] arr) {

    int i = 0;

    while (i < arr.length) {

        int correct = arr[i] - 1;

        if (arr[i] != arr[correct]) {

            swap(arr, i, correct);

        } else {

            i++;
        }
    }
}
```

This assumes every value belongs to the range 1 through n. For a permutation, it sorts the array in O(n) time and O(1) space.


### Applications:

- Missing number.
- Find duplicate numbers.
- First missing positive.
- Find all disappeared numbers.
- Set mismatch.
This specialized index-placement algorithm is distinct from general-purpose Cycle Sort.
