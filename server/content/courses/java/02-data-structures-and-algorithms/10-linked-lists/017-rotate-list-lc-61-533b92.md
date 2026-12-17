---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-rotate-list-lc-61-533b927e58",
  "slug": "rotate-list-lc-61",
  "title": "Rotate List — LC 61",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 61,
  "sourceStartLine": 10894,
  "sourceEndLine": 10943,
  "sourceHeading": "Rotate List — LC 61"
}
---
### 10.18 Rotate List — LC 61

Rotate a linked list to the right by k positions.
Approach

### 1. Find the length and tail.


### 2. Reduce k using modulo.


### 3. Temporarily connect the tail to head.


### 4. Find the new tail.


### 5. Break the cycle.

public ListNode rotateRight(ListNode head, int k) {


```java
    if (head == null || head.next == null || k == 0) {

        return head;
    }

    int length = 1;

    ListNode tail = head;

    while (tail.next != null) {

        tail = tail.next;

        length++;
    }

    k %= length;

    if (k == 0) return head;

    tail.next = head;

    ListNode newTail = head;

    for (int i = 1; i < length - k; i++) {

        newTail = newTail.next;
    }

    ListNode newHead = newTail.next;

    newTail.next = null;

    return newHead;
}
```

Input: [1,2,3,4,5], k = 2.

Output: [4,5,1,2,3].

Time: O(n). Space: O(1).
