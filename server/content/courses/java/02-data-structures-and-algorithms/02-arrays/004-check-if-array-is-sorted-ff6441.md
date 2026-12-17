---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-check-if-array-is-sorted-ff64416df8",
  "slug": "check-if-array-is-sorted",
  "title": "Check if array is sorted",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Easy",
  "difficulty": "easy",
  "sourceStartLine": 5253,
  "sourceEndLine": 5268,
  "sourceHeading": "Check if Array Is Sorted"
}
---
### 2.4 Check if Array Is Sorted


```java
static boolean isSorted(int[] arr) {

    for (int i = 1; i < arr.length; i++) {

        if (arr[i] < arr[i - 1]) {

            return false;
        }
    }

    return true;
}
```

Checks nondecreasing order, allowing equal adjacent values.

Time: O(n). Space: O(1).
