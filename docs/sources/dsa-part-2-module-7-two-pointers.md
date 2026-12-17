# Module 7 — Two Pointers

## 7.1 Introduction to Two Pointers

Two Pointers is an algorithmic technique that uses two indices to traverse an array, string or linked list efficiently.

It frequently reduces quadratic solutions to linear time.

### Types of Two Pointers

| Type | Description | Example |
|---|---|---|
| Opposite direction | Start at opposite ends | Valid Palindrome |
| Same direction | Both move forward | Move Zeroes |
| Fast and slow | Move at different speeds | Linked List Cycle |
| Multiple fixed elements | Fix elements and search remaining range | 3Sum, 4Sum |

### Opposite-direction template

```java
int left = 0;
int right = nums.length - 1;

while (left < right) {

    if (condition) {
        left++;
    } else {
        right--;
    }
}
```

### Same-direction template

```java
int slow = 0;

for (int fast = 0; fast < nums.length; fast++) {

    if (condition) {

        nums[slow] = nums[fast];

        slow++;
    }
}
```

### When to use Two Pointers

- Searching pairs in sorted arrays
- Checking palindromes
- Removing unwanted elements
- Rearranging arrays in place
- Finding triplets and quadruplets
- Processing elements from both ends

---

## 7.2 Valid Palindrome — LC 125

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/valid-palindrome/)

### Problem statement

Determine whether a string is a palindrome after ignoring non-alphanumeric characters and differences in letter case.

```text
Input: "A man, a plan, a canal: Panama"
Output: true
```

### Approach

1. Place one pointer at the beginning.
2. Place another pointer at the end.
3. Skip non-alphanumeric characters.
4. Compare lowercase characters.
5. Move both pointers inward.

### Java solution

```java
class Solution {

    public boolean isPalindrome(String s) {

        int left = 0;
        int right = s.length() - 1;

        while (left < right) {

            // Skip invalid characters from left
            while (left < right &&
                   !Character.isLetterOrDigit(
                       s.charAt(left))) {

                left++;
            }

            // Skip invalid characters from right
            while (left < right &&
                   !Character.isLetterOrDigit(
                       s.charAt(right))) {

                right--;
            }

            // Compare characters ignoring case
            if (Character.toLowerCase(s.charAt(left))
                != Character.toLowerCase(s.charAt(right))) {

                return false;
            }

            left++;
            right--;
        }

        return true;
    }
}
```

### Important methods

| Method | Purpose |
|---|---|
| `charAt()` | Retrieve character |
| `Character.isLetterOrDigit()` | Validate character |
| `Character.toLowerCase()` | Convert to lowercase |

### Complexity

- Time — O(n)
- Space — O(1)

---

## 7.3 Move Zeroes — LC 283

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/move-zeroes/)

### Problem statement

Move all zeroes to the end of an array while maintaining the relative order of non-zero elements.

```text
Input: [0,1,0,3,12]
Output: [1,3,12,0,0]
```

### Approach

- `slow` represents the next position for a non-zero element.
- `fast` traverses the array.

### Java solution

```java
class Solution {

    public void moveZeroes(int[] nums) {

        int slow = 0;

        for (int fast = 0; fast < nums.length; fast++) {

            if (nums[fast] != 0) {

                // Swap current number into position
                int temp = nums[slow];

                nums[slow] = nums[fast];

                nums[fast] = temp;

                slow++;
            }
        }
    }
}
```

### Dry run

| Fast | Slow after step | Array |
|---:|---:|---|
| 0 | 0 | [0,1,0,3,12] |
| 1 | 1 | [1,0,0,3,12] |
| 2 | 1 | [1,0,0,3,12] |
| 3 | 2 | [1,3,0,0,12] |
| 4 | 3 | [1,3,12,0,0] |

### Complexity

- Time — O(n)
- Space — O(1)

---

## 7.4 Two Sum II — LC 167

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)

### Problem statement

Find two numbers in a sorted array whose sum equals the target. Return their one-based indices.

```text
Input: numbers = [2,7,11,15]
target = 9

Output: [1,2]
```

### Approach

- If the sum is smaller than the target, increase the left pointer.
- If the sum is greater than the target, decrease the right pointer.
- If equal, return both indices.

### Java solution

```java
class Solution {

    public int[] twoSum(int[] numbers, int target) {

        int left = 0;
        int right = numbers.length - 1;

        while (left < right) {

            long sum = (long) numbers[left]
                       + numbers[right];

            if (sum == target) {

                // Convert to one-based indices
                return new int[]{
                    left + 1, right + 1
                };

            } else if (sum < target) {

                left++;

            } else {

                right--;
            }
        }

        return new int[]{-1, -1};
    }
}
```

