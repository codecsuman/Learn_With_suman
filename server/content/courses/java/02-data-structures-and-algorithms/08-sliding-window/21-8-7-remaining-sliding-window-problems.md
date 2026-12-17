---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-8-7-remaining-sliding-window-problems",
  "slug": "8-7-remaining-sliding-window-problems",
  "title": "8.7 Remaining Sliding Window Problems",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sliding Window",
  "difficulty": "intermediate"
}
---
## 8.7 Remaining Sliding Window Problems

| Problem | Main approach | Time | Extra space |
|---|---|---|---|
| LC 424 — Character Replacement | Frequency array and maximum frequency | O(n) | O(1) |
| LC 1004 — Max Consecutive Ones III | Count zeroes and shrink | O(n) | O(1) |
| LC 904 — Fruit Into Baskets | HashMap with at most two types | O(n) expected | O(1) |
| LC 567 — Permutation in String | Fixed window with character frequencies | O(n + m) | O(1) |
| LC 438 — Find All Anagrams | Frequency comparison | O(n + m) | O(1) |
| LC 239 — Sliding Window Maximum | Monotonic deque | O(n) | O(k) |
| LC 76 — Minimum Window Substring | Required and current frequencies | O(n + m) | O(alphabet size) |

Space complexities exclude returned results and assume the problems' standard character sets.

### Important solution logic

#### LC 424 — Longest Repeating Character Replacement

Calculate how many characters need replacement.

```java
int replacements = windowLength - maxFrequency;
```

Shrink the window when:

```java
replacements > k
```

#### LC 1004 — Max Consecutive Ones III

Maintain a count of zeroes.

```java
if (nums[right] == 0) {
    zeroCount++;
}
```

Shrink while `zeroCount > k`.

#### LC 904 — Fruit Into Baskets

Maintain a frequency map.

The window is valid when it contains at most two distinct fruit types.

#### LC 567 and LC 438

Learn character frequency matching.

- LC 567 returns whether a permutation exists.
- LC 438 returns all starting indices of valid anagrams.

#### LC 239 — Sliding Window Maximum

Maintain indices in a decreasing deque.

```java
import java.util.*;

class Solution {

    public int[] maxSlidingWindow(int[] nums, int k) {

        int n = nums.length;

        int[] result = new int[n - k + 1];

        Deque<Integer> deque = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {

            // Remove expired indices
            while (!deque.isEmpty()
                    && deque.peekFirst() <= i - k) {

                deque.pollFirst();
            }

            // Remove smaller elements
            while (!deque.isEmpty()
                    && nums[deque.peekLast()] <= nums[i]) {

                deque.pollLast();
            }

            deque.offerLast(i);

            // Record maximum
            if (i >= k - 1) {

                result[i - k + 1] =
                    nums[deque.peekFirst()];
            }
        }

        return result;
    }
}
```

#### LC 76 — Minimum Window Substring

1. Store required character frequencies.
2. Expand the window.
3. Check whether all required frequencies are satisfied.
4. Shrink while the window remains valid.
5. Store the smallest valid substring.

### Interview questions

- Why does a nested `while` loop still produce O(n) complexity?
- When does sliding window fail with negative numbers?
- Why does LC 239 use a deque?
- What is the difference between sliding window and two pointers?
