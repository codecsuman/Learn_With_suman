# Module 5 — Binary Search

## 5.1 Introduction to Binary Search

Binary Search is a searching algorithm that repeatedly divides the search space into two halves until the required element or answer is found.

It is particularly useful when working with sorted arrays or problems that have a monotonic condition.

### Linear Search vs Binary Search

| Feature | Linear Search | Binary Search |
|---|---|---|
| Approach | Checks elements individually | Divides search space in half |
| Sorted array required | No | Yes, for standard array search |
| Best case | O(1) | O(1) |
| Average case | O(n) | O(log n) |
| Worst case | O(n) | O(log n) |
| Iterative space complexity | O(1) | O(1) |

### Example

```java
int[] nums = {2, 4, 6, 8, 10, 12, 14};
int target = 12;
```

Initially,

```java
left = 0;
right = 6;
mid = 3;
```

| Iteration | Left | Right | Mid | nums[mid] | Action |
|---|---:|---:|---:|---:|---|
| 1 | 0 | 6 | 3 | 8 | Search right half |
| 2 | 4 | 6 | 5 | 12 | Target found |

**Output:** `5`

### Important midpoint formula

```java
int mid = left + (right - left) / 2;
```

This formula prevents integer overflow for non-negative array indices that could occur with `(left + right) / 2`.

---

## 5.2 Binary Search — LC 704

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/binary-search/)

### Problem statement

Given a sorted array of distinct integers and a target, return the index of the target. Return `-1` if it does not exist.

### Example

```text
Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4
```

### Brute-force approach

Traverse the entire array and compare every element with the target.

- Time complexity — O(n)
- Space complexity — O(1)

### Optimal approach

1. Initialize two pointers, `left` and `right`.
2. Calculate the middle index.
3. Compare the middle element with the target.
4. Eliminate the half that cannot contain the target.
5. Repeat until the target is found or the search space becomes empty.

### Java solution

```java
class Solution {
    public int search(int[] nums, int target) {

        // Initialize search boundaries
        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {

            // Calculate middle index
            int mid = left + (right - left) / 2;

            // Target found
            if (nums[mid] == target) {
                return mid;
            }

            // Target exists in the right half, if present
            else if (nums[mid] < target) {
                left = mid + 1;
            }

            // Target exists in the left half, if present
            else {
                right = mid - 1;
            }
        }

        // Target does not exist
        return -1;
    }
}
```

### Code explanation

| Code | Purpose |
|---|---|
| `left = 0` | Starting index |
| `right = nums.length - 1` | Ending index |
| `left <= right` | Continue while candidates remain |
| `nums[mid] == target` | Target found |
| `left = mid + 1` | Eliminate left half and midpoint |
| `right = mid - 1` | Eliminate right half and midpoint |
| `return -1` | Target absent |

### Complexity

- Time complexity — O(log n)
- Space complexity — O(1)

---

## 5.3 Search Insert Position — LC 35

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/search-insert-position/)

### Problem statement

Return the target's index if it exists. Otherwise, return the position where it should be inserted to maintain sorted order.

```text
Input: nums = [1,3,5,6], target = 2
Output: 1
```

### Approach

Find the first element that is greater than or equal to the target.

### Java solution

```java
class Solution {
    public int searchInsert(int[] nums, int target) {

        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        // First valid insertion position
        return left;
    }
}
```

### Dry run

```text
nums = [1,3,5,6]
target = 2
```

| Left | Right | Mid | Value | Action |
|---:|---:|---:|---:|---|
| 0 | 3 | 1 | 3 | right = 0 |
| 0 | 0 | 0 | 1 | left = 1 |

The loop terminates because `left > right`.

**Output:** `1`

### Complexity

- Time — O(log n)
- Space — O(1)

---

## 5.4 Lower Bound and Upper Bound

These are two fundamental Binary Search techniques used for solving problems involving boundaries and duplicate elements.

### Lower bound

