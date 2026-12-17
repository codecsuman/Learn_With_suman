---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-check-and-set-a-bit-ad6f5729f1",
  "slug": "check-and-set-a-bit",
  "title": "Check and set a bit",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16037,
  "sourceEndLine": 16052,
  "sourceHeading": "Check, Set, Clear and Toggle a Bit"
}
---
### 19.3 Check, Set, Clear and Toggle a Bit

Use zero-based bit positions.

```java
int mask = 1 << i;

// Check kth bit
boolean isSet = (n & mask) != 0;

// Set bit
n = n | mask;

// Clear bit
n = n & ~mask;

// Toggle bit
n = n ^ mask;
```

For an int, validate i between 0 and 31 because Java masks shift distances.
