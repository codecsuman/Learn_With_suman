---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-19-longest-consecutive-sequence-lc-128",
  "slug": "19-longest-consecutive-sequence-lc-128",
  "title": "19. Longest Consecutive Sequence — LC 128",
  "order": 47,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Medium",
  "difficulty": "medium"
}
---
## 19. Longest Consecutive Sequence — LC 128

[Practice on LeetCode](https://leetcode.com/problems/longest-consecutive-sequence/)

```text
Input: [100,4,200,1,3,2]
Output: 4

Sequence: [1,2,3,4]
```

### Approach — HashSet

Start counting only when the previous number does not exist.

```java
public int longestConsecutive(int[] nums) {

    Set<Integer> set = new HashSet<>();

    for (int num : nums) {
        set.add(num);
    }

    int longest = 0;

    for (int num : set) {

        // Only start at the beginning of a sequence
        if (num == Integer.MIN_VALUE ||
            !set.contains(num - 1)) {

            int current = num;
            int length = 1;

            while (current != Integer.MAX_VALUE &&
                   set.contains(current + 1)) {

                current++;
                length++;
            }

            longest = Math.max(longest, length);
        }
    }

    return longest;
}
```

Although there is a nested loop, each sequence is expanded only from its starting element.

**Time:** O(n) expected

**Space:** O(n)
