---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-17-product-of-array-except-self-lc-238",
  "slug": "17-product-of-array-except-self-lc-238",
  "title": "17. Product of Array Except Self — LC 238",
  "order": 45,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Medium",
  "difficulty": "medium",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 17. Product of Array Except Self — LC 238

[Practice on LeetCode](https://leetcode.com/problems/product-of-array-except-self/)

```text
Input: [1,2,3,4]
Output: [24,12,8,6]
```

### Approach — Prefix and suffix products

For every position:

\[
answer[i]=leftProduct \times rightProduct
\]

```java
public int[] productExceptSelf(int[] nums) {

    int n = nums.length;

    int[] result = new int[n];

    int prefix = 1;

    // Store products to the left
    for (int i = 0; i < n; i++) {

        result[i] = prefix;

        prefix *= nums[i];
    }

    int suffix = 1;

    // Multiply by products to the right
    for (int i = n - 1; i >= 0; i--) {

        result[i] *= suffix;

        suffix *= nums[i];
    }

    return result;
}
```

### Dry run

| Index | Left product | Right product | Answer |
|---:|---:|---:|---:|
| 0 | 1 | 24 | 24 |
| 1 | 1 | 12 | 12 |
| 2 | 2 | 4 | 8 |
| 3 | 6 | 1 | 6 |

**Time:** O(n)

**Auxiliary space excluding output:** O(1)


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
