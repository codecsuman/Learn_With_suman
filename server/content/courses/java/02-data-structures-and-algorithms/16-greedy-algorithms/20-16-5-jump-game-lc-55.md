---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-16-5-jump-game-lc-55",
  "slug": "16-5-jump-game-lc-55",
  "title": "16.5 Jump Game — LC 55",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Greedy Algorithms",
  "difficulty": "intermediate"
}
---
## 16.5 Jump Game — LC 55

```java
public boolean canJump(int[] nums) {

    int farthest = 0;

    for (int i = 0; i < nums.length; i++) {

        if (i > farthest) {

            return false;
        }

        farthest = Math.max(farthest, i + nums[i]);

        if (farthest >= nums.length - 1) {

            return true;
        }
    }

    return true;
}
```

Time O(n), space O(1).
