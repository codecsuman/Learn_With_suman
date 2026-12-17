---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-copy-list-with-random-pointer-lc-138-42c86daf0b",
  "slug": "copy-list-with-random-pointer-lc-138",
  "title": "Copy List with Random Pointer — LC 138",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 138,
  "sourceStartLine": 10775,
  "sourceEndLine": 10893,
  "sourceHeading": "Copy List with Random Pointer — LC 138"
}
---
### 10.17 Copy List with Random Pointer — LC 138


### Each node contains:

- An integer value.
- A next reference.
- A random reference that may point to any node in the original list or null.
We need to create a deep copy.
Node structure

```java
class Node {

    int val;

    Node next;

    Node random;

    Node(int val) {

        this.val = val;
    }
}
```

Approach 1: HashMap

```java
public Node copyRandomList(Node head) {

    Map<Node, Node> map = new HashMap<>();

    Node current = head;

    // Create a separate copy of every node
    while (current != null) {

        map.put(current, new Node(current.val));

        current = current.next;
    }

    current = head;

    // Connect copied next and random references
    while (current != null) {

        Node copy = map.get(current);

        copy.next = map.get(current.next);

        copy.random = map.get(current.random);

        current = current.next;
    }

    return map.get(head);
}
```

Time: O(n) average. Space: O(n) auxiliary.
Approach 2: Interleaving — O(1) auxiliary space
Insert every copied node immediately after its original.
OriginalA
B
C
↓ Insert every copy after its original
A
A′
B
B′
C
C′
↓ Assign random references and separate lists
OriginalA → B → C
CopiedA′ → B′ → C′

```java
public Node copyRandomList(Node head) {

    if (head == null) return null;

    Node current = head;

    // Step 1: Interleave copied nodes
    while (current != null) {

        Node copy = new Node(current.val);

        copy.next = current.next;

        current.next = copy;

        current = copy.next;
    }

    // Step 2: Assign random references
    current = head;

    while (current != null) {

        if (current.random != null) {

            current.next.random = current.random.next;
        }

        current = current.next.next;
    }

    // Step 3: Separate original and copied lists
    Node copyHead = head.next;

    current = head;

    while (current != null) {

        Node copy = current.next;

        current.next = copy.next;

        copy.next = current.next == null
            ? null
            : current.next.next;

        current = current.next;
    }

    return copyHead;
}
```

Time: O(n). Auxiliary space: O(1), excluding copied nodes.
