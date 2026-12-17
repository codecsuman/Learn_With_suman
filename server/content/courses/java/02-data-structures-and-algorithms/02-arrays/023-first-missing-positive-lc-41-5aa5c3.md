---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-first-missing-positive-lc-41-5aa5c3d601",
  "slug": "first-missing-positive-lc-41",
  "title": "First Missing Positive — LC 41",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Hard",
  "leetcode": 41,
  "difficulty": "hard",
  "sourceStartLine": 5806,
  "sourceEndLine": 5844,
  "sourceHeading": "First Missing Positive — LC 41"
}
---
### 2.23 First Missing Positive — LC 41

Technique: In-place index placement.

Place value x at index x - 1 if it belongs to the range 1 through n.

```java
public int firstMissingPositive(int[] nums) {

    int n = nums.length;

    for (int i = 0; i < n; i++) {

        while (nums[i] > 0 &&
               nums[i] <= n &&
               nums[nums[i] - 1] != nums[i]) {

            int target = nums[i] - 1;

            int temp = nums[i];
            nums[i] = nums[target];
            nums[target] = temp;
        }
    }

    for (int i = 0; i < n; i++) {

        if (nums[i] != i + 1) {

            return i + 1;
        }
    }

    return n + 1;
}
```

Input [3,4,-1,1] can become [1,-1,3,4].

Index 1 should contain 2, so the answer is 2.

Time: O(n). Space: O(1).

Although a while loop is nested, each successful swap places a relevant value in its proper position, bounding the total swaps.
