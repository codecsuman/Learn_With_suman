---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-add-two-numbers-lc-2-d4b806b6a2",
  "slug": "add-two-numbers-lc-2",
  "title": "Add Two Numbers — LC 2",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 2,
  "sourceStartLine": 10604,
  "sourceEndLine": 10664,
  "sourceHeading": "Add Two Numbers — LC 2"
}
---
### 10.14 Add Two Numbers — LC 2

Each linked list stores the digits of a number in reverse order.


### Example:


### 2 → 4 → 3  represents 342


### 5 → 6 → 4  represents 465

Sum: 807.

Result: 7 → 0 → 8.
public ListNode addTwoNumbers(ListNode l1, ListNode l2) {

    ListNode dummy = new ListNode(0);

    ListNode tail = dummy;


```java
    int carry = 0;

    while (l1 != null || l2 != null || carry != 0) {

        // Treat missing digits as zero
        int val1 = l1 == null ? 0 : l1.val;

        int val2 = l2 == null ? 0 : l2.val;

        // Include incoming carry
        int sum = val1 + val2 + carry;

        // Save carry for next position
        carry = sum / 10;

        // Current result digit
        int digit = sum % 10;

        tail.next = new ListNode(digit);

        tail = tail.next;

        if (l1 != null) {

            l1 = l1.next;
        }

        if (l2 != null) {

            l2 = l2.next;
        }
    }

    return dummy.next;
}
```


### Dry run


| First digit | Second digit | Incoming carry | Sum | New digit | Outgoing carry |
| --- | --- | --- | --- | --- | --- |
| 2 | 5 | 0 | 7 | 7 | 0 |
| 4 | 6 | 0 | 10 | 0 | 1 |
| 3 | 4 | 1 | 8 | 8 | 0 |

Why check carry in the while condition?
Consider 99 + 1.

After consuming both lists, an additional carry of 1 remains. The loop must continue to create the last result node.

Time: O(max(n,m)). Auxiliary space: O(1), excluding the result list.
