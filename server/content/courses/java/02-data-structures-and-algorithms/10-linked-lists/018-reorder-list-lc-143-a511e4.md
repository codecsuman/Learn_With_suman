---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-reorder-list-lc-143-a511e406df",
  "slug": "reorder-list-lc-143",
  "title": "Reorder List — LC 143",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 143,
  "sourceStartLine": 10944,
  "sourceEndLine": 11016,
  "sourceHeading": "Reorder List — LC 143"
}
---
### 10.19 Reorder List — LC 143

Rearrange nodes in alternating order from the beginning and end.

Input: 1 → 2 → 3 → 4 → 5

Output: 1 → 5 → 2 → 4 → 3.
Three main operations

### 1. Find the middle.


### 2. Reverse the second half.


### 3. Interleave the two halves.


```java
public void reorderList(ListNode head) {

    if (head == null || head.next == null) return;

    ListNode slow = head;
    ListNode fast = head;

    while (fast.next != null &&
           fast.next.next != null) {

        slow = slow.next;

        fast = fast.next.next;
    }

    ListNode second = slow.next;

    slow.next = null;

    // Reverse second half
    ListNode prev = null;

    while (second != null) {

        ListNode next = second.next;

        second.next = prev;

        prev = second;

        second = next;
    }

    ListNode first = head;

    second = prev;

    // Merge alternately
    while (second != null) {

        ListNode next1 = first.next;
        ListNode next2 = second.next;

        first.next = second;

        second.next = next1;

        first = next1;

        second = next2;
    }
}
```

Step 1 — split1 → 2 → 3

### 4 → 5

Step 2 — reverse second half1 → 2 → 3

### 5 → 4

↓ Merge alternately
1
5
2
4
3
Time: O(n). Space: O(1).
