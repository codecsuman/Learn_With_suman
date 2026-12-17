---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-subarray-xor-equal-to-k-fa9acaa002",
  "slug": "subarray-xor-equal-to-k",
  "title": "Subarray XOR equal to K",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 8259,
  "sourceEndLine": 8310,
  "sourceHeading": "Subarray XOR Equal to K"
}
---
### 6.12 Subarray XOR Equal to K

Technique: Prefix XOR + HashMap.

The XOR of a subarray is obtained by XORing two prefix XOR values.


### If:


```text
\[
prefixXor \oplus previousXor=k
\]
```


### Then:


```text
\[
previousXor=prefixXor\oplus k
\]
```


```java
static long countSubarrayXor(int[] arr, int k) {

    Map<Integer, Integer> map = new HashMap<>();

    map.put(0, 1);

    int xor = 0;

    long count = 0;

    for (int num : arr) {

        xor ^= num;

        int required = xor ^ k;

        count += map.getOrDefault(required, 0);

        map.put(xor, map.getOrDefault(xor, 0) + 1);
    }

    return count;
}
```


### Dry run

Input: [4,2,2,6,4], k = 6.

| Number | Prefix XOR | Required XOR | Total count |
| --- | --- | --- | --- |
| 4 | 4 | 2 | 0 |
| 2 | 6 | 0 | 1 |
| 2 | 4 | 2 | 1 |
| 6 | 2 | 4 | 3 |
| 4 | 6 | 0 | 4 |

Answer: 4.

Time: O(n) average. Space: O(n).
Prefix hashing comparison

| Problem | Stored information | Required lookup |
| --- | --- | --- |
| Subarray Sum Equals K | Prefix sum frequency | sum - k |
| Longest Zero-Sum Subarray | First prefix sum index | sum |
| Subarray XOR Equal to K | Prefix XOR frequency | xor ^ k |
