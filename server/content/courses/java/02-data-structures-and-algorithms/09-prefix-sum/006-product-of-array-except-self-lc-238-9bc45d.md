---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-product-of-array-except-self-lc-238-9bc45da50c",
  "slug": "product-of-array-except-self-lc-238",
  "title": "Product of Array Except Self — LC 238",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 238,
  "sourceStartLine": 9694,
  "sourceEndLine": 9727,
  "sourceHeading": "Product of Array Except Self — LC 238",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 9.6 Product of Array Except Self — LC 238

Instead of prefix sums, use prefix and suffix products.

```java
public int[] productExceptSelf(int[] nums) {

    int[] ans = new int[nums.length];

    int prefix = 1;

    for (int i = 0; i < nums.length; i++) {

        ans[i] = prefix;

        prefix *= nums[i];
    }

    int suffix = 1;

    for (int i = nums.length - 1; i >= 0; i--) {

        ans[i] *= suffix;

        suffix *= nums[i];
    }

    return ans;
}
```


| Position | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Original | 1 | 2 | 3 | 4 |
| Prefix | 1 | 1 | 2 | 6 |
| Suffix | 24 | 12 | 4 | 1 |
| Product | 24 | 12 | 8 | 6 |

This avoids division and works with zeros under the problem&#x27;s product constraints.

Time: O(n). Auxiliary space: O(1), excluding result.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return the product of all array elements except self without division; LC guarantees fit in 32-bit values.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Multiply all other positions independently: O(n²) time.

**Chosen approach and correctness:** Store the product strictly to the left at each output position, then multiply by the product strictly to its right. Their combination excludes the current position and naturally handles zeros.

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

static int[] productExceptSelf(int[] a){int[] out=new int[a.length];int prefix=1;for(int i=0;i<a.length;i++){out[i]=prefix;prefix*=a[i];}int suffix=1;for(int i=a.length-1;i>=0;i--){out[i]*=suffix;suffix*=a[i];}return out;}
public static void main(String[] args) {
System.out.println(Arrays.toString(productExceptSelf(new int[]{1,2,3,4})));
}
}
```

## Expected output

```text
[24, 12, 8, 6]
```

## Code explanation and dry run

Left products [1,1,2,6]; right accumulations at i3=1,i2=4,i1=12,i0=24 yield [24,12,8,6].

Store the product strictly to the left at each output position, then multiply by the product strictly to its right. Their combination excludes the current position and naturally handles zeros.

## Time and space complexity

O(n) time, O(1) auxiliary space excluding the required output array.

## Edge cases and common mistakes

Test one zero, two zeros and negative values. An adapted large-value problem needs long/BigInteger.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