The first index where the element is greater than or equal to the target.

```java
nums[index] >= target
```

### Upper bound

The first index where the element is strictly greater than the target.

```java
nums[index] > target
```

### Example

```text
Array  = [1,2,2,2,3,4,5]
Index  = [0,1,2,3,4,5,6]
Target = 2

Lower Bound = 1
Upper Bound = 4
```

### Java implementation

```java
class Solution {

    public int lowerBound(int[] nums, int target) {

        int left = 0;
        int right = nums.length;

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] >= target) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    public int upperBound(int[] nums, int target) {

        int left = 0;
        int right = nums.length;

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] > target) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }
}
```

### Important applications

| Requirement | Formula |
|---|---|
| First occurrence | Lower bound, after verifying equality |
| Last occurrence | Upper bound − 1, after verifying existence |
| Frequency | Upper bound − Lower bound |
| Insertion position | Lower bound |
| Elements smaller than target | Lower bound |
| Elements greater than target | n − Upper bound |

Both methods return `nums.length` when no qualifying element exists.

### Complexity

- Time — O(log n)
- Space — O(1)

---

## 5.5 First and Last Occurrence — LC 34

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/)

### Problem statement

Find the starting and ending positions of a target in a sorted array.

```text
Input: nums = [5,7,7,8,8,10], target = 8
Output: [3,4]
```

### Approach

Perform Binary Search twice.

- First search finds the leftmost occurrence.
- Second search finds the rightmost occurrence.

### Java solution

```java
class Solution {

    public int[] searchRange(int[] nums, int target) {

        int first = findPosition(nums, target, true);
        int last = findPosition(nums, target, false);

        return new int[]{first, last};
    }

    private int findPosition(int[] nums,
                             int target,
                             boolean findFirst) {

        int left = 0;
        int right = nums.length - 1;
        int answer = -1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] == target) {

                // Store current occurrence
                answer = mid;

                if (findFirst) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }

            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return answer;
    }
}
```

### Important concept

After finding the target, continue searching in the required direction because another occurrence might exist.

### Complexity

- Time — O(log n)
- Space — O(1)

---

## 5.6 Sqrt(x) — LC 69

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/sqrtx/)

### Problem statement

Calculate the integer square root of a non-negative integer, rounded down.

```text
Input: x = 8
Output: 2

Input: x = 16
Output: 4
```

### Approach

Find the largest integer satisfying the condition

\[
mid^2 \leq x
\]

### Java solution

```java
class Solution {
    public int mySqrt(int x) {

        if (x < 2) {
            return x;
        }

        int left = 1;
        int right = x;
        int answer = 0;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            // Use long to prevent integer overflow
            long square = (long) mid * mid;

            if (square <= x) {

                answer = mid;

                // Try finding a larger valid answer
                left = mid + 1;

            } else {
                right = mid - 1;
            }
        }

        return answer;
    }
}
```

### Dry run

For `x = 8`,

| Mid | Square | Action | Answer |
|---:|---:|---|---:|
| 4 | 16 | Move left | 0 |
| 2 | 4 | Move right | 2 |
| 3 | 9 | Move left | 2 |

**Output:** `2`

### Complexity

- Time — O(log x)
- Space — O(1)

---

## 5.7 Search in Rotated Sorted Array — LC 33

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array/)

### Problem statement

Search for a target in a rotated sorted array containing distinct elements.

```text
Original = [0,1,2,4,5,6,7]
Rotated  = [4,5,6,7,0,1,2]

Target = 0
Output = 4
```

### Key observation

At least one half of the current search range is sorted.

### Approach

1. Calculate the middle index.
2. Identify the sorted half.
3. Check whether the target belongs to that half.
4. Eliminate the unnecessary half.

### Java solution

