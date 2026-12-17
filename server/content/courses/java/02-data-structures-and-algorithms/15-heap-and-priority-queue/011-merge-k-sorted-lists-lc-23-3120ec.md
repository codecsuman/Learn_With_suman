---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-merge-k-sorted-lists-lc-23-3120eceefb",
  "slug": "merge-k-sorted-lists-lc-23",
  "title": "Merge k Sorted Lists — LC 23",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 23,
  "sourceStartLine": 13762,
  "sourceEndLine": 13767,
  "sourceHeading": "Merge k Sorted Lists — LC 23"
}
---
### 15.9 Merge k Sorted Lists — LC 23

Use one min heap containing the head of every nonempty list. Poll the smallest node and insert its successor. Continue until the heap is empty.

Time: O(N log(k+1)). Space: O(k), where N is total node count.

See Module 10 for the full Java implementation.
