---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-19-5-single-number-lc-136",
  "slug": "19-5-single-number-lc-136",
  "title": "19.5 Single Number — LC 136",
  "order": 19,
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
## 19.5 Single Number — LC 136

### XOR properties

```text
a ^ a = 0
a ^ 0 = a
a ^ b = b ^ a
```

```java
public int singleNumber(int[] nums) {

    int result = 0;

    for (int num : nums) {

        result ^= num;
    }

    return result;
}
```

Time O(n), space O(1).
