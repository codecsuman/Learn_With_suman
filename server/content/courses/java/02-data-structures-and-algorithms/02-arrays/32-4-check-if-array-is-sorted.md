---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-4-check-if-array-is-sorted",
  "slug": "4-check-if-array-is-sorted",
  "title": "4. Check if Array Is Sorted",
  "order": 32,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Easy",
  "difficulty": "easy"
}
---
## 4. Check if Array Is Sorted

```text
Input: [1, 2, 2, 4, 5]
Output: true
```

Compare each element with its previous element.

```java
public static boolean isSorted(int[] arr) {

    for (int i = 1; i < arr.length; i++) {

        // A decrease breaks ascending order
        if (arr[i] < arr[i - 1]) {
            return false;
        }
    }

    return true;
}
```

**Best case:** O(1)

**Worst case:** O(n)

**Space:** O(1)

This checks nondecreasing order, so duplicate values are allowed.
