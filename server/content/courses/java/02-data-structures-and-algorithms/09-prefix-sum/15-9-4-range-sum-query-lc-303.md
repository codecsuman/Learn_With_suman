---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-4-range-sum-query-lc-303",
  "slug": "9-4-range-sum-query-lc-303",
  "title": "9.4 Range Sum Query — LC 303",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Prefix Sum",
  "difficulty": "beginner"
}
---
## 9.4 Range Sum Query — LC 303

```java
class NumArray {

    private final int[] prefix;

    public NumArray(int[] nums) {

        prefix = new int[nums.length + 1];

        for (int i = 0; i < nums.length; i++) {

            prefix[i + 1] = prefix[i] + nums[i];
        }
    }

    public int sumRange(int left, int right) {

        return prefix[right + 1] - prefix[left];
    }
}
```

Learn how preprocessing improves repeated queries.
