---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-16-median-of-two-sorted-arrays-lc-4",
  "slug": "5-16-median-of-two-sorted-arrays-lc-4",
  "title": "5.16 Median of Two Sorted Arrays — LC 4",
  "order": 33,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "advanced",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 5.16 Median of Two Sorted Arrays — LC 4

**Difficulty:** Hard

[Practice on LeetCode](https://leetcode.com/problems/median-of-two-sorted-arrays/)

### Problem statement

Find the median of two sorted arrays efficiently.

```text
Input: nums1 = [1,3]
       nums2 = [2]

Output: 2.0
```

```text
Input: nums1 = [1,2]
       nums2 = [3,4]

Output: 2.5
```

### Approach comparison

| Approach | Time | Space |
|---|---|---|
| Merge and find median | O(m+n) | O(m+n) |
| Two pointers until middle | O(m+n) | O(1) |
| Binary Search partition | O(log(min(m,n)+1)) | O(1) |

### Optimal approach

Perform Binary Search on the smaller array and divide both arrays into left and right partitions.

A valid partition satisfies

\[
left1 \leq right2
\]

\[
left2 \leq right1
\]

### Java solution

```java
class Solution {

    public double findMedianSortedArrays(
            int[] nums1, int[] nums2) {

        // Always search the smaller array
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1);
        }

        int m = nums1.length;
        int n = nums2.length;

        int low = 0;
        int high = m;

        while (low <= high) {

            int cut1 = low + (high - low) / 2;
            int cut2 = (m + n + 1) / 2 - cut1;

            int left1 = cut1 == 0
                    ? Integer.MIN_VALUE
                    : nums1[cut1 - 1];

            int right1 = cut1 == m
                    ? Integer.MAX_VALUE
                    : nums1[cut1];

            int left2 = cut2 == 0
                    ? Integer.MIN_VALUE
                    : nums2[cut2 - 1];

            int right2 = cut2 == n
                    ? Integer.MAX_VALUE
                    : nums2[cut2];

            // Valid partition
            if (left1 <= right2 && left2 <= right1) {

                // Even number of elements
                if ((m + n) % 2 == 0) {

                    return ((long) Math.max(left1, left2)
                            + Math.min(right1, right2)) / 2.0;
                }

                // Odd number of elements
                return Math.max(left1, left2);

            } else if (left1 > right2) {

                high = cut1 - 1;

            } else {

                low = cut1 + 1;
            }
        }

        throw new IllegalArgumentException();
    }
}
```

### Dry run

```text
nums1 = [1,3]
nums2 = [2,4]
```

| Variable | Value |
|---|---:|
| cut1 | 1 |
| cut2 | 1 |
| left1 | 1 |
| right1 | 3 |
| left2 | 2 |
| right2 | 4 |

Both partition conditions are satisfied.

\[
Median=\frac{\max(1,2)+\min(3,4)}{2}
\]

\[
Median=\frac{2+3}{2}=2.5
\]

### Complexity

- Time — O(log(min(m,n)+1))
- Space — O(1)


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the median of two sorted arrays in logarithmic time; at least one is nonempty.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Merge in O(m+n) time; keeping only the middle values uses constant extra space.

**Chosen approach and correctness:** Binary-search a partition in the shorter array. The left half contains half the combined elements. A partition is valid when both left maxima are <= the opposite right minima.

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

static double findMedianSortedArrays(int[] a,int[] b){if(a.length>b.length)return findMedianSortedArrays(b,a);int m=a.length,n=b.length;if(m+n==0)throw new IllegalArgumentException();int low=0,high=m;while(low<=high){int i=(low+high)/2,j=(m+n+1)/2-i;int al=i==0?Integer.MIN_VALUE:a[i-1],ar=i==m?Integer.MAX_VALUE:a[i],bl=j==0?Integer.MIN_VALUE:b[j-1],br=j==n?Integer.MAX_VALUE:b[j];if(al<=br&&bl<=ar){if((m+n)%2==1)return Math.max(al,bl);return ((long)Math.max(al,bl)+Math.min(ar,br))/2.0;}if(al>br)high=i-1;else low=i+1;}throw new IllegalArgumentException("Sorted arrays required");}
public static void main(String[] args) {
System.out.println(findMedianSortedArrays(new int[]{1,3},new int[]{2,4}));
}
}
```

## Expected output

```text
2.5
```

## Code explanation and dry run

Partition i1,j1: left max2, right min3; valid -> average2.5.

Binary-search a partition in the shorter array. The left half contains half the combined elements. A partition is valid when both left maxima are <= the opposite right minima.

## Time and space complexity

O(log(min(m,n)+1)) time and O(1) extra space.

## Edge cases and common mistakes

The arrays must already be sorted. Test one empty array, odd total and extreme int values; cast before averaging avoids overflow.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
