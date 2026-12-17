---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-19-2-important-bit-operations",
  "slug": "19-2-important-bit-operations",
  "title": "19.2 Important Bit Operations",
  "order": 16,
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
## 19.2 Important Bit Operations

Using zero-based bit positions:

### Check a bit

```java
boolean isSet = (n & (1 << i)) != 0;
```

### Set a bit

```java
n = n | (1 << i);
```

### Clear a bit

```java
n = n & ~(1 << i);
```

### Toggle a bit

```java
n = n ^ (1 << i);
```

### Remove the lowest set bit

```java
n = n & (n - 1);
```

### Extract the lowest set bit

```java
int lowest = n & -n;
```
