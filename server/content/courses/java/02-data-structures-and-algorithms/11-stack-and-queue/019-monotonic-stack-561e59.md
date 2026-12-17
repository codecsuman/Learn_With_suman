---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-monotonic-stack-561e59e68d",
  "slug": "monotonic-stack",
  "title": "Monotonic stack",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 11831,
  "sourceEndLine": 11876,
  "sourceHeading": "Monotonic Stack"
}
---
### 11.10 Monotonic Stack

A monotonic stack maintains elements in increasing or decreasing order.


### It helps solve:

- Next greater element.
- Previous greater element.
- Next smaller element.
- Stock span.
- Histogram rectangle.
- Daily temperatures.
Next greater element template

```java
static int[] nextGreater(int[] nums) {

    int n = nums.length;
    int[] ans = new int[n];

    Arrays.fill(ans, -1);

    Deque<Integer> stack = new ArrayDeque<>();

    for (int i = 0; i < n; i++) {

        while (!stack.isEmpty() &&
               nums[stack.peek()] < nums[i]) {

            ans[stack.pop()] = nums[i];
        }

        stack.push(i);
    }

    return ans;
}
```

Next greater element
2
1
4
3
Stack — bottom to topEmpty
Answers-1
-1
-1
-1
Maintain unresolved elements in the stack.
ResetProcess next
Time: O(n), since every index is pushed and popped at most once.
