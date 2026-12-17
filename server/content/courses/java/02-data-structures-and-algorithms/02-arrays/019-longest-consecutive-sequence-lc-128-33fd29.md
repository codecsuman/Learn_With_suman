---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-longest-consecutive-sequence-lc-128-33fd298deb",
  "slug": "longest-consecutive-sequence-lc-128",
  "title": "Longest Consecutive Sequence — LC 128",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 128,
  "difficulty": "medium",
  "sourceStartLine": 5668,
  "sourceEndLine": 5703,
  "sourceHeading": "Longest Consecutive Sequence — LC 128"
}
---
### 2.19 Longest Consecutive Sequence — LC 128

Technique: HashSet.

```java
public int longestConsecutive(int[] nums) {

    Set<Integer> set = new HashSet<>();

    for (int num : nums) {
        set.add(num);
    }

    int max = 0;

    for (int num : set) {

        if (num == Integer.MIN_VALUE ||
                !set.contains(num - 1)) {

            int current = num;
            int length = 1;

            while (current != Integer.MAX_VALUE &&
                   set.contains(current + 1)) {

                current++;
                length++;
            }

            max = Math.max(max, length);
        }
    }

    return max;
}
```

For [100,4,200,1,3,2], start the sequence at 1 and count through 4.

Time: O(n) average. Space: O(n).
