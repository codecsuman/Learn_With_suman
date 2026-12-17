# Module 2 — Arrays

## 2.1 Introduction to Arrays

An array is a fixed-length, indexed collection of elements of the same declared component type.

### Array declaration

```java
int[] arr;
```

### Array initialization

```java
int[] arr = new int[5];
```

### Direct initialization

```java
int[] arr = {10, 20, 30, 40, 50};
```

### Array indexing

| Index | Value |
|---:|---:|
| 0 | 10 |
| 1 | 20 |
| 2 | 30 |
| 3 | 40 |
| 4 | 50 |

### Accessing elements

```java
System.out.println(arr[0]); // 10
System.out.println(arr[3]); // 40
```

### Updating elements

```java
arr[2] = 100;
```

### Traversing an array

```java
for (int i = 0; i < arr.length; i++) {
    System.out.println(arr[i]);
}
```

### Important array problem-solving techniques

- Linear traversal
- Two pointers
- Hashing
- Prefix sum
- Sliding window
- Kadane's algorithm
- Boyer-Moore voting
- Dutch National Flag algorithm
- Cyclic placement
- Divide and conquer
- Binary search
- Sorting
- Bit manipulation

All subsequent Java snippets can be placed inside a class. Collection-based solutions use `import java.util.*;`.

---

# Module 2A — Easy Array Problems

## 1. Find Largest Element

### Problem

Find the maximum element in an array.

```text
Input: [3, 7, 2, 9, 5]
Output: 9
```

### Brute force

Sort the array and return the last element.

Time complexity is O(n log n) with an appropriate comparison sort.

### Optimal approach

Maintain a variable containing the largest value encountered so far.

```java
public static int largest(int[] arr) {

    // Assume the first element is largest
    int max = arr[0];

    for (int i = 1; i < arr.length; i++) {

        // Update when a larger value is found
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}
```

### Dry run

| i | Current element | Maximum |
|---:|---:|---:|
| 0 | 3 | 3 |
| 1 | 7 | 7 |
| 2 | 2 | 7 |
| 3 | 9 | 9 |
| 4 | 5 | 9 |

**Time:** O(n)

**Space:** O(1)

**Edge case:** The input must be nonempty. Initializing `max` to the first element also handles arrays containing only negative numbers.

---

## 2. Find Second-Largest Element

### Problem

Find the second-largest distinct element.

```text
Input: [10, 20, 20, 5, 8]
Output: 10
```

### Optimal approach

Maintain two variables representing the largest and second-largest distinct values.

```java
public static Integer secondLargest(int[] arr) {

    Integer largest = null;
    Integer second = null;

    for (int num : arr) {

        if (largest == null || num > largest) {

            // Previous largest becomes second largest
            second = largest;

            largest = num;

        } else if (num < largest &&
                  (second == null || num > second)) {

            second = num;
        }
    }

    return second;
}
```

### Dry run

| Number | Largest | Second largest |
|---:|---:|---:|
| 10 | 10 | null |
| 20 | 20 | 10 |
| 20 | 20 | 10 |
| 5 | 20 | 10 |
| 8 | 20 | 10 |

**Time:** O(n)

**Space:** O(1)

Returns `null` if there are fewer than two distinct values.

---

## 3. Find Smallest Element

```text
Input: [8, 3, 7, 1, 9]
Output: 1
```

```java
public static int smallest(int[] arr) {

    int min = arr[0];

    for (int i = 1; i < arr.length; i++) {

        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min;
}
```

The input must be nonempty.

**Time:** O(n)

**Space:** O(1)

---

## 4. Check if Array Is Sorted

```text
Input: [1, 2, 2, 4, 5]
Output: true
```

Compare each element with its previous element.

```java
public static boolean isSorted(int[] arr) {

    for (int i = 1; i < arr.length; i++) {

        // A decrease breaks ascending order
        if (arr[i] < arr[i - 1]) {
            return false;
        }
    }

    return true;
}
```

**Best case:** O(1)

**Worst case:** O(n)

**Space:** O(1)

This checks nondecreasing order, so duplicate values are allowed.

---

## 5. Reverse an Array

```text
Input: [1, 2, 3, 4, 5]
Output: [5, 4, 3, 2, 1]
```

### Technique — Two pointers

```java
public static void reverse(int[] arr) {

    int left = 0;
    int right = arr.length - 1;

    while (left < right) {

        // Swap opposite elements
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }
}
```

### Dry run

