---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-continuous-subarray-sum-lc-523-99a59d5e71",
  "slug": "continuous-subarray-sum-lc-523",
  "title": "Continuous Subarray Sum — LC 523",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 523,
  "sourceStartLine": 9728,
  "sourceEndLine": 9770,
  "sourceHeading": "Continuous Subarray Sum — LC 523"
}
---
### 9.7 Continuous Subarray Sum — LC 523

Determine whether a contiguous subarray of length at least two has a sum divisible by k.
Main mathematical idea
If two prefix sums have the same remainder when divided by k, their difference is divisible by k.

```java
public boolean checkSubarraySum(int[] nums, int k) {

    Map<Long, Integer> map = new HashMap<>();

    map.put(0L, -1);

    long sum = 0;
    long divisor = Math.abs((long) k);

    for (int i = 0; i < nums.length; i++) {

        sum += nums[i];

        long remainder = divisor == 0
            ? sum
            : Math.floorMod(sum, divisor);

        if (map.containsKey(remainder)) {

            if (i - map.get(remainder) >= 2) {

                return true;
            }

        } else {

            map.put(remainder, i);
        }
    }

    return false;
}
```

Example: [23,2,4,6,7], k = 6.

The subarray [2,4] has sum 6 and length 2.

This implementation also handles a generalized k = 0 case by searching for a zero-sum subarray of sufficient length.

Time: O(n) average. Space: O(n).
