---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-find-the-duplicate-number-lc-287-375bd19108",
  "slug": "find-the-duplicate-number-lc-287",
  "title": "Find the Duplicate Number — LC 287",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 287,
  "difficulty": "medium",
  "sourceStartLine": 5776,
  "sourceEndLine": 5805,
  "sourceHeading": "Find the Duplicate Number — LC 287"
}
---
### 2.22 Find the Duplicate Number — LC 287

Technique: Floyd&#x27;s cycle detection.

Under the problem constraints, array values can be interpreted as next indices.

```java
public int findDuplicate(int[] nums) {

    int slow = nums[0];
    int fast = nums[0];

    do {

        slow = nums[slow];
        fast = nums[nums[fast]];

    } while (slow != fast);

    slow = nums[0];

    while (slow != fast) {

        slow = nums[slow];
        fast = nums[fast];
    }

    return slow;
}
```

Why it works: The duplicate value corresponds to the entry point of a reachable cycle.

Time: O(n). Space: O(1). The input is not modified.
Hard Array Problems
