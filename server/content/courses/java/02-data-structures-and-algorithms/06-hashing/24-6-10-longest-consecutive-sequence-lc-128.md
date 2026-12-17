---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-10-longest-consecutive-sequence-lc-128",
  "slug": "6-10-longest-consecutive-sequence-lc-128",
  "title": "6.10 Longest Consecutive Sequence — LC 128",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "intermediate",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 6.10 Longest Consecutive Sequence — LC 128

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/longest-consecutive-sequence/)

### Problem statement

Find the length of the longest sequence of consecutive integers in an unsorted array.

```text
Input: [100,4,200,1,3,2]
Output: 4
```

The longest sequence is `[1,2,3,4]`.

### Key observation

Start counting only when the previous number does not exist.

```java
!set.contains(num - 1)
```

This prevents recounting the same sequence many times.

### Java solution

```java
import java.util.*;

class Solution {

    public int longestConsecutive(int[] nums) {

        HashSet<Integer> set = new HashSet<>();

        for (int num : nums) {
            set.add(num);
        }

        int longest = 0;

        for (int num : set) {

            // Check whether this starts a sequence
            if (num == Integer.MIN_VALUE ||
                !set.contains(num - 1)) {

                int current = num;
                int count = 1;

                while (current != Integer.MAX_VALUE &&
                       set.contains(current + 1)) {

                    current++;
                    count++;
                }

                longest = Math.max(longest, count);
            }
        }

        return longest;
    }
}
```

### Dry run

| Number | Previous exists? | Action |
|---:|---|---|
| 100 | No | Length 1 |
| 4 | Yes | Skip |
| 200 | No | Length 1 |
| 1 | No | Count 1,2,3,4 |
| 3 | Yes | Skip |
| 2 | Yes | Skip |

### Why is the nested loop O(n)?

Each unique number belongs to one consecutive sequence, and each sequence is expanded once from its starting element.

### Complexity

- Time — O(n)
- Space — O(n)


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the length of the longest run of consecutive integer values, ignoring duplicates and original order.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort and scan distinct neighbors: O(n log n) time.

**Chosen approach and correctness:** Put distinct values in a set. Expand only values with no predecessor, so each run is counted once. Guard integer bounds before subtracting or adding.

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

static int longestConsecutive(int[] a) {
    Set<Integer> set=new HashSet<>(); for(int x:a)set.add(x); int best=0;
    for(int x:set) if(x==Integer.MIN_VALUE || !set.contains(x-1)) {
        int value=x,length=1;
        while(value!=Integer.MAX_VALUE && set.contains(value+1)){value++;length++;}
        best=Math.max(best,length);
    }
    return best;
}
public static void main(String[] args) {
System.out.println(longestConsecutive(new int[]{8,2,1,3,2}));
}
}
```

## Expected output

```text
3
```

## Code explanation and dry run

Set {1,2,3,8}. Start1 expands to3, length3. 2 and3 have predecessors and skip. Start8 has length1.

Put distinct values in a set. Expand only values with no predecessor, so each run is counted once. Guard integer bounds before subtracting or adding.

## Time and space complexity

Expected O(n) time, O(n) space.

## Edge cases and common mistakes

Test empty input, duplicates and MIN_VALUE/MAX_VALUE. Guarding overflow prevents unrelated extremes joining.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
