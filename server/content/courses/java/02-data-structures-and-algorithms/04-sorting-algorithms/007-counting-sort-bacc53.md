---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-counting-sort-bacc538d00",
  "slug": "counting-sort",
  "title": "Counting sort",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6887,
  "sourceEndLine": 6924,
  "sourceHeading": "Counting Sort"
}
---
### 4.7 Counting Sort

Counting sort counts occurrences of integer values rather than comparing elements.

```java
static void countingSort(int[] arr) {

    if (arr.length == 0) return;

    int max = arr[0];
    int min = arr[0];

    for (int num : arr) {

        max = Math.max(max, num);
        min = Math.min(min, num);
    }

    int[] count = new int[max - min + 1];

    for (int num : arr) {

        count[num - min]++;
    }

    int index = 0;

    for (int i = 0; i < count.length; i++) {

        while (count[i] > 0) {

            arr[index++] = i + min;
            count[i]--;
        }
    }
}
```

This assumes the numeric range is small enough to represent and allocate safely.

Time: O(n+k). Space: O(k), where k is the value range.

A stable counting sort for records uses cumulative counts and an output array.
