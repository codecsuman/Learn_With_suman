---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-subarray-sum-equals-k-lc-560-d5c68dd2fb",
  "slug": "subarray-sum-equals-k-lc-560",
  "title": "Subarray Sum Equals K — LC 560",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 560,
  "difficulty": "medium",
  "sourceStartLine": 5736,
  "sourceEndLine": 5775,
  "sourceHeading": "Subarray Sum Equals K — LC 560"
}
---
### 2.21 Subarray Sum Equals K — LC 560

Prefix sum + HashMap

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

Why does sum - k work?
If the current prefix sum is S, a previous prefix sum P forms a subarray with sum k when:

```text
\[
S-P=k
\]
```


### Therefore:


```text
\[
P=S-k
\]
```


### Dry run

Input: [1,2,3], k = 3.

| Number | Prefix sum | Required prefix | Count |
| --- | --- | --- | --- |
| 1 | 1 | -2 | 0 |
| 2 | 3 | 0 | 1 |
| 3 | 6 | 3 | 2 |

Answer: 2 subarrays, [1,2] and [3].

Time: O(n) average. Space: O(n).
