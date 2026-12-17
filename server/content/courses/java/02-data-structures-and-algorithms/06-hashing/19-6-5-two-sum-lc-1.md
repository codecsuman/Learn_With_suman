---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-5-two-sum-lc-1",
  "slug": "6-5-two-sum-lc-1",
  "title": "6.5 Two Sum — LC 1",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "beginner",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 6.5 Two Sum — LC 1

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/two-sum/)

### Problem statement

Find the indices of two distinct elements whose sum equals the target.

```text
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
```

### Mathematical logic

\[
a+b=target
\]

Therefore,

\[
b=target-a
\]

The required second number is called the complement.

### Java solution

```java
import java.util.*;

class Solution {

    public int[] twoSum(int[] nums, int target) {

        HashMap<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {

            // Required second number
            int complement = target - nums[i];

            // Check previously visited numbers
            if (map.containsKey(complement)) {

                return new int[]{
                    map.get(complement), i
                };
            }

            // Store number and its index
            map.put(nums[i], i);
        }

        return new int[]{-1, -1};
    }
}
```

### Dry run

| Index | Number | Complement | HashMap before check | Action |
|---:|---:|---:|---|---|
| 0 | 2 | 7 | {} | Store 2 |
| 1 | 7 | 2 | {2=0} | Return [0,1] |

### Why check before inserting?

An element cannot be used twice in the same pair. Checking previous elements first guarantees distinct indices.

### Complexity

- Time — O(n)
- Space — O(n)


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return indices of two distinct array elements whose sum equals target; assume one valid pair.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Try every index pair: O(n²) time, O(1) extra space.

**Chosen approach and correctness:** Store earlier values and their indices in seen. Before inserting x, look for target-x. Checking before insertion prevents using one position twice. The map contains exactly the processed prefix, so finding the complement proves a valid pair.

## Complete Java solution

Save as `Main.java`, then run `javac Main.java` and `java Main`. For LeetCode, copy the named method/class into its supplied skeleton; the judge supplies ListNode/TreeNode/Node where relevant. Remove the console fixture and unused helpers there.

```java
import java.util.*;

public class Main {

static class ListNode {
    int val; ListNode next;
    ListNode(int value) { val = value; }
    ListNode(int value, ListNode next) { val = value; this.next = next; }
}
static ListNode list(int... values) {
    ListNode dummy = new ListNode(0), tail = dummy;
    for (int value : values) { tail.next = new ListNode(value); tail = tail.next; }
    return dummy.next;
}
static String show(ListNode node) {
    List<Integer> values = new ArrayList<>();
    for (; node != null; node = node.next) values.add(node.val);
    return values.toString();
}
static class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int value) { val = value; }
}
static class Node {
    int val; Node next, random;
    Node(int value) { val = value; }
}

static int[] twoSum(int[] a, int target) {
    Map<Integer,Integer> seen = new HashMap<>();
    for (int i=0; i<a.length; i++) {
        long needed = (long)target-a[i];
        if (needed>=Integer.MIN_VALUE && needed<=Integer.MAX_VALUE && seen.containsKey((int)needed))
            return new int[]{seen.get((int)needed),i};
        seen.put(a[i],i);
    }
    throw new IllegalArgumentException("No pair");
}
public static void main(String[] args) {
System.out.println(Arrays.toString(twoSum(new int[]{3,8,4},12)));
}
}
```

## Expected output

```text
[1, 2]
```

## Code explanation and dry run

i=0: need 9, store 3->0. i=1: need 4, store 8->1. i=2: need 8, find index 1 and return [1,2].

Store earlier values and their indices in seen. Before inserting x, look for target-x. Checking before insertion prevents using one position twice. The map contains exactly the processed prefix, so finding the complement proves a valid pair.

## Time and space complexity

Expected O(n) time and O(n) auxiliary space; hashing worst-case behavior depends on collisions.

## Edge cases and common mistakes

Test [3,3] with target 6, negative values and complements outside int range. This implementation throws if no pair exists.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
