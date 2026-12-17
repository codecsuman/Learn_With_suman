---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-19-4-number-of-1-bits-lc-191",
  "slug": "19-4-number-of-1-bits-lc-191",
  "title": "19.4 Number of 1 Bits — LC 191",
  "order": 18,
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
## 19.4 Number of 1 Bits — LC 191

Brian Kernighan's algorithm:

```java
public int hammingWeight(int n) {

    int count = 0;

    while (n != 0) {

        n = n & (n - 1);

        count++;
    }

    return count;
}
```

The loop runs once per set bit.
