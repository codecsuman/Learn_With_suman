---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-search-in-rotated-sorted-array-lc-33-0494aab58f",
  "slug": "search-in-rotated-sorted-array-lc-33",
  "title": "Search in Rotated Sorted Array — LC 33",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 33,
  "sourceStartLine": 7289,
  "sourceEndLine": 7337,
  "sourceHeading": "Search in Rotated Sorted Array — LC 33",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 5.6 Search in Rotated Sorted Array — LC 33

At least one half of the current search range is sorted when the original array contains distinct elements.

```java
public int search(int[] nums, int target) {

    int l = 0;
    int r = nums.length - 1;

    while (l <= r) {

        int m = l + (r - l) / 2;

        if (nums[m] == target) {

            return m;
        }

        if (nums[l] <= nums[m]) {

            // Left side is sorted
            if (nums[l] <= target &&
                target < nums[m]) {

                r = m - 1;

            } else {

                l = m + 1;
            }

        } else {

            // Right side is sorted
            if (nums[m] < target &&
                target <= nums[r]) {

                l = m + 1;

            } else {

                r = m - 1;
            }
        }
    }

    return -1;
}
```

Example: [4,5,6,7,0,1,2], target = 0.
The left portion is sorted, but the target lies outside its value range. Search the right portion.
Time: O(log n). Space: O(1).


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
