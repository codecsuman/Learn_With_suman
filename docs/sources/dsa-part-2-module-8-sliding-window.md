# MODULE 8 — Sliding Window

## 8.1 Introduction to Sliding Window

Sliding Window is an algorithmic technique used to process a continuous portion of an array or string efficiently.

Instead of calculating the same information repeatedly, we maintain a window and update it whenever an element enters or leaves.

### Example

```java
int[] nums = {2, 1, 5, 1, 3, 2};
int k = 3;
```

Find the maximum sum of three consecutive elements.

| Window | Sum |
|---|---:|
| [2, 1, 5] | 8 |
| [1, 5, 1] | 7 |
| [5, 1, 3] | 9 |
| [1, 3, 2] | 6 |

**Output:** `9`

### Why use Sliding Window?

| Approach | Time complexity |
|---|---|
| Brute force | O(n × k) |
| Sliding window with constant-time updates | O(n) |

### When to identify Sliding Window

Look for these keywords:

- Maximum consecutive elements
- Minimum-length subarray
- Longest substring
- Contiguous elements
- Fixed-length subarray
- At most K distinct elements
- Smallest substring satisfying a condition

There are two major types.

1. Fixed-size sliding window
2. Variable-size sliding window

---

## 8.2 Fixed-Size Sliding Window

The window size remains constant throughout the execution.

### Algorithm

1. Calculate the first window.
2. Add the incoming element.
3. Remove the outgoing element.
4. Update the answer.
5. Repeat until the array ends.

### Java implementation

```java
class Solution {

    public int maximumSum(int[] nums, int k) {

        int windowSum = 0;

        // Calculate the first window
        for (int i = 0; i < k; i++) {
            windowSum += nums[i];
        }

        int maxSum = windowSum;

        // Move the window forward
        for (int i = k; i < nums.length; i++) {

            // Add incoming element
            windowSum += nums[i];

            // Remove outgoing element
            windowSum -= nums[i - k];

            // Store maximum sum
            maxSum = Math.max(maxSum, windowSum);
        }

        return maxSum;
    }
}
```

Assume `1 <= k <= nums.length`.

### Dry run

Input: `[2,1,5,1,3,2]`, `k = 3`

| Step | Incoming | Outgoing | Sum | Maximum |
|---|---:|---:|---:|---:|
| Initial | — | — | 8 | 8 |
| 1 | 1 | 2 | 7 | 8 |
| 2 | 3 | 1 | 9 | 9 |
| 3 | 2 | 5 | 6 | 9 |

### Complexity

- Time — O(n)
- Space — O(1)

---

## 8.3 Variable-Size Sliding Window

The size of the window increases or decreases depending on a condition.

We generally maintain two pointers.

- `left` represents the beginning.
- `right` represents the ending.

### General template

```java
int left = 0;
int answer = 0;

for (int right = 0; right < nums.length; right++) {

    // Add nums[right] to the window

    while (/* window is invalid */) {

        // Remove nums[left] from the window
        left++;
    }

    answer = Math.max(answer, right - left + 1);
}
```

For minimum-length problems, we usually shrink while the window remains valid and calculate the answer before removing elements.

---

## 8.4 Maximum Average Subarray I — LC 643

**Difficulty:** Easy

### Problem

Find the maximum average of any contiguous subarray containing exactly `k` elements.

```text
Input: nums = [1,12,-5,-6,50,3], k = 4
Output: 12.75
```

The best subarray is `[12,-5,-6,50]`.

### Java solution

```java
class Solution {

    public double findMaxAverage(int[] nums, int k) {

        long sum = 0;

        // First window
        for (int i = 0; i < k; i++) {
            sum += nums[i];
        }

        long maxSum = sum;

        for (int i = k; i < nums.length; i++) {

            sum += nums[i];

            sum -= nums[i - k];

            maxSum = Math.max(maxSum, sum);
        }

        // Convert to double to preserve decimal values
        return (double) maxSum / k;
    }
}
```

**Time:** O(n)  
**Space:** O(1)

---

## 8.5 Minimum Size Subarray Sum — LC 209

**Difficulty:** Medium

### Problem

Find the minimum length of a contiguous subarray whose sum is greater than or equal to the target.

```text
Input: target = 7
nums = [2,3,1,2,4,3]

Output: 2
```

The smallest valid subarray is `[4,3]`.

### Java solution

```java
class Solution {

    public int minSubArrayLen(int target, int[] nums) {

        int left = 0;
        long sum = 0;

        int minLength = Integer.MAX_VALUE;

        for (int right = 0; right < nums.length; right++) {

            // Expand window
            sum += nums[right];

            // Shrink valid window
            while (sum >= target) {

                minLength = Math.min(
                    minLength,
                    right - left + 1
                );

                sum -= nums[left];

                left++;
            }
        }

        // No valid subarray found
        return minLength == Integer.MAX_VALUE
               ? 0 : minLength;
    }
}
```

### Dry run

| Right | Window before shrinking | Sum | Best length so far |
|---:|---|---:|---:|
| 0 | [2] | 2 | — |
| 1 | [2,3] | 5 | — |
| 2 | [2,3,1] | 6 | — |
| 3 | [2,3,1,2] | 8 | 4 |
| 4 | [3,1,2,4] | 10 | 3 |
| 5 | [2,4,3] | 9 | 2 |

**Important:** This sliding window approach depends on the positive-number constraint. Negative numbers can invalidate the shrinking logic.

**Time:** O(n)  
**Space:** O(1)

---

## 8.6 Longest Substring Without Repeating Characters — LC 3

### Problem

```text
Input: "abcabcbb"
Output: 3
```

The longest valid substring is `"abc"`.

### Approach

Use a `HashSet` to maintain unique characters inside the window.

Whenever a duplicate appears, remove characters from the left until the duplicate disappears.

### Java solution

```java
import java.util.*;

class Solution {

    public int lengthOfLongestSubstring(String s) {

        Set<Character> set = new HashSet<>();

        int left = 0;
        int maxLength = 0;

        for (int right = 0; right < s.length(); right++) {

            char ch = s.charAt(right);

            // Remove duplicates
            while (set.contains(ch)) {

                set.remove(s.charAt(left));

                left++;
            }

            // Add current character
            set.add(ch);

            // Update maximum length
            maxLength = Math.max(
                maxLength,
                right - left + 1
            );
        }

        return maxLength;
    }
}
```

**Time:** O(n) expected  
**Space:** O(min(n, alphabet size))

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
