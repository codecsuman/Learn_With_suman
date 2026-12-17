---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-8-remove-nth-node-from-end-lc-19",
  "slug": "10-8-remove-nth-node-from-end-lc-19",
  "title": "10.8 Remove Nth Node From End — LC 19",
  "order": 31,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Linked Lists",
  "difficulty": "intermediate"
}
---
## 10.8 Remove Nth Node From End — LC 19

```java
class Solution {

    public ListNode removeNthFromEnd(
        ListNode head, int n
    ) {

        // Dummy handles deletion of head
        ListNode dummy = new ListNode(0);

        dummy.next = head;

        ListNode fast = dummy;

        ListNode slow = dummy;

        // Create a gap of n nodes
        for (int i = 0; i < n; i++) {

            fast = fast.next;
        }

        // Move both pointers
        while (fast.next != null) {

            fast = fast.next;

            slow = slow.next;
        }

        // Skip target node
        slow.next = slow.next.next;

        return dummy.next;
    }
}
```

Assumes `n` is valid.

Time O(n), space O(1).
