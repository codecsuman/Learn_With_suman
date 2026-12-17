---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-find-largest-element-3606bc5a30",
  "slug": "find-largest-element",
  "title": "Find largest element",
  "order": 1,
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
  "sourceStartLine": 5191,
  "sourceEndLine": 5210,
  "sourceHeading": "Find Largest Element"
}
---
### 2.1 Find Largest Element

Input: [3, 8, 2, 10, 5]

Output: 10

```java
static int largest(int[] arr) {

    int max = arr[0];

    for (int num : arr) {

        if (num > max) {
            max = num;
        }
    }

    return max;
}
```

Assumes a nonempty array.

Time: O(n). Space: O(1).
