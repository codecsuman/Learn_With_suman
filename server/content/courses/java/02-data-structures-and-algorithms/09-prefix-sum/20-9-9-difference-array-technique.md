---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-9-difference-array-technique",
  "slug": "9-9-difference-array-technique",
  "title": "9.9 Difference Array Technique",
  "order": 20,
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
## 9.9 Difference Array Technique

Used when multiple range updates must be performed efficiently before retrieving the final array.

### Example

Add `5` to every element from index `1` to `3`.

```java
int n = 5;

int[] diff = new int[n + 1];

int left = 1;
int right = 3;
int value = 5;

diff[left] += value;

diff[right + 1] -= value;

int running = 0;

for (int i = 0; i < n; i++) {

    running += diff[i];

    System.out.print(running + " ");
}
```

Output:

```text
0 5 5 5 0
```

For an existing array, add each reconstructed increment to the original element.

- Each update — O(1)
- Final reconstruction — O(n)
- Total for `q` updates — O(n + q)
