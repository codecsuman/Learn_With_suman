# MODULE 9 — Prefix Sum

## 9.1 Introduction

Prefix Sum stores the cumulative sum of an array so that range sums can be calculated efficiently.

```text
Array:  [2, 4, 1, 5, 3]
Prefix: [0, 2, 6, 7, 12, 15]
```

Using an extra initial zero simplifies boundary conditions.

### Formula

\[
prefix[i+1]=prefix[i]+nums[i]
\]

To calculate the inclusive sum from `left` to `right`:

\[
sum(left,right)=prefix[right+1]-prefix[left]
\]

### Java implementation

```java
int[] nums = {2, 4, 1, 5, 3};

long[] prefix = new long[nums.length + 1];

for (int i = 0; i < nums.length; i++) {

    prefix[i + 1] = prefix[i] + nums[i];
}

int left = 1;
int right = 3;

long sum = prefix[right + 1] - prefix[left];

System.out.println(sum);
```

Output:

```text
10
```

### Complexity

| Operation | Complexity |
|---|---|
| Construction | O(n) |
| Range query | O(1) |
| Extra space | O(n) |

---

## 9.2 Running Sum of 1D Array — LC 1480

```java
class Solution {

    public int[] runningSum(int[] nums) {

        for (int i = 1; i < nums.length; i++) {

            nums[i] += nums[i - 1];
        }

        return nums;
    }
}
```

```text
Input:  [1,2,3,4]
Output: [1,3,6,10]
```

Time O(n), auxiliary space O(1). This implementation modifies the input.

---

## 9.3 Find Pivot Index — LC 724

A pivot index is a position where the left-side sum equals the right-side sum.

```java
class Solution {

    public int pivotIndex(int[] nums) {

        long total = 0;
        long leftSum = 0;

        for (int num : nums) {
            total += num;
        }

        for (int i = 0; i < nums.length; i++) {

            long rightSum =
                total - leftSum - nums[i];

            if (leftSum == rightSum) {
                return i;
            }

            leftSum += nums[i];
        }

        return -1;
    }
}
```

```text
Input: [1,7,3,6,5,6]
Output: 3
```

Time O(n), space O(1).

---

## 9.4 Range Sum Query — LC 303

```java
class NumArray {

    private final int[] prefix;

    public NumArray(int[] nums) {

        prefix = new int[nums.length + 1];

        for (int i = 0; i < nums.length; i++) {

            prefix[i + 1] = prefix[i] + nums[i];
        }
    }

    public int sumRange(int left, int right) {

        return prefix[right + 1] - prefix[left];
    }
}
```

Learn how preprocessing improves repeated queries.

---

## 9.5 Subarray Sum Equals K — LC 560

### Problem

Count the number of contiguous subarrays whose sum equals `k`.

```text
Input: nums = [1,1,1], k = 2
Output: 2
```

### Core logic

If the current prefix sum is `sum`, search for an earlier prefix sum equal to `sum - k`.

\[
currentPrefix-previousPrefix=k
\]

### Java solution

```java
import java.util.*;

class Solution {

    public int subarraySum(int[] nums, int k) {

        Map<Integer, Integer> map = new HashMap<>();

        // Empty prefix
        map.put(0, 1);

        int sum = 0;
        int count = 0;

        for (int num : nums) {

            sum += num;

            // Find valid earlier prefixes
            count += map.getOrDefault(sum - k, 0);

            // Store current prefix frequency
            map.put(
                sum,
                map.getOrDefault(sum, 0) + 1
            );
        }

        return count;
    }
}
```

### Dry run

| Number | Current sum | Required sum | Count |
|---:|---:|---:|---:|
| 1 | 1 | -1 | 0 |
| 1 | 2 | 0 | 1 |
| 1 | 3 | 1 | 2 |

### Why `map.put(0, 1)`?

It represents the empty prefix before the array begins.

Without it, valid subarrays starting at index zero can be missed.

Time O(n) expected, space O(n).

---

## 9.6 Contiguous Array — LC 525

Find the maximum length of a subarray containing an equal number of zeroes and ones.

### Approach

- Treat `0` as `-1`.
- Treat `1` as `+1`.
- Calculate the running sum.
- Store the earliest index of every prefix sum.
- A repeated prefix sum identifies a balanced subarray.

```java
sum += nums[i] == 0 ? -1 : 1;
```

Initialize the map with:

```java
map.put(0, -1);
```

Time O(n) expected, space O(n).

---

## 9.7 Product of Array Except Self — LC 238

Calculate the product of all elements except the current element without division.

```java
class Solution {

    public int[] productExceptSelf(int[] nums) {

        int n = nums.length;

        int[] result = new int[n];

        int prefix = 1;

        // Left products
        for (int i = 0; i < n; i++) {

            result[i] = prefix;

            prefix *= nums[i];
        }

        int suffix = 1;

        // Right products
        for (int i = n - 1; i >= 0; i--) {

            result[i] *= suffix;

            suffix *= nums[i];
        }

        return result;
    }
}
```

```text
Input:  [1,2,3,4]
Output: [24,12,8,6]
```

Time O(n), auxiliary space O(1), excluding the output.

---

## 9.8 Continuous Subarray Sum — LC 523

Find whether a subarray of at least two elements has a sum divisible by `k`.

### Logic

If two prefix sums have the same remainder after division by `k`, their difference is divisible by `k`.

```java
remainder = sum % k;
```

Store the earliest index of each remainder.

Check:

```java
i - previousIndex >= 2
```

The standard LC 523 constraints use positive `k`.

---

## 9.9 Difference Array Technique

Used when multiple range updates must be performed efficiently before retrieving the final array.

### Example

Add `5` to every element from index `1` to `3`.

```java
int n = 5;

int[] diff = new int[n + 1];

int left = 1;
int right = 3;
int value = 5;

diff[left] += value;

diff[right + 1] -= value;

int running = 0;

for (int i = 0; i < n; i++) {

    running += diff[i];

    System.out.print(running + " ");
}
```

Output:

```text
0 5 5 5 0
```

For an existing array, add each reconstructed increment to the original element.

- Each update — O(1)
- Final reconstruction — O(n)
- Total for `q` updates — O(n + q)

---

## 9.10 2D Prefix Sum

Used to calculate rectangular sums in a matrix.

### Construction

```java
int rows = matrix.length;
int cols = matrix[0].length;

long[][] prefix = new long[rows + 1][cols + 1];

for (int i = 1; i <= rows; i++) {

    for (int j = 1; j <= cols; j++) {

        prefix[i][j] =
            matrix[i - 1][j - 1]
            + prefix[i - 1][j]
            + prefix[i][j - 1]
            - prefix[i - 1][j - 1];
    }
}
```

### Rectangle query

For zero-based inclusive coordinates `(r1,c1)` to `(r2,c2)`:

```java
long sum =
    prefix[r2 + 1][c2 + 1]
    - prefix[r1][c2 + 1]
    - prefix[r2 + 1][c1]
    + prefix[r1][c1];
```

Construction O(rows × columns), query O(1).

**Additional practice:** LC 304 — Range Sum Query 2D Immutable.