```java
class Solution {
    public int search(int[] nums, int target) {

        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] == target) {
                return mid;
            }

            // Left half is sorted
            if (nums[left] <= nums[mid]) {

                if (nums[left] <= target &&
                    target < nums[mid]) {

                    right = mid - 1;

                } else {
                    left = mid + 1;
                }

            } else {

                // Right half is sorted
                if (nums[mid] < target &&
                    target <= nums[right]) {

                    left = mid + 1;

                } else {
                    right = mid - 1;
                }
            }
        }

        return -1;
    }
}
```

### Dry run

```text
nums = [4,5,6,7,0,1,2]
target = 0
```

| Left | Right | Mid | Value | Action |
|---:|---:|---:|---:|---|
| 0 | 6 | 3 | 7 | Search right |
| 4 | 6 | 5 | 1 | Search left |
| 4 | 4 | 4 | 0 | Found |

### Complexity

- Time — O(log n)
- Space — O(1)

---

## 5.8 Find Minimum in Rotated Sorted Array — LC 153

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

### Example

```text
Input: [3,4,5,1,2]
Output: 1
```

### Approach

Compare the middle element with the rightmost element.

- If `nums[mid] > nums[right]`, the minimum exists after `mid`.
- Otherwise, the minimum exists at `mid` or before it.

### Java solution

```java
class Solution {
    public int findMin(int[] nums) {

        int left = 0;
        int right = nums.length - 1;

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] > nums[right]) {

                left = mid + 1;

            } else {

                // Mid itself could be the minimum
                right = mid;
            }
        }

        return nums[left];
    }
}
```

### Why use `right = mid`?

The middle element could itself be the minimum. Using `mid - 1` could eliminate the correct answer.

### Complexity

- Time — O(log n)
- Space — O(1)

---

## 5.9 Single Element in a Sorted Array — LC 540

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/single-element-in-a-sorted-array/)

### Problem statement

Every element appears exactly twice except one element, which appears once.

```text
Input: [1,1,2,3,3,4,4,8,8]
Output: 2
```

### Key observation

Before the unique element, pairs start at even indices. After the unique element, pairs start at odd indices.

### Java solution

```java
class Solution {
    public int singleNonDuplicate(int[] nums) {

        int left = 0;
        int right = nums.length - 1;

        while (left < right) {

            int mid = left + (right - left) / 2;

            // Convert mid into an even index
            if (mid % 2 == 1) {
                mid--;
            }

            // Pair is correctly positioned
            if (nums[mid] == nums[mid + 1]) {

                left = mid + 2;

            } else {

                // Unique element is here or earlier
                right = mid;
            }
        }

        return nums[left];
    }
}
```

### Dry run

| Left | Right | Adjusted mid | Comparison | Action |
|---:|---:|---:|---|---|
| 0 | 8 | 4 | 3 != 4 | right = 4 |
| 0 | 4 | 2 | 2 != 3 | right = 2 |
| 0 | 2 | 0 | 1 == 1 | left = 2 |

**Output:** `2`

### Complexity

- Time — O(log n)
- Space — O(1)

---

## 5.10 Find Peak Element — LC 162

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/find-peak-element/)

### Problem statement

Find an index whose element is strictly greater than its adjacent elements. Outside array boundaries are considered negative infinity.

```text
Input: [1,2,3,1]
Output: 2
```

### Approach

Observe the direction of the slope.

- Ascending slope means a peak exists toward the right.
- Descending slope means a peak exists at the midpoint or toward the left.

The problem guarantees adjacent elements are different.

### Java solution

```java
class Solution {
    public int findPeakElement(int[] nums) {

        int left = 0;
        int right = nums.length - 1;

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] < nums[mid + 1]) {

                // Ascending slope
                left = mid + 1;

            } else {

                // Descending slope
                right = mid;
            }
        }

        return left;
    }
}
```

### Complexity

- Time — O(log n)
- Space — O(1)

---

# Binary Search on Answer

This is one of the most important Binary Search patterns for placement preparation.

Instead of searching for an array element, we search for the smallest or largest possible answer satisfying a condition.

