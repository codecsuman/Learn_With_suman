---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-move-zeroes-lc-283-2b5899242d",
  "slug": "move-zeroes-lc-283",
  "title": "Move Zeroes — LC 283",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Easy",
  "leetcode": 283,
  "difficulty": "easy",
  "sourceStartLine": 5327,
  "sourceEndLine": 5350,
  "sourceHeading": "Move Zeroes — LC 283"
}
---
### 2.7 Move Zeroes — LC 283

Approach: Write nonzero elements first, then fill remaining positions with zeros.

```java
public void moveZeroes(int[] nums) {

    int index = 0;

    for (int num : nums) {

        if (num != 0) {

            nums[index++] = num;
        }
    }

    while (index < nums.length) {

        nums[index++] = 0;
    }
}
```

Input: [0,1,0,3,12]

Output: [1,3,12,0,0]

Time: O(n). Space: O(1).
