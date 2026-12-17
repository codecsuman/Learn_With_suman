---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-missing-number-lc-268-517468f7be",
  "slug": "missing-number-lc-268",
  "title": "Missing Number — LC 268",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Easy",
  "leetcode": 268,
  "difficulty": "easy",
  "sourceStartLine": 5351,
  "sourceEndLine": 5369,
  "sourceHeading": "Missing Number — LC 268"
}
---
### 2.8 Missing Number — LC 268

Given distinct numbers from 0 through n with one missing value.

Approach: XOR cancellation.

```java
public int missingNumber(int[] nums) {

    int ans = nums.length;

    for (int i = 0; i < nums.length; i++) {

        ans ^= i ^ nums[i];
    }

    return ans;
}
```


### Properties:

x ^ x = 0
x ^ 0 = x
Time: O(n). Space: O(1).
