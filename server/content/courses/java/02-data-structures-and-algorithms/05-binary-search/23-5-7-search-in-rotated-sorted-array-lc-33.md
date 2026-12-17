---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-7-search-in-rotated-sorted-array-lc-33",
  "slug": "5-7-search-in-rotated-sorted-array-lc-33",
  "title": "5.7 Search in Rotated Sorted Array — LC 33",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "intermediate",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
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


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Search a rotated strictly increasing array without duplicates; return index or -1.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Linear search costs O(n) time.

**Chosen approach and correctness:** One half around mid is always sorted. Check whether target belongs to that sorted interval and discard the opposite half; otherwise discard the sorted half.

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

static int search(int[] a,int target){int low=0,high=a.length-1;while(low<=high){int mid=low+(high-low)/2;if(a[mid]==target)return mid;if(a[low]<=a[mid]){if(a[low]<=target && target<a[mid])high=mid-1;else low=mid+1;}else{if(a[mid]<target && target<=a[high])low=mid+1;else high=mid-1;}}return -1;}
public static void main(String[] args) {
System.out.println(search(new int[]{4,5,6,1,2,3},2));
}
}
```

## Expected output

```text
4
```

## Code explanation and dry run

mid2 value6, left sorted but2 outside -> low3. mid4 value2 -> return4.

One half around mid is always sorted. Check whether target belongs to that sorted interval and discard the opposite half; otherwise discard the sorted half.

## Time and space complexity

O(log n) time and O(1) space.

## Edge cases and common mistakes

Duplicates break the strict-half decision and need a different variant. Test unrotated and one-element arrays.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
