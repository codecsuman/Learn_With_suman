---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-daily-temperatures-lc-739-1d5dbfa171",
  "slug": "daily-temperatures-lc-739",
  "title": "Daily Temperatures — LC 739",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 739,
  "sourceStartLine": 11931,
  "sourceEndLine": 11957,
  "sourceHeading": "Daily Temperatures — LC 739"
}
---
### 11.13 Daily Temperatures — LC 739

Store indices of unresolved temperatures. When a warmer temperature arrives, calculate the index difference.

```java
public int[] dailyTemperatures(int[] t) {

    int[] ans = new int[t.length];

    Deque<Integer> stack = new ArrayDeque<>();

    for (int i = 0; i < t.length; i++) {

        while (!stack.isEmpty() && t[stack.peek()] < t[i]) {

            int previous = stack.pop();

            ans[previous] = i - previous;
        }

        stack.push(i);
    }

    return ans;
}
```

Input: [73,74,75,71,69,72,76,73].

Output: [1,1,4,2,1,1,0,0].

Time: O(n). Space: O(n).
