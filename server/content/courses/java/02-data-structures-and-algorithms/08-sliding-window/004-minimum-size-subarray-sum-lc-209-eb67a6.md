---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-minimum-size-subarray-sum-lc-209-eb67a68ca1",
  "slug": "minimum-size-subarray-sum-lc-209",
  "title": "Minimum Size Subarray Sum — LC 209",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 209,
  "sourceStartLine": 9062,
  "sourceEndLine": 9116,
  "sourceHeading": "Minimum Size Subarray Sum — LC 209"
}
---
### 8.4 Minimum Size Subarray Sum — LC 209

Find the shortest contiguous subarray whose sum is at least target. The problem guarantees positive array elements.
Approach
- Expand the right pointer until the sum reaches target.
- Update the minimum length.
- Shrink from the left while the condition remains satisfied.

```java
public int minSubArrayLen(int target, int[] nums) {

    int left = 0;

    long sum = 0;

    int min = Integer.MAX_VALUE;

    for (int right = 0; right < nums.length; right++) {

        sum += nums[right];

        while (sum >= target) {

            min = Math.min(
                min,
                right - left + 1
            );

            sum -= nums[left];

            left++;
        }
    }

    return min == Integer.MAX_VALUE ? 0 : min;
}
```


### Dry run

Input: [2,3,1,2,4,3], target = 7.
Variable-size window
Target sum ≥ 702
L/R
13
 
21
 
32
 
44
 
53
 
Window sum2
Minimum length—
Expand right.
ResetPreviousNext step
Time: O(n). Space: O(1).

Important: The positive-number constraint allows the window sum to change monotonically when expanding or shrinking. This approach does not generally work when negative values are allowed.