### Dry run

| Left value | Right value | Sum | Action |
|---:|---:|---:|---|
| 2 | 15 | 17 | right-- |
| 2 | 11 | 13 | right-- |
| 2 | 7 | 9 | Found |

### Two Sum vs Two Sum II

| Feature | Two Sum | Two Sum II |
|---|---|---|
| LeetCode | 1 | 167 |
| Input | Unsorted allowed | Sorted |
| Technique | HashMap | Two Pointers |
| Time | O(n) | O(n) |
| Space | O(n) | O(1) |
| Indexing | Zero-based | One-based |

---

## 7.5 Remove Element — LC 27

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/remove-element/)

### Problem statement

Remove every occurrence of a given value in place and return the number of remaining elements.

```text
Input: nums = [3,2,2,3], val = 3
Output: 2

Valid prefix = [2,2]
```

### Java solution

```java
class Solution {

    public int removeElement(int[] nums, int val) {

        int slow = 0;

        for (int fast = 0; fast < nums.length; fast++) {

            // Keep only required elements
            if (nums[fast] != val) {

                nums[slow] = nums[fast];

                slow++;
            }
        }

        return slow;
    }
}
```

### Dry run

| Fast | Value | Slow after step | Valid prefix |
|---:|---:|---:|---|
| 0 | 3 | 0 | [] |
| 1 | 2 | 1 | [2] |
| 2 | 2 | 2 | [2,2] |
| 3 | 3 | 2 | [2,2] |

The remaining positions beyond the returned length can contain any values.

### Complexity

- Time — O(n)
- Space — O(1)

---

## 7.6 Squares of a Sorted Array — LC 977

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/squares-of-a-sorted-array/)

### Problem statement

Return the squares of all elements in non-decreasing order.

```text
Input: [-4,-1,0,3,10]
Output: [0,1,9,16,100]
```

### Key observation

The largest square must come from one of the two ends of a sorted array.

### Java solution

```java
class Solution {

    public int[] sortedSquares(int[] nums) {

        int n = nums.length;

        int[] result = new int[n];

        int left = 0;
        int right = n - 1;

        int index = n - 1;

        while (left <= right) {

            int leftSquare = nums[left] * nums[left];

            int rightSquare = nums[right] * nums[right];

            if (leftSquare > rightSquare) {

                result[index] = leftSquare;

                left++;

            } else {

                result[index] = rightSquare;

                right--;
            }

            index--;
        }

        return result;
    }
}
```

### Dry run

| Left square | Right square | Selected | Result |
|---:|---:|---:|---|
| 16 | 100 | 100 | [_,_,_,_,100] |
| 16 | 9 | 16 | [_,_,_,16,100] |
| 1 | 9 | 9 | [_,_,9,16,100] |
| 1 | 0 | 1 | [_,1,9,16,100] |
| 0 | 0 | 0 | [0,1,9,16,100] |

### Complexity

- Time — O(n)
- Auxiliary space — O(1)
- Output space — O(n)

---

## 7.7 Container With Most Water — LC 11

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/container-with-most-water/)

### Problem statement

Given vertical lines of different heights, find two lines that can contain the maximum amount of water.

```text
Input: [1,8,6,2,5,4,8,3,7]
Output: 49
```

### Formula

\[
Area=\min(height[left],height[right])\times(right-left)
\]

### Approach

1. Start with the maximum possible width.
2. Calculate the current area.
3. Store the maximum area.
4. Move the pointer with the smaller height.

### Java solution

```java
class Solution {

    public int maxArea(int[] height) {

        int left = 0;
        int right = height.length - 1;

        int maxArea = 0;

        while (left < right) {

            int width = right - left;

            int minHeight = Math.min(
                height[left], height[right]
            );

            int area = width * minHeight;

            maxArea = Math.max(maxArea, area);

            // Move the shorter boundary
            if (height[left] < height[right]) {

                left++;

            } else {

                right--;
            }
        }

        return maxArea;
    }
}
```

### Dry run

| Left | Right | Width | Minimum height | Area | Maximum |
|---:|---:|---:|---:|---:|---:|
| 0 | 8 | 8 | 1 | 8 | 8 |
| 1 | 8 | 7 | 7 | 49 | 49 |
| 1 | 7 | 6 | 3 | 18 | 49 |
| 1 | 6 | 5 | 8 | 40 | 49 |
| 1 | 5 | 4 | 4 | 16 | 49 |

