---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-huffman-coding-c1ee7ab836",
  "slug": "huffman-coding",
  "title": "Huffman coding",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14079,
  "sourceEndLine": 14088,
  "sourceHeading": "Huffman Coding"
}
---
### 16.14 Huffman Coding

Huffman coding builds an optimal binary prefix code for given symbol frequencies.

### 1. Insert a leaf node for each symbol into a min heap.


### 2. Remove the two lowest-frequency nodes.


### 3. Combine them into a parent with their summed frequency.


### 4. Reinsert the parent.


### 5. Continue until one root remains.


### 6. Assign 0 to left edges and 1 to right edges.

Example codes: A = 0, B = 10, C = 11. No complete code is a prefix of another.
Time: O(n log n) for n distinct symbols.
