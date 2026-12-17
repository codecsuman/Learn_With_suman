---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-11-7-monotonic-stack",
  "slug": "11-7-monotonic-stack",
  "title": "11.7 Monotonic Stack",
  "order": 30,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Stack and Queue",
  "difficulty": "intermediate"
}
---
## 11.7 Monotonic Stack

A monotonic stack maintains elements in increasing or decreasing order.

### Common applications

- Next greater element
- Previous greater element
- Next smaller element
- Previous smaller element
- Histogram problems
- Stock span
- Daily temperatures

### Daily Temperatures — LC 739

```java
class Solution {

    public int[] dailyTemperatures(int[] temperatures) {

        int n = temperatures.length;

        int[] result = new int[n];

        Deque<Integer> stack = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {

            while (!stack.isEmpty()
                    && temperatures[i]
                    > temperatures[stack.peek()]) {

                int previous = stack.pop();

                result[previous] = i - previous;
            }

            stack.push(i);
        }

        return result;
    }
}
```

Each index enters and leaves the stack at most once.

Time O(n), space O(n).