### Why move the smaller pointer?

The shorter line limits the water height. Keeping it and reducing the width cannot produce a larger area.

### Complexity

- Time — O(n)
- Space — O(1)

---

## 7.8 3Sum — LC 15

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/3sum/)

### Problem statement

Find all unique triplets whose sum equals zero.

```text
Input: [-1,0,1,2,-1,-4]

Output:
[
  [-1,-1,2],
  [-1,0,1]
]
```

### Approach comparison

| Approach | Time |
|---|---|
| Three nested loops | O(n³) |
| Hashing | O(n²) expected |
| Sorting + Two Pointers | O(n²) |

### Optimal approach

1. Sort the array.
2. Fix one element using a loop.
3. Use two pointers for the remaining elements.
4. Skip duplicate values.
5. Store valid triplets.

### Java solution

```java
import java.util.*;

class Solution {

    public List<List<Integer>> threeSum(int[] nums) {

        List<List<Integer>> result = new ArrayList<>();

        Arrays.sort(nums);

        int n = nums.length;

        for (int i = 0; i < n - 2; i++) {

            // Skip duplicate fixed elements
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }

            // Remaining numbers are positive
            if (nums[i] > 0) {
                break;
            }

            int left = i + 1;
            int right = n - 1;

            while (left < right) {

                long sum = (long) nums[i]
                           + nums[left]
                           + nums[right];

                if (sum == 0) {

                    result.add(Arrays.asList(
                        nums[i],
                        nums[left],
                        nums[right]
                    ));

                    left++;
                    right--;

                    // Skip duplicate left values
                    while (left < right &&
                           nums[left] == nums[left - 1]) {

                        left++;
                    }

                    // Skip duplicate right values
                    while (left < right &&
                           nums[right] == nums[right + 1]) {

                        right--;
                    }

                } else if (sum < 0) {

                    left++;

                } else {

                    right--;
                }
            }
        }

        return result;
    }
}
```

### Dry run

Sorted array,

```text
[-4,-1,-1,0,1,2]
```

| Fixed | Left | Right | Sum | Action |
|---:|---:|---:|---:|---|
| -4 | -1 | 2 | -3 | left++ |
| -4 | -1 | 2 | -3 | left++ |
| -4 | 0 | 2 | -2 | left++ |
| -4 | 1 | 2 | -1 | left++ |
| -1 | -1 | 2 | 0 | Store triplet |
| -1 | 0 | 1 | 0 | Store triplet |

### Complexity

- Time — O(n²)
- Auxiliary space — O(log n) for typical sorting
- Output space — Up to O(n²)

---

## 7.9 4Sum — LC 18

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/4sum/)

### Problem statement

Find all unique quadruplets whose sum equals the target.

```text
Input: nums = [1,0,-1,0,-2,2]
target = 0

Output:
[
  [-2,-1,1,2],
  [-2,0,0,2],
  [-1,0,0,1]
]
```

### Approach

4Sum extends the 3Sum technique.

- Fix the first element.
- Fix the second element.
- Use two pointers to search the remaining range.
- Skip duplicates at every level.

### Java solution

```java
import java.util.*;

class Solution {

    public List<List<Integer>> fourSum(
            int[] nums, int target) {

        List<List<Integer>> result = new ArrayList<>();

        Arrays.sort(nums);

        int n = nums.length;

        // Fix first element
        for (int i = 0; i < n - 3; i++) {

            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }

            // Fix second element
            for (int j = i + 1; j < n - 2; j++) {

                if (j > i + 1 &&
                    nums[j] == nums[j - 1]) {

                    continue;
                }

                int left = j + 1;
                int right = n - 1;

                while (left < right) {

                    // Use long to prevent overflow
                    long sum = (long) nums[i]
                               + nums[j]
                               + nums[left]
                               + nums[right];

                    if (sum == target) {

                        result.add(Arrays.asList(
                            nums[i],
                            nums[j],
                            nums[left],
                            nums[right]
                        ));

                        left++;
                        right--;

                        while (left < right &&
                               nums[left] == nums[left - 1]) {

                            left++;
                        }

                        while (left < right &&
                               nums[right] == nums[right + 1]) {

                            right--;
                        }

                    } else if (sum < target) {

                        left++;

                    } else {

                        right--;
                    }
                }
            }
        }

        return result;
    }
}
```

