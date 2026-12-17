---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-7-linked-list-cycle-lc-141",
  "slug": "10-7-linked-list-cycle-lc-141",
  "title": "10.7 Linked List Cycle — LC 141",
  "order": 30,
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
## 10.7 Linked List Cycle — LC 141

Use Floyd's Cycle Detection Algorithm.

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

Time O(n), space O(1).
