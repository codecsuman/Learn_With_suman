---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-1-introduction",
  "slug": "9-1-introduction",
  "title": "9.1 Introduction",
  "order": 12,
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
## 9.1 Introduction

Prefix Sum stores the cumulative sum of an array so that range sums can be calculated efficiently.

```text
Array:  [2, 4, 1, 5, 3]
Prefix: [0, 2, 6, 7, 12, 15]
```

Using an extra initial zero simplifies boundary conditions.

### Formula

\[
prefix[i+1]=prefix[i]+nums[i]
\]

To calculate the inclusive sum from `left` to `right`:

\[
sum(left,right)=prefix[right+1]-prefix[left]
\]

### Java implementation

```java
int[] nums = {2, 4, 1, 5, 3};

long[] prefix = new long[nums.length + 1];

for (int i = 0; i < nums.length; i++) {

    prefix[i + 1] = prefix[i] + nums[i];
}

int left = 1;
int right = 3;

long sum = prefix[right + 1] - prefix[left];

System.out.println(sum);
```

Output:

```text
10
```

### Complexity

| Operation | Complexity |
|---|---|
| Construction | O(n) |
| Range query | O(1) |
| Extra space | O(n) |