### How to identify these problems

Look for phrases such as

- Minimum possible maximum
- Maximum possible minimum
- Minimum capacity
- Minimum speed
- Maximum distance
- Minimum number of pages

### Monotonic condition

Suppose a problem asks for the minimum possible capacity.

| Capacity | Possible |
|---:|---|
| 1 | False |
| 2 | False |
| 3 | False |
| 4 | True |
| 5 | True |
| 6 | True |

The answer is `4`, the first valid value.

### Minimum valid answer template

```java
while (left < right) {

    int mid = left + (right - left) / 2;

    if (isPossible(mid)) {
        right = mid;
    } else {
        left = mid + 1;
    }
}

return left;
```

### Maximum valid answer template

```java
while (left < right) {

    int mid = left + (right - left) / 2
                    + (right - left) % 2;

    if (isPossible(mid)) {
        left = mid;
    } else {
        right = mid - 1;
    }
}

return left;
```

The second template uses an upper midpoint to prevent an infinite loop.

---

## 5.11 Koko Eating Bananas — LC 875

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/koko-eating-bananas/)

### Problem statement

Koko has several piles of bananas. She eats `k` bananas per hour from one pile at a time.

Find the minimum eating speed required to finish all piles within `h` hours.

```text
Input: piles = [3,6,7,11], h = 8
Output: 4
```

### Approach

- Minimum speed = 1
- Maximum speed = largest pile
- Calculate the total hours required for each candidate speed.

### Formula

\[
Hours=\sum\left\lceil\frac{pile}{speed}\right\rceil
\]

### Java solution

```java
class Solution {

    public int minEatingSpeed(int[] piles, int h) {

        int left = 1;
        int right = 0;

        // Find maximum possible speed needed
        for (int pile : piles) {
            right = Math.max(right, pile);
        }

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (canFinish(piles, mid, h)) {

                // Try a smaller speed
                right = mid;

            } else {

                // Increase eating speed
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canFinish(int[] piles,
                              int speed,
                              int h) {

        long hours = 0;

        for (int pile : piles) {

            // Integer ceiling division
            hours += (pile + (long) speed - 1) / speed;
        }

        return hours <= h;
    }
}
```

### Dry run

| Speed | Hours required | Possible |
|---:|---:|---|
| 6 | 6 | Yes |
| 3 | 10 | No |
| 5 | 8 | Yes |
| 4 | 8 | Yes |

For speed `4`,

```text
3 bananas  → 1 hour
6 bananas  → 2 hours
7 bananas  → 2 hours
11 bananas → 3 hours

Total = 8 hours
```

### Complexity

- Time — O(n log M), where M is the largest pile
- Space — O(1)

---

## 5.12 Capacity to Ship Packages — LC 1011

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/)

### Problem statement

Find the minimum ship capacity required to deliver all packages within a given number of days while maintaining their original order.

```text
Input: weights = [1,2,3,4,5,6,7,8,9,10]
days = 5

Output: 15
```

### Search boundaries

- Minimum capacity = maximum package weight.
- Maximum capacity = sum of all package weights.

### Java solution

```java
class Solution {

    public int shipWithinDays(int[] weights, int days) {

        int left = 0;
        int right = 0;

        for (int weight : weights) {

            left = Math.max(left, weight);
            right += weight;
        }

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (canShip(weights, mid, days)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canShip(int[] weights,
                            int capacity,
                            int days) {

        int requiredDays = 1;
        int currentLoad = 0;

        for (int weight : weights) {

            if (currentLoad + weight > capacity) {

                requiredDays++;
                currentLoad = 0;
            }

            currentLoad += weight;
        }

        return requiredDays <= days;
    }
}
```

### Example distribution

| Day | Packages | Weight |
|---|---|---:|
| 1 | 1, 2, 3, 4, 5 | 15 |
| 2 | 6, 7 | 13 |
| 3 | 8 | 8 |
| 4 | 9 | 9 |
| 5 | 10 | 10 |

