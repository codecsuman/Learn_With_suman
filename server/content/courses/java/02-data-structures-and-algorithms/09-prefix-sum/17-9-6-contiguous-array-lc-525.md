---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-6-contiguous-array-lc-525",
  "slug": "9-6-contiguous-array-lc-525",
  "title": "9.6 Contiguous Array — LC 525",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Prefix Sum",
  "difficulty": "intermediate"
}
---
## 9.6 Contiguous Array — LC 525

Find the maximum length of a subarray containing an equal number of zeroes and ones.

### Approach

- Treat `0` as `-1`.
- Treat `1` as `+1`.
- Calculate the running sum.
- Store the earliest index of every prefix sum.
- A repeated prefix sum identifies a balanced subarray.

```java
sum += nums[i] == 0 ? -1 : 1;
```

Initialize the map with:

```java
map.put(0, -1);
```

Time O(n) expected, space O(n).
