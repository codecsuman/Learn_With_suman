---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-9-add-two-numbers-lc-2",
  "slug": "10-9-add-two-numbers-lc-2",
  "title": "10.9 Add Two Numbers — LC 2",
  "order": 32,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Linked Lists",
  "difficulty": "intermediate"
}
---
## 10.9 Add Two Numbers — LC 2

```java
class Solution {

    public ListNode addTwoNumbers(
        ListNode l1, ListNode l2
    ) {

        ListNode dummy = new ListNode(0);

        ListNode temp = dummy;

        int carry = 0;

        while (l1 != null || l2 != null || carry != 0) {

            // Read first digit
            int val1 = l1 == null ? 0 : l1.val;

            // Read second digit
            int val2 = l2 == null ? 0 : l2.val;

            int sum = val1 + val2 + carry;

            // Calculate carry
            carry = sum / 10;

            // Store current digit
            temp.next = new ListNode(sum % 10);

            temp = temp.next;

            if (l1 != null) {
                l1 = l1.next;
            }

            if (l2 != null) {
                l2 = l2.next;
            }
        }

        return dummy.next;
    }
}
```

### Dry run

```text
l1 = [2,4,3] = 342
l2 = [5,6,4] = 465
```

| Digit 1 | Digit 2 | Carry in | Sum | Stored | Carry out |
|---:|---:|---:|---:|---:|---:|
| 2 | 5 | 0 | 7 | 7 | 0 |
| 4 | 6 | 0 | 10 | 0 | 1 |
| 3 | 4 | 1 | 8 | 8 | 0 |

Output: `[7,0,8]`, representing `807`.
