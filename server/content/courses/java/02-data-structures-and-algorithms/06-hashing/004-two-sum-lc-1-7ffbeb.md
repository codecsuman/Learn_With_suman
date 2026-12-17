---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-two-sum-lc-1-7ffbebc044",
  "slug": "two-sum-lc-1",
  "title": "Two Sum — LC 1",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 1,
  "sourceStartLine": 7966,
  "sourceEndLine": 7980,
  "sourceHeading": "Two Sum — LC 1",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 6.4 Two Sum — LC 1

Already solved in Module 1.


### Core hashing pattern:


```java
int required = target - nums[i];

if (map.containsKey(required)) {

    return new int[]{map.get(required), i};
}

map.put(nums[i], i);
```

This pattern converts the problem from searching every pair to searching for one complementary value.

Time: O(n) average. Space: O(n).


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
