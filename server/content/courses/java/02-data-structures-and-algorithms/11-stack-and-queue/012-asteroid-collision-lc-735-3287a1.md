---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-asteroid-collision-lc-735-3287a1c5b2",
  "slug": "asteroid-collision-lc-735",
  "title": "Asteroid Collision — LC 735",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 735,
  "sourceStartLine": 11958,
  "sourceEndLine": 11994,
  "sourceHeading": "Asteroid Collision — LC 735"
}
---
### 11.14 Asteroid Collision — LC 735

A collision is possible only when the stack top moves right and the incoming asteroid moves left.

```java
public int[] asteroidCollision(int[] asteroids) {

    Deque<Integer> stack = new ArrayDeque<>();

    for (int a : asteroids) {

        boolean alive = true;

        while (alive && a < 0 &&
               !stack.isEmpty() && stack.peek() > 0) {

            long top = stack.peek();
            long size = -(long) a;

            if (top < size) stack.pop();

            else if (top == size) {
                stack.pop();
                alive = false;
            }

            else alive = false;
        }

        if (alive) stack.push(a);
    }

    int[] ans = new int[stack.size()];

    for (int i = ans.length - 1; i >= 0; i--)
        ans[i] = stack.pop();

    return ans;
}
```

Time: O(n). Space: O(n).
