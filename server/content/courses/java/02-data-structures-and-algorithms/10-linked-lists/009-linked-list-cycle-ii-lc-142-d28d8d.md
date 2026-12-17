---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-linked-list-cycle-ii-lc-142-d28d8d2eaa",
  "slug": "linked-list-cycle-ii-lc-142",
  "title": "Linked List Cycle II — LC 142",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 142,
  "sourceStartLine": 10405,
  "sourceEndLine": 10454,
  "sourceHeading": "Linked List Cycle II — LC 142"
}
---
### 10.10 Linked List Cycle II — LC 142

Find the node where the cycle begins.
Approach

### 1. Use fast and slow pointers to detect a meeting point.


### 2. Move one pointer back to head.


### 3. Move both pointers one node at a time.


### 4. Their next meeting point is the cycle entry.

public ListNode detectCycle(ListNode head) {

    ListNode slow = head;

    ListNode fast = head;


```java
    while (fast != null && fast.next != null) {

        slow = slow.next;

        fast = fast.next.next;

        if (slow == fast) {

            ListNode entry = head;

            while (entry != slow) {

                entry = entry.next;

                slow = slow.next;
            }

            return entry;
        }
    }

    return null;
}
```

Mathematical understanding

### Let:

- a = distance from head to cycle entry.
- b = distance from cycle entry to meeting point along the cycle.
- L = cycle length.
At the meeting point, the fast pointer has travelled twice as far as the slow pointer.


### The distance travelled by slow is a multiple of L, so:


```text
\[
a+b= kL
\]
```

After advancing both pointers another a steps, they meet at the cycle entry.

Time: O(n). Space: O(1).
