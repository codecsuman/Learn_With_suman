---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-serialize-and-deserialize-binary-tree-lc-297-35a5032faa",
  "slug": "serialize-and-deserialize-binary-tree-lc-297",
  "title": "Serialize and Deserialize Binary Tree — LC 297",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 297,
  "sourceStartLine": 13196,
  "sourceEndLine": 13249,
  "sourceHeading": "Serialize and Deserialize Binary Tree — LC 297",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 13.20 Serialize and Deserialize Binary Tree — LC 297

Use preorder with explicit null markers to preserve the entire tree structure.

```java
class Codec {

    public String serialize(TreeNode root) {

        StringBuilder sb = new StringBuilder();

        encode(root, sb);

        return sb.toString();
    }

    void encode(TreeNode node, StringBuilder sb) {

        if (node == null) {

            sb.append("#,");

            return;
        }

        sb.append(node.val).append(',');

        encode(node.left, sb);
        encode(node.right, sb);
    }

    public TreeNode deserialize(String data) {

        Queue<String> q =
            new ArrayDeque<>(Arrays.asList(data.split(",")));

        return decode(q);
    }

    TreeNode decode(Queue<String> q) {

        String token = q.remove();

        if (token.equals("#")) return null;

        TreeNode root =
            new TreeNode(Integer.parseInt(token));

        root.left = decode(q);
        root.right = decode(q);

        return root;
    }
}
```


### Serialization example:

1,2,#,#,3,#,#,
Time: O(n) under bounded-size integer values. Space: O(n), including serialized data and parsing.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Serialize and deserialize a binary tree preserving its shape.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Level-order with null markers is also linear; a traversal without null markers cannot uniquely reconstruct arbitrary trees.

**Chosen approach and correctness:** Preorder emits a value followed by the left and right subtree; # marks null. The same grammar lets a parser reconstruct exactly one tree, even when values repeat.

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

static class Codec {
    public String serialize(TreeNode root){StringBuilder out=new StringBuilder();write(root,out);return out.toString();}
    void write(TreeNode node,StringBuilder out){if(node==null){out.append("#,");return;}out.append(node.val).append(',');write(node.left,out);write(node.right,out);}
    public TreeNode deserialize(String data){Deque<String> tokens=new ArrayDeque<>(Arrays.asList(data.split(",")));TreeNode root=read(tokens);if(!tokens.isEmpty())throw new IllegalArgumentException("Extra tokens");return root;}
    TreeNode read(Deque<String> tokens){if(tokens.isEmpty())throw new IllegalArgumentException("Missing token");String value=tokens.remove();if(value.equals("#"))return null;TreeNode node=new TreeNode(Integer.parseInt(value));node.left=read(tokens);node.right=read(tokens);return node;}
}
public static void main(String[] args) {
TreeNode r=new TreeNode(1);r.right=new TreeNode(2);Codec c=new Codec();String s=c.serialize(r);System.out.println(s);System.out.println(c.serialize(c.deserialize(s)).equals(s));
}
}
```

## Expected output

```text
1,#,2,#,#,
true
```

## Code explanation and dry run

1 emits1, null-left emits#, right2 emits2 then#,#. Parsing consumes those tokens in identical recursive order.

Preorder emits a value followed by the left and right subtree; # marks null. The same grammar lets a parser reconstruct exactly one tree, even when values repeat.

## Time and space complexity

O(n) time and O(n) serialized/token storage, plus O(h) recursion space.

## Edge cases and common mistakes

Empty tree serializes #,. Deep skew can overflow recursion. Malformed/truncated data is rejected.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
