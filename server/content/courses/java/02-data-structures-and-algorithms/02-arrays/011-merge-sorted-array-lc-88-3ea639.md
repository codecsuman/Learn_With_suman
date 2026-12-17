---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-merge-sorted-array-lc-88-3ea639c2c7",
  "slug": "merge-sorted-array-lc-88",
  "title": "Merge Sorted Array — LC 88",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Easy",
  "leetcode": 88,
  "difficulty": "easy",
  "sourceStartLine": 5392,
  "sourceEndLine": 5418,
  "sourceHeading": "Merge Sorted Array — LC 88",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 2.11 Merge Sorted Array — LC 88

Approach: Merge from the end to avoid overwriting unprocessed elements.
public void merge(int[] nums1, int m,

```java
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


### Input:

nums1 = [1,2,3,0,0,0]
nums2 = [2,5,6]
Output: [1,2,2,3,5,6]

Time: O(m+n). Space: O(1).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Merge sorted arrays nums1[0..m) and nums2[0..n) into nums1, which has m+n capacity.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Copy meaningful values to a buffer, merge and copy back: O(m+n) extra space.

**Chosen approach and correctness:** Write from the right so unread values in nums1 are not overwritten. i and j track the last unread values, while k tracks the last free destination.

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

static void merge(int[] a,int m,int[] b,int n) {
    int i=m-1,j=n-1,k=m+n-1;
    while(j>=0){if(i>=0 && a[i]>b[j])a[k--]=a[i--];else a[k--]=b[j--];}
}
public static void main(String[] args) {
int[] a={1,4,0,0};merge(a,2,new int[]{2,3},2);System.out.println(Arrays.toString(a));
}
}
```

## Expected output

```text
[1, 2, 3, 4]
```

## Code explanation and dry run

Compare4,3 -> write4 at3. Compare1,3 -> write3 at2. Compare1,2 -> write2 at1. Leading1 stays.

Write from the right so unread values in nums1 are not overwritten. i and j track the last unread values, while k tracks the last free destination.

## Time and space complexity

O(m+n) time, O(1) extra space.

## Edge cases and common mistakes

Test m=0, n=0 and equal elements. The zero-filled capacity is not part of the initial sorted data.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
