---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-tcs-nqt-find-the-armstrong-numbers-in-a-range-8d2a3a8661",
  "slug": "find-the-armstrong-numbers-in-a-range",
  "title": "Find the Armstrong numbers in a range",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

List nonnegative Armstrong numbers in an inclusive range: sum of each digit raised to the digit count equals the number.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** The shown direct arithmetic is already sufficient for bounded integers; precompute digit powers per digit-count to reduce repeated work.

**Chosen approach and correctness:** Count digits using the decimal representation, compute integer powers by multiplication and compare the exact long sum with n. Visit each range value once; long iteration avoids overflow at Integer.MAX_VALUE.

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

static boolean armstrong(int n){if(n<0)return false;String digits=Integer.toString(n);long sum=0;for(char c:digits.toCharArray()){long power=1;for(int i=0;i<digits.length();i++)power*=c-'0';sum+=power;}return sum==n;}
static List<Integer> armstrongRange(int low,int high){List<Integer> out=new ArrayList<>();for(long n=Math.max(0,low);n<=high;n++)if(armstrong((int)n))out.add((int)n);return out;}
public static void main(String[] args) {
System.out.println(armstrongRange(150,160));
}
}
```

## Expected output

```text
[153]
```

## Code explanation and dry run

153 has3 digits;1³+5³+3³=1+125+27=153. Other values150..160 fail.

Count digits using the decimal representation, compute integer powers by multiplication and compare the exact long sum with n. Visit each range value once; long iteration avoids overflow at Integer.MAX_VALUE.

## Time and space complexity

O(R*d²) time with this direct digit-power loop, O(d) transient storage plus output; d<=10 for int.

## Edge cases and common mistakes

Zero is Armstrong under the one-digit convention. A reversed range returns empty.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
