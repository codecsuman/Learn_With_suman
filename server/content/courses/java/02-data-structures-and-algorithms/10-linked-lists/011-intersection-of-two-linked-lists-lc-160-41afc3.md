---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-intersection-of-two-linked-lists-lc-160-41afc3a53b",
  "slug": "intersection-of-two-linked-lists-lc-160",
  "title": "Intersection of Two Linked Lists — LC 160",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 160,
  "sourceStartLine": 10532,
  "sourceEndLine": 10556,
  "sourceHeading": "Intersection of Two Linked Lists — LC 160"
}
---
### 10.12 Intersection of Two Linked Lists — LC 160

Find the node at which two acyclic lists share the same reference.
Both lists must point to the same node object, not merely nodes containing equal values.
public ListNode getIntersectionNode(ListNode headA,
                                    ListNode headB) {

    ListNode a = headA;

    ListNode b = headB;


```java
    while (a != b) {

        a = a == null ? headB : a.next;

        b = b == null ? headA : b.next;
    }

    return a;
}
```

Why switch heads?
Each pointer eventually traverses the combined lengths of both lists. This cancels the effect of any difference in their original lengths.

If the lists never intersect, both pointers eventually become null at the same iteration.

Time: O(n+m). Space: O(1).
