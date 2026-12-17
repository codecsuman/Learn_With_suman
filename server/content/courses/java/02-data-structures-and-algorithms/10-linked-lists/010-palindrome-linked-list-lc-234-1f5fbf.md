---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-palindrome-linked-list-lc-234-1f5fbfb7bc",
  "slug": "palindrome-linked-list-lc-234",
  "title": "Palindrome Linked List — LC 234",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 234,
  "sourceStartLine": 10455,
  "sourceEndLine": 10531,
  "sourceHeading": "Palindrome Linked List — LC 234"
}
---
### 10.11 Palindrome Linked List — LC 234

Optimal approach

### 1. Find the end of the first half.


### 2. Reverse the second half.


### 3. Compare the two halves.


### 4. Restore the list.


```java
public boolean isPalindrome(ListNode head) {

    if (head == null || head.next == null) {

        return true;
    }

    ListNode slow = head;
    ListNode fast = head;

    // Find end of first half
    while (fast.next != null &&
           fast.next.next != null) {

        slow = slow.next;

        fast = fast.next.next;
    }

    ListNode second = reverse(slow.next);

    ListNode first = head;
    ListNode current = second;

    boolean result = true;

    while (current != null) {

        if (first.val != current.val) {

            result = false;
            break;
        }

        first = first.next;

        current = current.next;
    }

    // Restore original linked list
    slow.next = reverse(second);

    return result;
}

```

private ListNode reverse(ListNode head) {

    ListNode prev = null;


```java
    while (head != null) {

        ListNode next = head.next;

        head.next = prev;

        prev = head;

        head = next;
    }

    return prev;
}
```

Input: [1,2,2,1].

First half: 1 → 2.

Reversed second half: 1 → 2.

They match.

Time: O(n). Space: O(1).