### Complexity

- Time — O(n log S), where S is the total weight
- Space — O(1)

---

## 5.13 Aggressive Cows

**Difficulty:** Medium

### Problem statement

Given stall positions and `k` cows, place the cows so that the minimum distance between any two cows is maximized.

```text
Input: stalls = [1,2,4,8,9]
k = 3

Output: 3
```

### Explanation

Place cows at positions `1`, `4` and `8`.

```text
Distance between 1 and 4 = 3
Distance between 4 and 8 = 4

Minimum distance = 3
```

### Approach

1. Sort the stall positions.
2. Binary search the possible minimum distance.
3. Greedily place cows at the earliest eligible stalls.
4. Maximize the valid distance.

### Java solution

```java
import java.util.Arrays;

class Solution {

    public int aggressiveCows(int[] stalls, int k) {

        if (k < 2 || k > stalls.length) {
            return -1;
        }

        Arrays.sort(stalls);

        int left = 0;
        int right = stalls[stalls.length - 1] - stalls[0];

        int answer = 0;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (canPlace(stalls, k, mid)) {

                answer = mid;

                // Try maximizing the distance
                if (mid == right) {
                    break;
                }

                left = mid + 1;

            } else {
                right = mid - 1;
            }
        }

        return answer;
    }

    private boolean canPlace(int[] stalls,
                             int k,
                             int distance) {

        int cows = 1;
        int lastPosition = stalls[0];

        for (int i = 1; i < stalls.length; i++) {

            if (stalls[i] - lastPosition >= distance) {

                cows++;
                lastPosition = stalls[i];

                if (cows >= k) {
                    return true;
                }
            }
        }

        return false;
    }
}
```

This implementation assumes the difference between stall coordinates fits in an `int`.

### Complexity

- Time — O(n log n + n log(D + 1))
- Auxiliary space — O(log n) for typical Java primitive-array sorting
- D represents the distance between extreme stalls.

---

## 5.14 Allocate Minimum Pages

**Difficulty:** Medium

### Problem statement

Given an array representing the number of pages in books and `m` students, allocate books so that

- Every student receives at least one book.
- Every book is allocated exactly once.
- Books are allocated contiguously.
- The maximum pages assigned to any student are minimized.

### Example

```text
Input: pages = [12,34,67,90]
Students = 2

Output: 113
```

### Possible allocations

| Student 1 | Student 2 | Maximum pages |
|---|---|---:|
| 12 | 34 + 67 + 90 | 191 |
| 12 + 34 | 67 + 90 | 157 |
| 12 + 34 + 67 | 90 | 113 |

### Java solution

```java
class Solution {

    public long findPages(int[] pages, int students) {

        if (students <= 0 || students > pages.length) {
            return -1;
        }

        long left = 0;
        long right = 0;

        for (int page : pages) {

            left = Math.max(left, page);
            right += page;
        }

        while (left < right) {

            long mid = left + (right - left) / 2;

            if (canAllocate(pages, students, mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canAllocate(int[] pages,
                                int students,
                                long limit) {

        int count = 1;
        long currentPages = 0;

        for (int page : pages) {

            if (currentPages + page > limit) {

                count++;
                currentPages = 0;
            }

            currentPages += page;
        }

        return count <= students;
    }
}
```

### Why use `count <= students`?

If an allocation requires fewer students, we can split existing groups into additional non-empty groups without increasing the maximum page count, assuming non-negative page counts.

### Complexity

- Time — O(n log S)
- Space — O(1)

---

## 5.15 Split Array Largest Sum — LC 410

**Difficulty:** Hard

