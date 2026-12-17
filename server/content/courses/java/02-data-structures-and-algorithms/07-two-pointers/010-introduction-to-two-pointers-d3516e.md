---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-introduction-to-two-pointers-d3516ed3f8",
  "slug": "introduction-to-two-pointers",
  "title": "Introduction to Two Pointers",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 8477,
  "sourceEndLine": 8512,
  "sourceHeading": "Introduction to Two Pointers"
}
---
### 7.1 Introduction to Two Pointers

The two-pointer technique uses two variables to track different positions in a data structure.

Instead of using nested loops to examine every possible pair, we move the pointers according to a condition.

This can often reduce an O(n²) solution to O(n).
Types of two-pointer techniques

| Type | Pointer movement | Applications |
| --- | --- | --- |
| Opposite direction | Start and end towards center | Palindrome, Two Sum II |
| Same direction | Both move forward | Move Zeroes, Remove Element |
| Fast and slow | Move at different speeds | Linked list cycle |
| Multiple pointers | Fixed position plus moving pointers | 3Sum, 4Sum |

Opposite-direction pointers1
L →
2
 
3
 
4
 
5
 
6
← R
Same-direction pointers1
 
2
Slow →
0
 
3
 
0
Fast →
4
