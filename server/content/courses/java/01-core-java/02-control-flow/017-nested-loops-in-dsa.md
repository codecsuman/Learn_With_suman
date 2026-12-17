---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-nested-loops-in-dsa",
  "slug": "nested-loops-in-dsa",
  "title": "17. Nested Loops in DSA",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Control Flow"
  ],
  "role": "lesson",
  "topicGroup": "Control Flow",
  "difficulty": "intermediate"
}
---
## 17. Nested Loops in DSA

### 17.1 Print All Unique Index Pairs

#### Input

```java
int[] arr = {1, 2, 3, 4};
```

#### Expected output

```text
1 2
1 3
1 4
2 3
2 4
3 4
```

#### Java Code

```java
public class Main {
    public static void main(String[] args) {

        int[] arr = {1, 2, 3, 4};

        for (int i = 0; i < arr.length; i++) {

            for (int j = i + 1; j < arr.length; j++) {

                System.out.println(
                    arr[i] + " " + arr[j]
                );
            }
        }
    }
}
```

#### Why start `j` from `i + 1`?

```java
int j = i + 1;
```

This prevents pairing an element with itself and avoids generating the same index pair in reverse order.

For example, after generating `(1, 2)`, we can skip `(2, 1)`.

#### Dry Run

| i | j | arr[i] | arr[j] | Pair |
|---|---|---|---|---|
| 0 | 1 | 1 | 2 | (1, 2) |
| 0 | 2 | 1 | 3 | (1, 3) |
| 0 | 3 | 1 | 4 | (1, 4) |
| 1 | 2 | 2 | 3 | (2, 3) |
| 1 | 3 | 2 | 4 | (2, 4) |
| 2 | 3 | 3 | 4 | (3, 4) |

Total number of index pairs

\[
\frac{n(n-1)}{2}
\]

For `n = 4`

\[
\frac{4(4-1)}{2}=6
\]

### 17.2 Two Sum — Brute Force Approach (LeetCode 1)

#### Problem

Given an integer array and a target, return the indices of two different elements whose sum equals the target.

#### Input

```java
nums = [2, 7, 11, 15]
target = 9
```

#### Output

```text
[0, 1]
```

#### Java Code

```java
class Solution {

    public int[] twoSum(int[] nums, int target) {

        // Select first element
        for (int i = 0; i < nums.length; i++) {

            // Select second element
            for (int j = i + 1; j < nums.length; j++) {

                // Check the sum
                if (nums[i] + nums[j] == target) {

                    return new int[]{i, j};
                }
            }
        }

        // No valid pair found
        return new int[]{-1, -1};
    }
}
```

#### Dry Run

| i | j | nums[i] | nums[j] | Sum | Target | Result |
|---|---|---|---|---|---|---|
| 0 | 1 | 2 | 7 | 9 | 9 | Return [0, 1] |

#### Complexity

- Worst-case Time Complexity — O(n²)
- Auxiliary Space Complexity — O(1)

Later, using a HashMap, we can improve the expected time complexity to O(n).
