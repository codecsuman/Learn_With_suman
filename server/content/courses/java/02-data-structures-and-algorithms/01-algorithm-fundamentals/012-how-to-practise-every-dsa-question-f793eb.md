---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundament-how-to-practise-every-dsa-question-f793ebfbe1",
  "slug": "how-to-practise-every-dsa-question",
  "title": "How to Practise Every DSA Question",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "reference",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 20298,
  "sourceEndLine": 20405,
  "sourceHeading": "How to Practise Every DSA Question"
}
---
How to Practise Every DSA Question
Since you are already solving LeetCode questions in Java, follow this structure consistently.
Example: Two Sum — LeetCode 1
Step 1: Understand the problem
Given an integer array and a target, return the indices of two different elements whose sum equals the target.
Step 2: Understand input and output

### Input:

nums = [2, 7, 11, 15]
target = 9


### Output:

[0, 1]
Step 3: Brute-force approach

```java
class Solution {

    public int[] twoSum(int[] nums, int target) {

        for (int i = 0; i < nums.length; i++) {

            for (int j = i + 1; j < nums.length; j++) {

                if (nums[i] + nums[j] == target) {

                    return new int[]{i, j};
                }
            }
        }

        return new int[]{-1, -1};
    }
}
```

Time complexity: O(n²).

Extra space complexity: O(1).
Step 4: Optimal approach
Use a HashMap to store previously visited numbers and their indices.
Step 5: Java code with comments

```java
import java.util.HashMap;

class Solution {

    public int[] twoSum(int[] nums, int target) {

        // Store each number and its index
        HashMap<Integer, Integer> map = new HashMap<>();

        // Traverse the array
        for (int i = 0; i < nums.length; i++) {

            // Calculate the number we need
            int complement = target - nums[i];

            // Check whether that number
            // has already been visited
            if (map.containsKey(complement)) {

                // Return both indices
                return new int[]{
                    map.get(complement), i
                };
            }

            // Store the current number and index
            map.put(nums[i], i);
        }

        return new int[]{-1, -1};
    }
}
```

Step 6: Understand the code line by line

```java
int complement = target - nums[i];
```

If the target is 9 and the current number is 2, the required number is 7.
map.containsKey(complement)
This checks whether the required number has already been visited.

```java
map.put(nums[i], i);
```

Stores the current number and its index for future iterations.
Step 7: Interactive dry run
Two Sum visualization
Target = 9
Index 02
Index 17
Index 211
Index 315
Current number2
Complement7
HashMap before current check
Empty

### 7 is not present. Store 2 → 0.

PreviousStep 1 of 2Next
Step 8: Calculate complexity

| Approach | Time | Extra space |
| --- | --- | --- |
| Brute force | O(n²) | O(1) |
| HashMap | Expected O(n) | O(n) |

Step 9: Test edge cases

| Input | Target | Expected output |
| --- | --- | --- |
| [2, 7, 11, 15] | 9 | [0, 1] |
| [3, 3] | 6 | [0, 1] |
| [-3, 4, 3, 90] | 0 | [0, 2] |
| [0, 4, 3, 0] | 0 | [0, 3] |
| [1, 2, 3] | 10 | No valid pair |

The last case is useful when testing a general-purpose implementation, although LeetCode 1 guarantees a valid pair.
Step 10: Solve independently

### After understanding the solution:

- Close the explanation.
- Write the code from scratch.
- Run the test cases.
- Explain the logic without looking at notes.
- Solve another question using the same pattern.