### Why use `long`?

Adding four large integers can exceed Java's `int` range. Casting the first number to `long` ensures subsequent additions use long arithmetic.

### Complexity

- Time — O(n³)
- Auxiliary space — O(log n) for typical sorting
- Output space — Up to O(n³)

### Sum problems comparison

| Problem | Fixed elements | Technique | Time |
|---|---:|---|---|
| Two Sum II | 0 | Two pointers | O(n) |
| 3Sum | 1 | Sorting + Two pointers | O(n²) |
| 4Sum | 2 | Sorting + Two pointers | O(n³) |

---

## 7.10 Trapping Rain Water — LC 42

**Difficulty:** Hard

[Practice on LeetCode](https://leetcode.com/problems/trapping-rain-water/)

The correct LeetCode number is **42**. LC 4 is Median of Two Sorted Arrays.

### Problem statement

Given an array representing an elevation map, calculate how much rainwater can be trapped between the bars.

```text
Input: [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
```

### Mathematical logic

Water trapped at a particular index depends on the tallest boundary on its left and right.

\[
Water[i]=\min(leftMax[i],rightMax[i])-height[i]
\]

### Example

```text
height = [3,0,2,0,4]
```

| Index | Height | Left maximum | Right maximum | Water |
|---:|---:|---:|---:|---:|
| 0 | 3 | 3 | 4 | 0 |
| 1 | 0 | 3 | 4 | 3 |
| 2 | 2 | 3 | 4 | 1 |
| 3 | 0 | 3 | 4 | 3 |
| 4 | 4 | 4 | 4 | 0 |

Total trapped water = `7`.

### Approach comparison

| Approach | Time | Space |
|---|---|---|
| Brute force | O(n²) | O(1) |
| Prefix and suffix maximum | O(n) | O(n) |
| Monotonic stack | O(n) | O(n) |
| Two Pointers | O(n) | O(1) |

### Approach 1 — Prefix and suffix maximum

```java
class Solution {

    public int trap(int[] height) {

        int n = height.length;

        if (n == 0) {
            return 0;
        }

        int[] leftMax = new int[n];
        int[] rightMax = new int[n];

        leftMax[0] = height[0];

        // Maximum height from the left
        for (int i = 1; i < n; i++) {

            leftMax[i] = Math.max(
                leftMax[i - 1], height[i]
            );
        }

        rightMax[n - 1] = height[n - 1];

        // Maximum height from the right
        for (int i = n - 2; i >= 0; i--) {

            rightMax[i] = Math.max(
                rightMax[i + 1], height[i]
            );
        }

        int water = 0;

        for (int i = 0; i < n; i++) {

            water += Math.min(
                leftMax[i], rightMax[i]
            ) - height[i];
        }

        return water;
    }
}
```

### Approach 2 — Optimal Two Pointers

Maintain four variables.

| Variable | Purpose |
|---|---|
| `left` | Current left index |
| `right` | Current right index |
| `leftMax` | Highest boundary encountered from the left |
| `rightMax` | Highest boundary encountered from the right |

### Java solution

```java
class Solution {

    public int trap(int[] height) {

        int left = 0;
        int right = height.length - 1;

        int leftMax = 0;
        int rightMax = 0;

        int water = 0;

        while (left <= right) {

            if (leftMax <= rightMax) {

                // Update highest left boundary
                leftMax = Math.max(
                    leftMax, height[left]
                );

                // Calculate trapped water
                water += leftMax - height[left];

                left++;

            } else {

                // Update highest right boundary
                rightMax = Math.max(
                    rightMax, height[right]
                );

                // Calculate trapped water
                water += rightMax - height[right];

                right--;
            }
        }

        return water;
    }
}
```

### Dry run

```text
height = [3,0,2,0,4]
```

| Processed index | Height | leftMax | rightMax | Added water | Total |
|---:|---:|---:|---:|---:|---:|
| 0 | 3 | 3 | 0 | 0 | 0 |
| 4 | 4 | 3 | 4 | 0 | 0 |
| 1 | 0 | 3 | 4 | 3 | 3 |
| 2 | 2 | 3 | 4 | 1 | 4 |
| 3 | 0 | 3 | 4 | 3 | 7 |

### Why does this approach work?

When `leftMax <= rightMax`, a sufficiently high right boundary has already been encountered for any water supported by `leftMax`.

Therefore, we can safely calculate the water at the left position. The same reasoning applies symmetrically to the right position.

### Complexity

- Time — O(n)
- Space — O(1)
