---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-subarray-sum-equals-k-lc-560-192f716eec",
  "slug": "subarray-sum-equals-k-lc-560",
  "title": "Subarray Sum Equals K — LC 560",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 560,
  "sourceStartLine": 9664,
  "sourceEndLine": 9693,
  "sourceHeading": "Subarray Sum Equals K — LC 560"
}
---
### 9.5 Subarray Sum Equals K — LC 560

Number of subarrays with sum exactly k.

You have previously practiced this problem using HashMap.

```java
public int subarraySum(int[] nums, int k) {

    Map<Integer, Integer> map = new HashMap<>();

    map.put(0, 1);

    int sum = 0;
    int count = 0;

    for (int num : nums) {

        sum += num;

        count += map.getOrDefault(sum - k, 0);

        map.put(sum, map.getOrDefault(sum, 0) + 1);
    }

    return count;
}
```

Important distinction
For counting subarrays, store prefix sum frequencies.

For finding the longest subarray, store the earliest prefix index.

Time: O(n) average. Space: O(n).
