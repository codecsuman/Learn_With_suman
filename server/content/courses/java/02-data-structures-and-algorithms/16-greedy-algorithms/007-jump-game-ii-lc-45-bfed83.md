---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-jump-game-ii-lc-45-bfed831a48",
  "slug": "jump-game-ii-lc-45",
  "title": "Jump Game II — LC 45",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 45,
  "sourceStartLine": 13913,
  "sourceEndLine": 13935,
  "sourceHeading": "Jump Game II — LC 45"
}
---
### 16.7 Jump Game II — LC 45

Treat reachable positions as layers. When the current layer ends, take another jump and extend the layer.

```java
public int jump(int[] nums) {

    int jumps = 0;
    int end = 0;
    int farthest = 0;

    for (int i = 0; i < nums.length - 1; i++) {

        farthest = Math.max(farthest, i + nums[i]);

        if (i == end) {

            jumps++;

            end = farthest;
        }
    }

    return jumps;
}
```

LC 45 guarantees reachability and bounded values. Time: O(n). Space: O(1).
