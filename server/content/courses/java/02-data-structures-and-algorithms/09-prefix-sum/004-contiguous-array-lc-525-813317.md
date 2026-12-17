---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-contiguous-array-lc-525-813317b871",
  "slug": "contiguous-array-lc-525",
  "title": "Contiguous Array — LC 525",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 525,
  "sourceStartLine": 9626,
  "sourceEndLine": 9663,
  "sourceHeading": "Contiguous Array — LC 525"
}
---
### 9.4 Contiguous Array — LC 525

Find the longest contiguous binary subarray containing an equal number of zeros and ones.
Key observation
Treat every zero as -1 and every one as +1.

An equal number of zeros and ones becomes a zero-sum subarray.

```java
public int findMaxLength(int[] nums) {

    Map<Integer, Integer> map = new HashMap<>();

    map.put(0, -1);

    int sum = 0;
    int max = 0;

    for (int i = 0; i < nums.length; i++) {

        sum += nums[i] == 0 ? -1 : 1;

        if (map.containsKey(sum)) {

            max = Math.max(max, i - map.get(sum));

        } else {

            map.put(sum, i);
        }
    }

    return max;
}
```

Input: [0,1,0,1,1].

Transformed: [-1,1,-1,1,1].

Longest zero-sum subarray length: 4.

Time: O(n) average. Space: O(n).