| Step | Left | Right | Array after swapping |
|---|---:|---:|---|
| Initial | 0 | 4 | `[1,2,3,4,5]` |
| 1 | 0 | 4 | `[5,2,3,4,1]` |
| 2 | 1 | 3 | `[5,4,3,2,1]` |

**Time:** O(n)

**Space:** O(1)

---

## 6. Remove Duplicates from Sorted Array — LC 26

[Practice on LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

```text
Input: [1, 1, 2, 2, 3]

Output: 3
Valid prefix: [1, 2, 3]
```

### Approach

Use one pointer to read elements and another to track the next position for a unique element.

```java
public int removeDuplicates(int[] nums) {

    if (nums.length == 0) {
        return 0;
    }

    int write = 1;

    for (int read = 1; read < nums.length; read++) {

        if (nums[read] != nums[write - 1]) {

            nums[write] = nums[read];

            write++;
        }
    }

    return write;
}
```

The array is sorted, so equal elements appear together. Comparing with the last stored unique element is sufficient.

**Time:** O(n)

**Space:** O(1)

---

## 7. Move Zeroes — LC 283

[Practice on LeetCode](https://leetcode.com/problems/move-zeroes/)

```text
Input: [0, 1, 0, 3, 12]
Output: [1, 3, 12, 0, 0]
```

### Approach

Move all nonzero elements to the beginning while preserving their original order. Fill the remaining positions with zeroes.

```java
public void moveZeroes(int[] nums) {

    int index = 0;

    // Collect nonzero elements
    for (int num : nums) {

        if (num != 0) {
            nums[index++] = num;
        }
    }

    // Fill remaining positions
    while (index < nums.length) {
        nums[index++] = 0;
    }
}
```

### Dry run

| Current number | Valid nonzero prefix |
|---:|---|
| 0 | `[]` |
| 1 | `[1]` |
| 0 | `[1]` |
| 3 | `[1,3]` |
| 12 | `[1,3,12]` |

Final array is `[1,3,12,0,0]`.

**Time:** O(n)

**Space:** O(1)

---

## 8. Missing Number — LC 268

[Practice on LeetCode](https://leetcode.com/problems/missing-number/)

```text
Input: [3, 0, 1]
Output: 2
```

The array contains distinct numbers from `0` to `n`, with exactly one missing number.

### Approach — Mathematical formula

\[
Sum=\frac{n(n+1)}{2}
\]

```java
public int missingNumber(int[] nums) {

    int n = nums.length;

    long expected = (long) n * (n + 1L) / 2;

    long actual = 0;

    for (int num : nums) {
        actual += num;
    }

    return (int) (expected - actual);
}
```

### Alternative — XOR

```java
public int missingNumber(int[] nums) {

    int result = nums.length;

    for (int i = 0; i < nums.length; i++) {

        result ^= i;
        result ^= nums[i];
    }

    return result;
}
```

XOR properties:

```text
a ^ a = 0
a ^ 0 = a
```

Matching numbers cancel each other, leaving the missing value.

**Time:** O(n)

**Space:** O(1)

---

## 9. Single Number — LC 136

[Practice on LeetCode](https://leetcode.com/problems/single-number/)

```text
Input: [4, 1, 2, 1, 2]
Output: 4
```

Every number appears twice except one.

```java
public int singleNumber(int[] nums) {

    int result = 0;

    for (int num : nums) {

        // Duplicate numbers cancel each other
        result ^= num;
    }

    return result;
}
```

### Dry run

| Number | XOR result |
|---:|---:|
| 4 | 4 |
| 1 | 5 |
| 2 | 7 |
| 1 | 6 |
| 2 | 4 |

**Time:** O(n)

**Space:** O(1)

---

## 10. Two Sum — LC 1

[Practice on LeetCode](https://leetcode.com/problems/two-sum/)

```text
Input: [2, 7, 11, 15]
Target: 9
Output: [0, 1]
```

```java
public int[] twoSum(int[] nums, int target) {

    Map<Integer, Integer> map = new HashMap<>();

    for (int i = 0; i < nums.length; i++) {

        int complement = target - nums[i];

        if (map.containsKey(complement)) {

            return new int[]{map.get(complement), i};
        }

        map.put(nums[i], i);
    }

    return new int[]{-1, -1};
}
```

Checking the map before inserting the current number prevents using the same array position twice.

**Time:** O(n) expected

**Space:** O(n)

---

## 11. Merge Sorted Array — LC 88

[Practice on LeetCode](https://leetcode.com/problems/merge-sorted-array/)

```text
nums1 = [1,2,3,0,0,0]
m = 3

nums2 = [2,5,6]
n = 3

Output: [1,2,2,3,5,6]
```

### Approach — Three pointers

Start filling `nums1` from the end to avoid overwriting unread elements.

```java
public void merge(int[] nums1, int m,
                  int[] nums2, int n) {

    int i = m - 1;
    int j = n - 1;
    int k = m + n - 1;

    while (j >= 0) {

        if (i >= 0 && nums1[i] > nums2[j]) {

            nums1[k--] = nums1[i--];

        } else {

            nums1[k--] = nums2[j--];
        }
    }
}
```

**Time:** O(m + n)

**Space:** O(1)

---

## 12. Best Time to Buy and Sell Stock — LC 121

[Practice on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

```text
Input: [7, 1, 5, 3, 6, 4]
Output: 5
```

Buy at 1 and sell later at 6.

```java
public int maxProfit(int[] prices) {

    int minPrice = Integer.MAX_VALUE;
    int maxProfit = 0;

    for (int price : prices) {

        // Lowest buying price encountered
        minPrice = Math.min(minPrice, price);

        // Best profit if we sell today
        int profit = price - minPrice;

        maxProfit = Math.max(maxProfit, profit);
    }

    return maxProfit;
}
```

### Dry run

| Price | Minimum price | Current profit | Maximum profit |
|---:|---:|---:|---:|
| 7 | 7 | 0 | 0 |
| 1 | 1 | 0 | 0 |
| 5 | 1 | 4 | 4 |
| 3 | 1 | 2 | 4 |
| 6 | 1 | 5 | 5 |
| 4 | 1 | 3 | 5 |

**Time:** O(n)

**Space:** O(1)

---

# Module 2B — Medium Array Problems

## 13. Maximum Subarray — LC 53

[Practice on LeetCode](https://leetcode.com/problems/maximum-subarray/)

### Problem

Find the contiguous subarray having the maximum sum.

```text
Input: [-2,1,-3,4,-1,2,1,-5,4]
Output: 6

Subarray: [4,-1,2,1]
```

### Approaches

| Approach | Time | Space |
|---|---|---|
| Generate and sum every subarray | O(n³) | O(1) |
| Maintain running sum | O(n²) | O(1) |
| Kadane's algorithm | O(n) | O(1) |

### Optimal approach — Kadane's algorithm

At every position, decide whether extending the previous subarray or starting a new subarray produces a greater sum.

```java
public int maxSubArray(int[] nums) {

    int currentSum = nums[0];
    int maxSum = nums[0];

    for (int i = 1; i < nums.length; i++) {

        // Start fresh or extend the previous subarray
        currentSum = Math.max(
            nums[i],
            currentSum + nums[i]
        );

        // Update the overall maximum
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}
```

### Dry run

| Number | Current sum | Maximum sum |
|---:|---:|---:|
| -2 | -2 | -2 |
| 1 | 1 | 1 |
| -3 | -2 | 1 |
| 4 | 4 | 4 |
| -1 | 3 | 4 |
| 2 | 5 | 5 |
| 1 | 6 | 6 |
| -5 | 1 | 6 |
| 4 | 5 | 6 |

**Important:** Initializing with `nums[0]` handles arrays containing only negative numbers.

---

## 14. Rotate Array — LC 189

[Practice on LeetCode](https://leetcode.com/problems/rotate-array/)

```text
Input: [1,2,3,4,5,6,7]
k = 3

Output: [5,6,7,1,2,3,4]
```

### Optimal approach — Reversal algorithm

1. Reverse the complete array.
2. Reverse the first `k` elements.
3. Reverse the remaining elements.

```java
public void rotate(int[] nums, int k) {

    int n = nums.length;

    if (n == 0) return;

    k = k % n;

    reverseRange(nums, 0, n - 1);
    reverseRange(nums, 0, k - 1);
    reverseRange(nums, k, n - 1);
}

private void reverseRange(int[] nums, int left, int right) {

    while (left < right) {

        int temp = nums[left];

        nums[left++] = nums[right];

        nums[right--] = temp;
    }
}
```

### Dry run

| Operation | Array |
|---|---|
| Original | `[1,2,3,4,5,6,7]` |
| Reverse all | `[7,6,5,4,3,2,1]` |
| Reverse first 3 | `[5,6,7,4,3,2,1]` |
| Reverse remaining | `[5,6,7,1,2,3,4]` |

**Time:** O(n)

**Space:** O(1)

---

## 15. Majority Element II — LC 229

[Practice on LeetCode](https://leetcode.com/problems/majority-element-ii/)

Find all elements appearing more than `n/3` times.

```text
Input: [1,1,1,3,3,2,2,2]
Output: [1,2]
```

### Approach — Extended Boyer-Moore Voting

At most two distinct elements can appear more than `n/3` times.

```java
public List<Integer> majorityElement(int[] nums) {

    int candidate1 = 0;
    int candidate2 = 1;

    int count1 = 0;
    int count2 = 0;

    // Find possible candidates
    for (int num : nums) {

        if (num == candidate1) {
            count1++;

        } else if (num == candidate2) {
            count2++;

        } else if (count1 == 0) {
            candidate1 = num;
            count1 = 1;

        } else if (count2 == 0) {
            candidate2 = num;
            count2 = 1;

        } else {
            count1--;
            count2--;
        }
    }

    count1 = 0;
    count2 = 0;

    // Verify actual frequencies
    for (int num : nums) {

        if (num == candidate1) {
            count1++;

        } else if (num == candidate2) {
            count2++;
        }
    }

    List<Integer> result = new ArrayList<>();

    if (count1 > nums.length / 3) {
        result.add(candidate1);
    }

    if (count2 > nums.length / 3) {
        result.add(candidate2);
    }

    return result;
}
```

The verification pass is necessary because the voting stage produces possible candidates.

**Time:** O(n)

**Auxiliary space:** O(1)

---

## 16. Sort Colors — LC 75

[Practice on LeetCode](https://leetcode.com/problems/sort-colors/)

```text
Input: [2,0,2,1,1,0]
Output: [0,0,1,1,2,2]
```

### Approach — Dutch National Flag Algorithm

Maintain three pointers.

| Pointer | Responsibility |
|---|---|
| low | Next position for 0 |
| mid | Current element |
| high | Next position for 2 |

```java
public void sortColors(int[] nums) {

    int low = 0;
    int mid = 0;
    int high = nums.length - 1;

    while (mid <= high) {

        if (nums[mid] == 0) {

            swap(nums, low, mid);

            low++;
            mid++;

        } else if (nums[mid] == 1) {

            mid++;

        } else {

            swap(nums, mid, high);

            high--;
        }
    }
}

private void swap(int[] nums, int i, int j) {

    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
}
```

When swapping with `high`, we keep `mid` unchanged because the incoming element still needs examination.

**Time:** O(n)

**Space:** O(1)

---

## 17. Product of Array Except Self — LC 238

[Practice on LeetCode](https://leetcode.com/problems/product-of-array-except-self/)

```text
Input: [1,2,3,4]
Output: [24,12,8,6]
```

### Approach — Prefix and suffix products

For every position:

\[
answer[i]=leftProduct \times rightProduct
\]

```java
public int[] productExceptSelf(int[] nums) {

    int n = nums.length;

    int[] result = new int[n];

    int prefix = 1;

    // Store products to the left
    for (int i = 0; i < n; i++) {

        result[i] = prefix;

        prefix *= nums[i];
    }

    int suffix = 1;

    // Multiply by products to the right
    for (int i = n - 1; i >= 0; i--) {

        result[i] *= suffix;

        suffix *= nums[i];
    }

    return result;
}
```

### Dry run

| Index | Left product | Right product | Answer |
|---:|---:|---:|---:|
| 0 | 1 | 24 | 24 |
| 1 | 1 | 12 | 12 |
| 2 | 2 | 4 | 8 |
| 3 | 6 | 1 | 6 |

**Time:** O(n)

**Auxiliary space excluding output:** O(1)

---

## 18. Next Permutation — LC 31

[Practice on LeetCode](https://leetcode.com/problems/next-permutation/)

```text
Input: [1,2,3]
Output: [1,3,2]
```

### Approach

1. Find the first decreasing position while moving from right to left.
2. Find the rightmost number greater than the pivot.
3. Swap them.
4. Reverse the suffix.

```java
public void nextPermutation(int[] nums) {

    int i = nums.length - 2;

    // Find pivot
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        i--;
    }

    if (i >= 0) {

        int j = nums.length - 1;

        // Find a slightly larger number
        while (nums[j] <= nums[i]) {
            j--;
        }

        int temp = nums[i];
        nums[i] = nums[j];
        nums[j] = temp;
    }

    // Reverse the suffix
    int left = i + 1;
    int right = nums.length - 1;

    while (left < right) {

        int temp = nums[left];
        nums[left++] = nums[right];
        nums[right--] = temp;
    }
}
```

Example:

```text
Original:       [1,3,5,4,2]
Pivot:          3
After swap:     [1,4,5,3,2]
After reversal: [1,4,2,3,5]
```

**Time:** O(n)

**Space:** O(1)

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

---

## 20. Maximum Product Subarray — LC 152

[Practice on LeetCode](https://leetcode.com/problems/maximum-product-subarray/)

```text
Input: [2,3,-2,4]
Output: 6
```

### Approach

Track both maximum and minimum products because multiplying a negative number by another negative number produces a positive number.

```java
public int maxProduct(int[] nums) {

    int maxProduct = nums[0];
    int minProduct = nums[0];
    int answer = nums[0];

    for (int i = 1; i < nums.length; i++) {

        int num = nums[i];

        if (num < 0) {

            int temp = maxProduct;
            maxProduct = minProduct;
            minProduct = temp;
        }

        maxProduct = Math.max(num, maxProduct * num);

        minProduct = Math.min(num, minProduct * num);

        answer = Math.max(answer, maxProduct);
    }

    return answer;
}
```

The code assumes intermediate products fit in `int`.

**Time:** O(n)

**Space:** O(1)

---

## 21. Subarray Sum Equals K — LC 560

[Practice on LeetCode](https://leetcode.com/problems/subarray-sum-equals-k/)

```text
Input: [1,1,1]
k = 2

Output: 2
```

### Approach — Prefix sum and HashMap

If:

\[
currentPrefix-previousPrefix=k
\]

Then:

\[
previousPrefix=currentPrefix-k
\]

```java
public int subarraySum(int[] nums, int k) {

    Map<Integer, Integer> map = new HashMap<>();

    // Empty prefix has sum zero
    map.put(0, 1);

    int prefixSum = 0;
    int count = 0;

    for (int num : nums) {

        prefixSum += num;

        // Count matching previous prefixes
        count += map.getOrDefault(prefixSum - k, 0);

        // Store current prefix frequency
        map.put(
            prefixSum,
            map.getOrDefault(prefixSum, 0) + 1
        );
    }

    return count;
}
```

### Dry run

| Number | Prefix sum | Required prefix | Count |
|---:|---:|---:|---:|
| 1 | 1 | -1 | 0 |
| 1 | 2 | 0 | 1 |
| 1 | 3 | 1 | 2 |

**Important:** `map.put(0, 1)` allows subarrays starting at index zero to be counted.

**Time:** O(n) expected

**Space:** O(n)

---

## 22. Find the Duplicate Number — LC 287

[Practice on LeetCode](https://leetcode.com/problems/find-the-duplicate-number/)

```text
Input: [1,3,4,2,2]
Output: 2
```

### Approach — Floyd's Cycle Detection

The array contains `n + 1` numbers in the range `1` to `n`, with one repeated value.

Treat each array value as the next index to visit.

```java
public int findDuplicate(int[] nums) {

    int slow = nums[0];
    int fast = nums[0];

    // Find a meeting point inside the cycle
    do {

        slow = nums[slow];

        fast = nums[nums[fast]];

    } while (slow != fast);

    // Find the cycle entrance
    slow = nums[0];

    while (slow != fast) {

        slow = nums[slow];
        fast = nums[fast];
    }

    return slow;
}
```

The duplicate value creates the cycle entrance reachable from index zero.

**Time:** O(n)

**Space:** O(1)

The input array remains unchanged.

---

# Module 2C — Hard Array Problems

## 23. First Missing Positive — LC 41

[Practice on LeetCode](https://leetcode.com/problems/first-missing-positive/)

```text
Input: [3,4,-1,1]
Output: 2
```

### Approach — Cyclic placement

For an array of length `n`, the first missing positive must be between `1` and `n + 1`.

Place each valid number `x` at index `x - 1`.

```java
public int firstMissingPositive(int[] nums) {

    int n = nums.length;

    for (int i = 0; i < n; i++) {

        while (nums[i] > 0 &&
               nums[i] <= n &&
               nums[i] != nums[nums[i] - 1]) {

            int correct = nums[i] - 1;

            int temp = nums[i];
            nums[i] = nums[correct];
            nums[correct] = temp;
        }
    }

    // Find the first incorrect position
    for (int i = 0; i < n; i++) {

        if (nums[i] != i + 1) {
            return i + 1;
        }
    }

    return n + 1;
}
```

### Dry run

| Operation | Array |
|---|---|
| Original | `[3,4,-1,1]` |
| Place 3 | `[-1,4,3,1]` |
| Place 4 | `[-1,1,3,4]` |
| Place 1 | `[1,-1,3,4]` |

Index 1 should contain 2. Therefore, the answer is 2.

**Time:** O(n)

**Space:** O(1)

---

## 24. Trapping Rain Water — LC 42

[Practice on LeetCode](https://leetcode.com/problems/trapping-rain-water/)

```text
Input: [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
```

### Formula

\[
water[i]=\min(leftMax,rightMax)-height[i]
\]

### Optimal approach — Two pointers

```java
public int trap(int[] height) {

    int left = 0;
    int right = height.length - 1;

    int leftMax = 0;
    int rightMax = 0;

    int water = 0;

    while (left < right) {

        if (height[left] <= height[right]) {

            leftMax = Math.max(leftMax, height[left]);

            water += leftMax - height[left];

            left++;

        } else {

            rightMax = Math.max(rightMax, height[right]);

            water += rightMax - height[right];

            right--;
        }
    }

    return water;
}
```

The smaller boundary determines which side can be processed safely.

**Time:** O(n)

**Space:** O(1)

---

## 25. Count Inversions

### Problem

Count pairs satisfying:

\[
i<j \quad \text{and} \quad arr[i]>arr[j]
\]

```text
Input: [2,4,1,3,5]
Output: 3

Pairs:
(2,1)
(4,1)
(4,3)
```

### Brute force

Check every pair using nested loops.

Time complexity is O(n²).

### Optimal approach — Modified merge sort

```java
public static long countInversions(int[] arr) {

    int[] temp = new int[arr.length];

    return sortAndCount(arr, temp, 0, arr.length - 1);
}

private static long sortAndCount(
        int[] arr, int[] temp, int left, int right) {

    if (left >= right) {
        return 0;
    }

    int mid = left + (right - left) / 2;

    long count = 0;

    count += sortAndCount(arr, temp, left, mid);

    count += sortAndCount(arr, temp, mid + 1, right);

    int i = left;
    int j = mid + 1;
    int k = left;

    while (i <= mid && j <= right) {

        if (arr[i] <= arr[j]) {

            temp[k++] = arr[i++];

        } else {

            temp[k++] = arr[j++];

            // All remaining left elements are larger
            count += mid - i + 1;
        }
    }

    while (i <= mid) {
        temp[k++] = arr[i++];
    }

    while (j <= right) {
        temp[k++] = arr[j++];
    }

    for (int p = left; p <= right; p++) {
        arr[p] = temp[p];
    }

    return count;
}
```

When a right-side element is smaller than the current left-side element, every remaining element in the sorted left half is also larger.

**Time:** O(n log n)

**Space:** O(n)

---

## 26. Reverse Pairs — LC 493

[Practice on LeetCode](https://leetcode.com/problems/reverse-pairs/)

Count pairs satisfying:

\[
i<j \quad \text{and} \quad nums[i]>2\times nums[j]
\]

```text
Input: [1,3,2,3,1]
Output: 2
```

### Approach — Modified merge sort

```java
public int reversePairs(int[] nums) {

    int[] temp = new int[nums.length];

    return countPairs(nums, temp, 0, nums.length - 1);
}

private int countPairs(
        int[] a, int[] temp, int low, int high) {

    if (low >= high) {
        return 0;
    }

    int mid = low + (high - low) / 2;

    int count = countPairs(a, temp, low, mid)
              + countPairs(a, temp, mid + 1, high);

    int right = mid + 1;

    // Count cross-half reverse pairs
    for (int i = low; i <= mid; i++) {

        while (right <= high &&
               (long) a[i] > 2L * a[right]) {

            right++;
        }

        count += right - (mid + 1);
    }

    // Merge sorted halves
    int i = low;
    int j = mid + 1;
    int k = low;

    while (i <= mid && j <= high) {

        temp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    }

    while (i <= mid) {
        temp[k++] = a[i++];
    }

    while (j <= high) {
        temp[k++] = a[j++];
    }

    for (int p = low; p <= high; p++) {
        a[p] = temp[p];
    }

    return count;
}
```

`2L` prevents integer overflow during multiplication.

**Time:** O(n log n)

**Space:** O(n)
