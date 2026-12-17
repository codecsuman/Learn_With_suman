---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-find-second-largest-element-90486fd876",
  "slug": "find-second-largest-element",
  "title": "Find second-largest element",
  "order": 2,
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
  "sourceStartLine": 5211,
  "sourceEndLine": 5237,
  "sourceHeading": "Find Second-Largest Distinct Element"
}
---
### 2.2 Find Second-Largest Distinct Element

static Integer secondLargest(int[] arr) {

    Integer first = null;
    Integer second = null;


```java
    for (int num : arr) {

        if (first == null || num > first) {

            second = first;
            first = num;

        } else if (num < first &&
                   (second == null || num > second)) {

            second = num;
        }
    }

    return second;
}
```

For [10, 5, 10, 8], the answer is 8, not 10.

Returns null if a second distinct element does not exist.

Time: O(n). Space: O(1).
