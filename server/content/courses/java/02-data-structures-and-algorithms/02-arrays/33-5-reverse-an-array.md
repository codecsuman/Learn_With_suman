---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-5-reverse-an-array",
  "slug": "5-reverse-an-array",
  "title": "5. Reverse an Array",
  "order": 33,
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
## 5. Reverse an Array

```text
Input: [1, 2, 3, 4, 5]
Output: [5, 4, 3, 2, 1]
```

### Technique — Two pointers

```java
public static void reverse(int[] arr) {

    int left = 0;
    int right = arr.length - 1;

    while (left < right) {

        // Swap opposite elements
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }
}
```

### Dry run

| Step | Left | Right | Array after swapping |
|---|---:|---:|---|
| Initial | 0 | 4 | `[1,2,3,4,5]` |
| 1 | 0 | 4 | `[5,2,3,4,1]` |
| 2 | 1 | 3 | `[5,4,3,2,1]` |

**Time:** O(n)

**Space:** O(1)
