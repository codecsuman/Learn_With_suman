---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-reverse-an-array-5e621222f3",
  "slug": "reverse-an-array",
  "title": "Reverse an array",
  "order": 5,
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
  "sourceStartLine": 5269,
  "sourceEndLine": 5299,
  "sourceHeading": "Reverse an Array"
}
---
### 2.5 Reverse an Array

Technique: Two pointers

```java
static void reverse(int[] arr) {

    int left = 0;
    int right = arr.length - 1;

    while (left < right) {

        int temp = arr[left];

        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }
}
```

Time: O(n). Space: O(1).
Reverse array — two-pointer dry run01
L
12
 
23
 
34
 
45
R
Swap the first and last elements.
ResetNext swap
