---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-linked-list-cycle-lc-141-07be5c7475",
  "slug": "linked-list-cycle-lc-141",
  "title": "Linked List Cycle — LC 141",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 141,
  "sourceStartLine": 10356,
  "sourceEndLine": 10404,
  "sourceHeading": "Linked List Cycle — LC 141"
}
---
### 10.9 Linked List Cycle — LC 141

A linked list contains a cycle if repeatedly following next references eventually brings us back to a previously visited node.
Approach 1: HashSet

```java
public boolean hasCycle(ListNode head) {

    Set<ListNode> visited = new HashSet<>();

    while (head != null) {

        if (!visited.add(head)) {

            return true;
        }

        head = head.next;
    }

    return false;
}
```

Time: O(n) average. Space: O(n).
Approach 2: Floyd&#x27;s cycle detection

```java
public boolean hasCycle(ListNode head) {

    ListNode slow = head;

    ListNode fast = head;

    while (fast != null && fast.next != null) {

        slow = slow.next;

        fast = fast.next.next;

        if (slow == fast) {

            return true;
        }
    }

    return false;
}
```

Interactive cycle detection
Floyd&#x27;s cycle detection
Steps: 0Searching
Slow advances one node, fast advances two.
ResetMove pointers
Time: O(n). Space: O(1).

Important: Compare node references using slow == fast, not their integer values.
