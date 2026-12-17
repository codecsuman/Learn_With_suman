---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-remove-nth-node-from-end-lc-19-2e91d26d34",
  "slug": "remove-nth-node-from-end-lc-19",
  "title": "Remove Nth Node From End — LC 19",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 19,
  "sourceStartLine": 10557,
  "sourceEndLine": 10603,
  "sourceHeading": "Remove Nth Node From End — LC 19"
}
---
### 10.13 Remove Nth Node From End — LC 19

This is a linked-list problem that you have already practiced.
Why use two pointers?
If the fast pointer is n steps ahead of slow, then when fast reaches the last node, slow will be positioned immediately before the node to delete.
public ListNode removeNthFromEnd(ListNode head, int n) {


```java
    // Dummy handles deleting the original head
    ListNode dummy = new ListNode(0, head);

    ListNode fast = dummy;

    ListNode slow = dummy;

    // Maintain a gap of n nodes
    for (int i = 0; i < n; i++) {

        fast = fast.next;
    }

    // Move both pointers
    while (fast.next != null) {

        fast = fast.next;

        slow = slow.next;
    }

    // Skip the target node
    slow.next = slow.next.next;

    return dummy.next;
}
```

Assumes n is valid, as guaranteed by the problem.

### Dry run

Input: 1 → 2 → 3 → 4 → 5, n = 2.

| Step | Slow | Fast |
| --- | --- | --- |
| Start with gap | Dummy | 2 |
| Move both | 1 | 3 |
| Move both | 2 | 4 |
| Move both | 3 | 5 |

Now slow points to 3.
slow.next = slow.next.next;
Node 3 now points directly to 5, bypassing node 4.

Output: 1 → 2 → 3 → 5.

Time: O(n) list length. Space: O(1).
