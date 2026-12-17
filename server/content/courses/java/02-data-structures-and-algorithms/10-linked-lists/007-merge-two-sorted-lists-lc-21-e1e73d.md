---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-merge-two-sorted-lists-lc-21-e1e73d1a75",
  "slug": "merge-two-sorted-lists-lc-21",
  "title": "Merge Two Sorted Lists — LC 21",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 21,
  "sourceStartLine": 10315,
  "sourceEndLine": 10355,
  "sourceHeading": "Merge Two Sorted Lists — LC 21"
}
---
### 10.8 Merge Two Sorted Lists — LC 21

Merge two sorted linked lists into a single sorted list.
public ListNode mergeTwoLists(ListNode list1,
                              ListNode list2) {


```java
    // Dummy node simplifies head management
    ListNode dummy = new ListNode(0);

    ListNode tail = dummy;

    while (list1 != null && list2 != null) {

        if (list1.val <= list2.val) {

            tail.next = list1;

            list1 = list1.next;

        } else {

            tail.next = list2;

            list2 = list2.next;
        }

        tail = tail.next;
    }

    // Attach remaining chain
    tail.next = list1 != null ? list1 : list2;

    return dummy.next;
}
```


### Input:

list1: 1 → 2 → 4
list2: 1 → 3 → 4
Output: 1 → 1 → 2 → 3 → 4 → 4.
Why use a dummy node?
It gives us a temporary starting point, avoiding special logic for inserting the first actual node.

Time: O(n+m). Space: O(1).
