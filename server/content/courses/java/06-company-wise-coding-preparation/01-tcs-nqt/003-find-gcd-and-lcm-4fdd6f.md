---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-tcs-nqt-find-gcd-and-lcm-4fdd6fc403",
  "slug": "find-gcd-and-lcm",
  "title": "Find GCD and LCM",
  "order": 3,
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

Return nonnegative GCD and LCM for two int inputs, defining lcm(0,x)=0.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Scan every integer up to the smaller magnitude for the greatest shared divisor: linear time.

**Chosen approach and correctness:** Euclid replaces (a,b) with (b,a%b) until b=0; common divisors are unchanged. Compute lcm as abs(a)/gcd*abs(b), dividing before multiplying. Widen before abs to support Integer.MIN_VALUE.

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

static long gcd(long a,long b){a=Math.abs(a);b=Math.abs(b);while(b!=0){long r=a%b;a=b;b=r;}return a;}
static long[] gcdLcm(int a,int b){long x=Math.abs((long)a),y=Math.abs((long)b),g=gcd(x,y);return new long[]{g,x==0||y==0?0:(x/g)*y};}
public static void main(String[] args) {
System.out.println(Arrays.toString(gcdLcm(18,24)));
}
}
```

## Expected output

```text
[6, 72]
```

## Code explanation and dry run

gcd(18,24)->(24,18)->(18,6)->(6,0)=6. lcm=(18/6)*24=72.

Euclid replaces (a,b) with (b,a%b) until b=0; common divisors are unchanged. Compute lcm as abs(a)/gcd*abs(b), dividing before multiplying. Widen before abs to support Integer.MIN_VALUE.

## Time and space complexity

O(log min(|a|,|b|)) time, O(1) space.

## Edge cases and common mistakes

The helper is used with int magnitudes, not Long.MIN_VALUE. gcd(0,0)=0 by this convention.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
