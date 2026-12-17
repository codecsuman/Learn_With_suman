---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-find-smallest-element-ba990b120c",
  "slug": "find-smallest-element",
  "title": "Find smallest element",
  "order": 3,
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
  "sourceStartLine": 5238,
  "sourceEndLine": 5252,
  "sourceHeading": "Find Smallest Element"
}
---
### 2.3 Find Smallest Element


```java
static int smallest(int[] arr) {

    int min = arr[0];

    for (int num : arr) {

        min = Math.min(min, num);
    }

    return min;
}
```

Assumes a nonempty array.

Time: O(n). Space: O(1).
