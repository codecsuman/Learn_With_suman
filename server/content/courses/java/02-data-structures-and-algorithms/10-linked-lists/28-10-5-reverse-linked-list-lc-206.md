---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-5-reverse-linked-list-lc-206",
  "slug": "10-5-reverse-linked-list-lc-206",
  "title": "10.5 Reverse Linked List — LC 206",
  "order": 28,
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
## 10.5 Reverse Linked List — LC 206

### Problem

```text
Input:  1 → 2 → 3 → 4 → 5
Output: 5 → 4 → 3 → 2 → 1
```

### Java solution

```java
class Solution {

    public ListNode reverseList(ListNode head) {

        ListNode prev = null;

        ListNode current = head;

        while (current != null) {

            // Save next node before changing link
            ListNode next = current.next;

            // Reverse current connection
            current.next = prev;

            // Move previous forward
            prev = current;

            // Move current forward
            current = next;
        }

        return prev;
    }
}
```

### Dry run

| Iteration | Previous | Current | Saved next |
|---|---|---|---|
| Start | null | 1 | — |
| 1 | 1 | 2 | 2 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 4 | 4 |
| 4 | 4 | 5 | 5 |
| 5 | 5 | null | null |

Time O(n), space O(1).

**Most important concept:** Save the next reference before reversing the current connection.
