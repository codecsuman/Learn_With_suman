---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-reverse-linked-list-lc-206-d2d32ff5da",
  "slug": "reverse-linked-list-lc-206",
  "title": "Reverse Linked List — LC 206",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 206,
  "sourceStartLine": 10234,
  "sourceEndLine": 10289,
  "sourceHeading": "Reverse Linked List — LC 206"
}
---
### 10.6 Reverse Linked List — LC 206

Essential linked-list technique
Approach: Three pointers
public ListNode reverseList(ListNode head) {

    ListNode prev = null;

    ListNode current = head;


```java
    while (current != null) {

        // Save next node before changing the link
        ListNode next = current.next;

        // Reverse current node's link
        current.next = prev;

        // Move prev forward
        prev = current;

        // Move current forward
        current = next;
    }

    // New head is previous tail
    return prev;
}
```

Interactive pointer-by-pointer dry run
Reverse Linked List
Reversed portionnull
Remaining portion1 → 2 → 3 → 4
Save next, connect node 1 to prev, then advance both pointers.
ResetPreviousReverse next link
Why save the next node?

### If we do this:

current.next = prev;
before saving current.next, we lose the reference to the remaining original list.

Time: O(n). Space: O(1).
Recursive alternative
public ListNode reverseList(ListNode head) {


```java
    if (head == null || head.next == null) {

        return head;
    }

    ListNode newHead = reverseList(head.next);

    head.next.next = head;

    head.next = null;

    return newHead;
}
```

Time: O(n). Recursive space: O(n).
