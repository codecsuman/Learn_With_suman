---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backtracking-12-4-reverse-array-using-recursion",
  "slug": "12-4-reverse-array-using-recursion",
  "title": "12.4 Reverse Array Using Recursion",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Recursion and Backtracking",
  "difficulty": "beginner"
}
---
## 12.4 Reverse Array Using Recursion

```java
static void reverse(int[] arr, int left, int right) {

    if (left >= right) {
        return;
    }

    int temp = arr[left];

    arr[left] = arr[right];

    arr[right] = temp;

    reverse(arr, left + 1, right - 1);
}
```

Call:

```java
reverse(arr, 0, arr.length - 1);
```

Time O(n), space O(n).
