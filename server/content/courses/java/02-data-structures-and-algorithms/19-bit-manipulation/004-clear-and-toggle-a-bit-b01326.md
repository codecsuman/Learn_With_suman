---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-clear-and-toggle-a-bit-b01326434a",
  "slug": "clear-and-toggle-a-bit",
  "title": "Clear and toggle a bit",
  "order": 4,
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
