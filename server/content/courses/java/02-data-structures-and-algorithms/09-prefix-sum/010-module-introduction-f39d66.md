---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-module-introduction-f39d66dadc",
  "slug": "module-introduction",
  "title": "Module introduction",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "reference",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 9520,
  "sourceEndLine": 9547,
  "sourceHeading": "Module introduction"
}
---
MODULE 9 — Prefix Sum
Prefix sum stores accumulated values so that range queries can be calculated efficiently.


### For:

arr = [2,4,1,5,3]

### A prefix array with an initial zero is:

prefix = [0,2,6,7,12,15]
Formula

### For an inclusive range from l to r:


```text
\[
sum(l,r)=prefix[r+1]-prefix[l]
\]
```

Prefix sum range query
Original array02
14
21
35
43
Prefix array00
12
26
37
412
515
Left index1
Right index3
prefix[right + 1] − prefix[left]12 − 2
10
