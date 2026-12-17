---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-max-consecutive-ones-iii-lc-1004-5b2cd3b00b",
  "slug": "max-consecutive-ones-iii-lc-1004",
  "title": "Max Consecutive Ones III — LC 1004",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 1004,
  "sourceStartLine": 9204,
  "sourceEndLine": 9236,
  "sourceHeading": "Max Consecutive Ones III — LC 1004"
}
---
### 8.7 Max Consecutive Ones III — LC 1004

Find the longest window containing at most k zeros.

```java
public int longestOnes(int[] nums, int k) {

    int left = 0;
    int zeros = 0;
    int max = 0;

    for (int right = 0; right < nums.length; right++) {

        if (nums[right] == 0) {

            zeros++;
        }

        while (zeros > k) {

            if (nums[left] == 0) {

                zeros--;
            }

            left++;
        }

        max = Math.max(max, right - left + 1);
    }

    return max;
}
```

For [1,1,0,0,1,1,1,0,1] and k = 2, the maximum valid length is 7.

Time: O(n). Space: O(1).
