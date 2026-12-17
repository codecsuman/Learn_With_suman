---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-odd-even-linked-list-lc-328-d3e33d8682",
  "slug": "odd-even-linked-list-lc-328",
  "title": "Odd Even Linked List — LC 328",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 328,
  "sourceStartLine": 10665,
  "sourceEndLine": 10702,
  "sourceHeading": "Odd Even Linked List — LC 328"
}
---
### 10.15 Odd Even Linked List — LC 328

Group nodes based on their original positions: odd-indexed nodes first, followed by even-indexed nodes, using 1-based positions.

This is not about odd and even node values.
public ListNode oddEvenList(ListNode head) {


```java
    if (head == null) return null;

    ListNode odd = head;

    ListNode even = head.next;

    ListNode evenHead = even;

    while (even != null && even.next != null) {

        odd.next = even.next;

        odd = odd.next;

        even.next = odd.next;

        even = even.next;
    }

    odd.next = evenHead;

    return head;
}
```

Input: [1,2,3,4,5].

Odd positions: [1,3,5].

Even positions: [2,4].

Output: [1,3,5,2,4].

Time: O(n). Space: O(1).
