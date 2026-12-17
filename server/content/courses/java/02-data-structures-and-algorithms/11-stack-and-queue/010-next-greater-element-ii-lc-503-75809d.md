---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-next-greater-element-ii-lc-503-75809d70a7",
  "slug": "next-greater-element-ii-lc-503",
  "title": "Next Greater Element II — LC 503",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 503,
  "sourceStartLine": 11905,
  "sourceEndLine": 11930,
  "sourceHeading": "Next Greater Element II — LC 503"
}
---
### 11.12 Next Greater Element II — LC 503

Circular array: simulate two passes using modulo.

```java
public int[] nextGreaterElements(int[] nums) {

    int n = nums.length;

    int[] ans = new int[n];

    Arrays.fill(ans, -1);

    Deque<Integer> stack = new ArrayDeque<>();

    for (int i = 0; i < 2 * n; i++) {

        while (!stack.isEmpty() &&
               nums[stack.peek()] < nums[i % n]) {

            ans[stack.pop()] = nums[i % n];
        }

        if (i < n) stack.push(i);
    }

    return ans;
}
```

Time: O(n). Space: O(n).
