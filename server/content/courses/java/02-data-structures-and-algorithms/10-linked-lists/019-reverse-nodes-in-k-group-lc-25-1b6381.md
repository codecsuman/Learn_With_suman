---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-reverse-nodes-in-k-group-lc-25-1b6381abda",
  "slug": "reverse-nodes-in-k-group-lc-25",
  "title": "Reverse Nodes in k-Group — LC 25",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 25,
  "sourceStartLine": 11017,
  "sourceEndLine": 11093,
  "sourceHeading": "Reverse Nodes in k-Group — LC 25"
}
---
### 10.20 Reverse Nodes in k-Group — LC 25

Hard linked-list problem
Reverse exactly k consecutive nodes at a time. Leave a final group unchanged if it contains fewer than k nodes.
public ListNode reverseKGroup(ListNode head, int k) {

    ListNode dummy = new ListNode(0, head);

    ListNode groupPrev = dummy;


```java
    while (true) {

        // Find kth node of current group
        ListNode kth = getKth(groupPrev, k);

        if (kth == null) break;

        ListNode groupNext = kth.next;

        // Reverse only this group
        ListNode prev = groupNext;

        ListNode current = groupPrev.next;

        while (current != groupNext) {

            ListNode next = current.next;

            current.next = prev;

            prev = current;

            current = next;
        }

        // Original group head becomes the new tail
        ListNode oldHead = groupPrev.next;

        // Connect previous group to new group head
        groupPrev.next = kth;

        // Prepare next group
        groupPrev = oldHead;
    }

    return dummy.next;
}

```

private ListNode getKth(ListNode current, int k) {


```java
    while (current != null && k > 0) {

        current = current.next;

        k--;
    }

    return current;
}
```


### Dry run

Group size k3
1
2
3
4
5
6
7
Next group starts at position 1.ResetReverse group
Time: O(n). Space: O(1).
Important variables

| Variable | Purpose |
| --- | --- |
| groupPrev | Node before current group |
| kth | Last node of current group |
| groupNext | First node after current group |
| prev | Previous node during reversal |
| current | Node currently being reversed |
| oldHead | Becomes tail after reversal |
