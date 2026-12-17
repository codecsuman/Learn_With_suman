---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-and-or-xor-and-not-86860f38d9",
  "slug": "and-or-xor-and-not",
  "title": "AND, OR, XOR and NOT",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 15984,
  "sourceEndLine": 16025,
  "sourceHeading": "AND, OR, XOR and NOT"
}
---
### 19.1 AND, OR, XOR and NOT


### Consider:

a = 5 = 0101
b = 3 = 0011

| Operation | Binary result | Decimal |
| --- | --- | --- |
| a &amp; b | 0001 | 1 |
| a \&#124; b | 0111 | 7 |
| a ^ b | 0110 | 6 |
| ~a | Inverts all 32 bits | -6 |

Interactive bitwise calculator
A5
B3
ANDORXORNOT A
A
0
0
0
0
0
1
0
1
B
0
0
0
0
0
0
1
1
Result
0
0
0
0
0
1
1
0
Decimal result6
This calculator displays 8-bit unsigned values. Java int operations operate on 32 bits.