[Practice on LeetCode](https://leetcode.com/problems/split-array-largest-sum/)

### Problem statement

Split an array of non-negative integers into exactly `k` non-empty contiguous subarrays while minimizing the largest subarray sum.

```text
Input: nums = [7,2,5,10,8], k = 2
Output: 18
```

### Explanation

```text
Subarray 1 = [7,2,5] → 14
Subarray 2 = [10,8]  → 18

Maximum sum = 18
```

### Java solution

```java
class Solution {

    public int splitArray(int[] nums, int k) {

        int left = 0;
        int right = 0;

        for (int num : nums) {

            left = Math.max(left, num);
            right += num;
        }

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (canSplit(nums, k, mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canSplit(int[] nums,
                             int k,
                             int maxSum) {

        int partitions = 1;
        int sum = 0;

        for (int num : nums) {

            if (sum + num > maxSum) {

                partitions++;
                sum = 0;
            }

            sum += num;
        }

        return partitions <= k;
    }
}
```

### Complexity

- Time — O(n log S)
- Space — O(1)

### Related problems

| Problem | Minimize |
|---|---|
| Book Allocation | Maximum pages |
| Ship Packages | Maximum daily weight |
| Split Array | Maximum subarray sum |
| Painter's Partition | Maximum assigned workload |

All four use the same fundamental Binary Search on Answer pattern under their standard non-negative input assumptions.

---

## 5.16 Median of Two Sorted Arrays — LC 4

**Difficulty:** Hard

[Practice on LeetCode](https://leetcode.com/problems/median-of-two-sorted-arrays/)

### Problem statement

Find the median of two sorted arrays efficiently.

```text
Input: nums1 = [1,3]
       nums2 = [2]

Output: 2.0
```

```text
Input: nums1 = [1,2]
       nums2 = [3,4]

Output: 2.5
```

### Approach comparison

| Approach | Time | Space |
|---|---|---|
| Merge and find median | O(m+n) | O(m+n) |
| Two pointers until middle | O(m+n) | O(1) |
| Binary Search partition | O(log(min(m,n)+1)) | O(1) |

### Optimal approach

Perform Binary Search on the smaller array and divide both arrays into left and right partitions.

A valid partition satisfies

\[
left1 \leq right2
\]

\[
left2 \leq right1
\]

### Java solution

```java
class Solution {

    public double findMedianSortedArrays(
            int[] nums1, int[] nums2) {

        // Always search the smaller array
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1);
        }

        int m = nums1.length;
        int n = nums2.length;

        int low = 0;
        int high = m;

        while (low <= high) {

            int cut1 = low + (high - low) / 2;
            int cut2 = (m + n + 1) / 2 - cut1;

            int left1 = cut1 == 0
                    ? Integer.MIN_VALUE
                    : nums1[cut1 - 1];

            int right1 = cut1 == m
                    ? Integer.MAX_VALUE
                    : nums1[cut1];

            int left2 = cut2 == 0
                    ? Integer.MIN_VALUE
                    : nums2[cut2 - 1];

            int right2 = cut2 == n
                    ? Integer.MAX_VALUE
                    : nums2[cut2];

            // Valid partition
            if (left1 <= right2 && left2 <= right1) {

                // Even number of elements
                if ((m + n) % 2 == 0) {

                    return ((long) Math.max(left1, left2)
                            + Math.min(right1, right2)) / 2.0;
                }

                // Odd number of elements
                return Math.max(left1, left2);

            } else if (left1 > right2) {

                high = cut1 - 1;

            } else {

                low = cut1 + 1;
            }
        }

        throw new IllegalArgumentException();
    }
}
```

### Dry run

```text
nums1 = [1,3]
nums2 = [2,4]
```

| Variable | Value |
|---|---:|
| cut1 | 1 |
| cut2 | 1 |
| left1 | 1 |
| right1 | 3 |
| left2 | 2 |
| right2 | 4 |

Both partition conditions are satisfied.

\[
Median=\frac{\max(1,2)+\min(3,4)}{2}
\]

\[
Median=\frac{2+3}{2}=2.5
\]

### Complexity

- Time — O(log(min(m,n)+1))
- Space — O(1)
