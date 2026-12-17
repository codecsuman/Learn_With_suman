---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-19-1-bitwise-operators",
  "slug": "19-1-bitwise-operators",
  "title": "19.1 Bitwise Operators",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Bit Manipulation",
  "difficulty": "beginner"
}
---
## 19.1 Bitwise Operators

Consider:

```java
int a = 5; // 0101
int b = 3; // 0011
```

| Operator | Expression | Result |
|---|---|---:|
| AND | `a & b` | 1 |
| OR | `a \| b` | 7 |
| XOR | `a ^ b` | 6 |
| NOT | `~a` | -6 |
| Left shift | `a << 1` | 10 |
| Signed right shift | `a >> 1` | 2 |
| Unsigned right shift | `a >>> 1` | 2 |

Java `int` uses 32-bit signed two's-complement representation.
