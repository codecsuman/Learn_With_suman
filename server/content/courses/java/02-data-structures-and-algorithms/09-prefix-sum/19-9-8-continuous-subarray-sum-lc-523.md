---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-8-continuous-subarray-sum-lc-523",
  "slug": "9-8-continuous-subarray-sum-lc-523",
  "title": "9.8 Continuous Subarray Sum — LC 523",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Prefix Sum",
  "difficulty": "intermediate"
}
---
## 9.8 Continuous Subarray Sum — LC 523

Find whether a subarray of at least two elements has a sum divisible by `k`.

### Logic

If two prefix sums have the same remainder after division by `k`, their difference is divisible by `k`.

```java
remainder = sum % k;
```

Store the earliest index of each remainder.

Check:

```java
i - previousIndex >= 2
```

The standard LC 523 constraints use positive `k`.
