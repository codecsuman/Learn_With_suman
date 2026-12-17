---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-6-middle-of-the-linked-list-lc-876",
  "slug": "10-6-middle-of-the-linked-list-lc-876",
  "title": "10.6 Middle of the Linked List — LC 876",
  "order": 29,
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
## 10.6 Middle of the Linked List — LC 876

Use slow and fast pointers.

```java
class Solution {

    public ListNode middleNode(ListNode head) {

        ListNode slow = head;
        ListNode fast = head;

        while (fast != null && fast.next != null) {

            slow = slow.next;

            fast = fast.next.next;
        }

        return slow;
    }
}
```

The slow pointer moves one step while the fast pointer moves two steps.

For an even-length list, this returns the second middle node.
