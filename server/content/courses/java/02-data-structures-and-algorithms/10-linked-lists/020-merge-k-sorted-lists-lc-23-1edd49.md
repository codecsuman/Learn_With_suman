---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-merge-k-sorted-lists-lc-23-1edd49f8f6",
  "slug": "merge-k-sorted-lists-lc-23",
  "title": "Merge k Sorted Lists — LC 23",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 23,
  "sourceStartLine": 11094,
  "sourceEndLine": 11159,
  "sourceHeading": "Merge k Sorted Lists — LC 23"
}
---
### 10.21 Merge k Sorted Lists — LC 23

Hard — PriorityQueue
Merge k individually sorted linked lists.
Approach
Use a min heap to track the smallest available node from each list.
public ListNode mergeKLists(ListNode[] lists) {

    PriorityQueue&lt;ListNode&gt; pq =
        new PriorityQueue&lt;&gt;(
            (a, b) -&gt; Integer.compare(a.val, b.val)
        );


```java
    // Insert the first node of each nonempty list
    for (ListNode node : lists) {

        if (node != null) {

            pq.offer(node);
        }
    }

    ListNode dummy = new ListNode(0);

    ListNode tail = dummy;

    while (!pq.isEmpty()) {

        // Get the smallest available node
        ListNode node = pq.poll();

        tail.next = node;

        tail = tail.next;

        // Insert next node from the same list
        if (node.next != null) {

            pq.offer(node.next);
        }
    }

    tail.next = null;

    return dummy.next;
}
```


### Example:

List 1: 1 → 4 → 5
List 2: 1 → 3 → 4
List 3: 2 → 6
List 11
4
5
List 21
3
4
List 32
6
↓ Initial heads enter the min heap
Min heap: 1, 1, 2
↓ Repeatedly poll and insert successor

### 1 → 1 → 2 → 3 → 4 → 4 → 5 → 6

Time: O(N log(k+1)), where N is the total number of nodes and k is the number of lists.

Space: O(k).

An alternative divide-and-conquer approach repeatedly merges pairs of lists and also achieves O(N log k) for k greater than one.
