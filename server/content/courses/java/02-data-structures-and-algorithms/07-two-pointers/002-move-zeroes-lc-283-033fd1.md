---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-move-zeroes-lc-283-033fd1202e",
  "slug": "move-zeroes-lc-283",
  "title": "Move Zeroes — LC 283",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 283,
  "sourceStartLine": 8558,
  "sourceEndLine": 8592,
  "sourceHeading": "Move Zeroes — LC 283"
}
---
### 7.3 Move Zeroes — LC 283

Problem: Move all zeros to the end while preserving the order of nonzero elements.
Approach
Use a slow pointer to track the next nonzero position and a fast pointer to examine every element.

```java
class Solution {

    public void moveZeroes(int[] nums) {

        int slow = 0;

        for (int fast = 0; fast < nums.length; fast++) {

            if (nums[fast] != 0) {

                int temp = nums[slow];

                nums[slow] = nums[fast];
                nums[fast] = temp;

                slow++;
            }
        }
    }
}
```


### Dry run

Move Zeroes dry run
00
S F
11
20
33
412
Next fast index: 0. Next nonzero position: 0.
ResetPreviousNext
Time: O(n). Space: O(1).
