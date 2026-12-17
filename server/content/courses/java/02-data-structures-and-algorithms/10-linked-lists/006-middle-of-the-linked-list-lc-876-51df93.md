---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-middle-of-the-linked-list-lc-876-51df93e8ac",
  "slug": "middle-of-the-linked-list-lc-876",
  "title": "Middle of the Linked List — LC 876",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 876,
  "sourceStartLine": 10290,
  "sourceEndLine": 10314,
  "sourceHeading": "Middle of the Linked List — LC 876"
}
---
### 10.7 Middle of the Linked List — LC 876

Use fast and slow pointers.
- Slow moves one node at a time.
- Fast moves two nodes at a time.
- When fast reaches the end, slow reaches the middle.
public ListNode middleNode(ListNode head) {

    ListNode slow = head;

    ListNode fast = head;


```java
    while (fast != null && fast.next != null) {

        slow = slow.next;

        fast = fast.next.next;
    }

    return slow;
}
```

For [1,2,3,4,5], the middle is 3.

For [1,2,3,4,5,6], this version returns the second middle: 4.

Time: O(n). Space: O(1).
