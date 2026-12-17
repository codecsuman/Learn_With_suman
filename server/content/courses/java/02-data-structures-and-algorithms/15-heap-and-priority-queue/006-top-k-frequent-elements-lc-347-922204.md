---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-top-k-frequent-elements-lc-347-922204c54e",
  "slug": "top-k-frequent-elements-lc-347",
  "title": "Top K Frequent Elements — LC 347",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 347,
  "sourceStartLine": 13643,
  "sourceEndLine": 13651,
  "sourceHeading": "Top K Frequent Elements — LC 347"
}
---
### 15.4 Top K Frequent Elements — LC 347

Previously covered in Hashing.
- Build a frequency map.
- Store distinct numbers in a min heap ordered by frequency.
- Keep only k elements.
- Return the remaining heap elements.
Time: O(n+u log(k+1)) average; u is the distinct count.

A frequency bucket implementation achieves expected O(n) time.
