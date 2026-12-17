---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-3-find-smallest-element",
  "slug": "3-find-smallest-element",
  "title": "3. Find Smallest Element",
  "order": 31,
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
## 3. Find Smallest Element

```text
Input: [8, 3, 7, 1, 9]
Output: 1
```

```java
public static int smallest(int[] arr) {

    int min = arr[0];

    for (int i = 1; i < arr.length; i++) {

        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min;
}
```

The input must be nonempty.

**Time:** O(n)

**Space:** O(1)
