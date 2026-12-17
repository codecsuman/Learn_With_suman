# MODULE 10 — Linked Lists

## 10.1 Introduction

A linked list is a linear data structure where elements are stored inside nodes.

Each node contains data and one or more references connecting it to other nodes.

### Basic node

```java
class ListNode {

    int val;

    ListNode next;

    ListNode(int val) {

        this.val = val;

        this.next = null;
    }
}
```

### Visual representation

```mermaid
flowchart LR
    A["10"] --> B["20"]
    B --> C["30"]
    C --> D["null"]
```

### Array versus linked list

| Operation | Array | Singly linked list |
|---|---|---|
| Access by index | O(1) | O(n) |
| Search | O(n) | O(n) |
| Insert at beginning | O(n) | O(1) |
| Delete beginning | O(n) | O(1) |
| Append | O(1) amortized for dynamic arrays | O(1) with tail |
| Memory layout | Contiguous element slots | Separate nodes |

---

## 10.2 Singly Linked List Implementation

```java
class MyLinkedList {

    private static class Node {

        int data;
        Node next;

        Node(int data) {
            this.data = data;
        }
    }

    private Node head;

    // Insert at beginning
    public void insertFirst(int data) {

        Node newNode = new Node(data);

        newNode.next = head;

        head = newNode;
    }

    // Insert at end
    public void insertLast(int data) {

        Node newNode = new Node(data);

        if (head == null) {

            head = newNode;
            return;
        }

        Node temp = head;

        while (temp.next != null) {

            temp = temp.next;
        }

        temp.next = newNode;
    }

    // Delete first matching node
    public void delete(int key) {

        if (head == null) {
            return;
        }

        if (head.data == key) {

            head = head.next;
            return;
        }

        Node temp = head;

        while (temp.next != null
                && temp.next.data != key) {

            temp = temp.next;
        }

        if (temp.next != null) {

            temp.next = temp.next.next;
        }
    }

    // Display linked list
    public void display() {

        Node temp = head;

        while (temp != null) {

            System.out.print(temp.data + " -> ");

            temp = temp.next;
        }

        System.out.println("null");
    }
}
```

### Usage

```java
MyLinkedList list = new MyLinkedList();

list.insertFirst(10);
list.insertLast(20);
list.insertLast(30);

list.display();

list.delete(20);

list.display();
```

```text
10 -> 20 -> 30 -> null
10 -> 30 -> null
```

---

## 10.3 Doubly Linked List

Each node contains two references.

- `prev` points to the previous node.
- `next` points to the next node.

```mermaid
flowchart LR
    A["10"] <--> B["20"]
    B <--> C["30"]
```

### Java implementation

```java
class DoublyLinkedList {

    static class Node {

        int data;
        Node prev;
        Node next;

        Node(int data) {
            this.data = data;
        }
    }

    Node head;
    Node tail;

    public void insertLast(int data) {

        Node node = new Node(data);

        if (head == null) {

            head = tail = node;
            return;
        }

        tail.next = node;

        node.prev = tail;

        tail = node;
    }

    public void deleteLast() {

        if (tail == null) {
            return;
        }

        tail = tail.prev;

        if (tail == null) {

            head = null;

        } else {

            tail.next = null;
        }
    }
}
```

### Applications

- Browser navigation
- Undo and redo
- Music playlists
- LRU Cache

---

## 10.4 Circular Linked List

The last node points back to the first node.

```mermaid
flowchart LR
    A["10"] --> B["20"]
    B --> C["30"]
    C --> A
```

### Java implementation

```java
class CircularLinkedList {

    static class Node {

        int data;
        Node next;

        Node(int data) {
            this.data = data;
        }
    }

    Node tail;

    public void insertLast(int data) {

        Node node = new Node(data);

        if (tail == null) {

            tail = node;
            tail.next = tail;

        } else {

            node.next = tail.next;

            tail.next = node;

            tail = node;
        }
    }

    public void deleteFirst() {

        if (tail == null) {
            return;
        }

        if (tail.next == tail) {

            tail = null;

        } else {

            tail.next = tail.next.next;
        }
    }
}
```

### Applications

- Round-robin scheduling
- Circular playlists
- Turn-based systems

---

## 10.5 Reverse Linked List — LC 206

### Problem

```text
Input:  1 → 2 → 3 → 4 → 5
Output: 5 → 4 → 3 → 2 → 1
```

### Java solution

```java
class Solution {

    public ListNode reverseList(ListNode head) {

        ListNode prev = null;

        ListNode current = head;

        while (current != null) {

            // Save next node before changing link
            ListNode next = current.next;

            // Reverse current connection
            current.next = prev;

            // Move previous forward
            prev = current;

            // Move current forward
            current = next;
        }

        return prev;
    }
}
```

### Dry run

| Iteration | Previous | Current | Saved next |
|---|---|---|---|
| Start | null | 1 | — |
| 1 | 1 | 2 | 2 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 4 | 4 |
| 4 | 4 | 5 | 5 |
| 5 | 5 | null | null |

Time O(n), space O(1).

**Most important concept:** Save the next reference before reversing the current connection.

---

## 10.6 Middle of the Linked List — LC 876

Use slow and fast pointers.

```java
class Solution {

    public ListNode middleNode(ListNode head) {

        ListNode slow = head;
        ListNode fast = head;

        while (fast != null && fast.next != null) {

            slow = slow.next;

            fast = fast.next.next;
        }

        return slow;
    }
}
```

The slow pointer moves one step while the fast pointer moves two steps.

For an even-length list, this returns the second middle node.

---

## 10.7 Linked List Cycle — LC 141

Use Floyd's Cycle Detection Algorithm.

```java
public boolean hasCycle(ListNode head) {

    ListNode slow = head;

    ListNode fast = head;

    while (fast != null && fast.next != null) {

        slow = slow.next;

        fast = fast.next.next;

        if (slow == fast) {
            return true;
        }
    }

    return false;
}
```

Time O(n), space O(1).

---

## 10.8 Remove Nth Node From End — LC 19

```java
class Solution {

    public ListNode removeNthFromEnd(
        ListNode head, int n
    ) {

        // Dummy handles deletion of head
        ListNode dummy = new ListNode(0);

        dummy.next = head;

        ListNode fast = dummy;

        ListNode slow = dummy;

        // Create a gap of n nodes
        for (int i = 0; i < n; i++) {

            fast = fast.next;
        }

        // Move both pointers
        while (fast.next != null) {

            fast = fast.next;

            slow = slow.next;
        }

        // Skip target node
        slow.next = slow.next.next;

        return dummy.next;
    }
}
```

Assumes `n` is valid.

Time O(n), space O(1).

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

---

## 10.10 Remaining Linked List Problems

| Problem | Solution strategy | Time | Extra space |
|---|---|---|---|
| LC 21 — Merge Two Sorted Lists | Dummy node and two pointers | O(n+m) | O(1) |
| LC 142 — Linked List Cycle II | Floyd's meeting point, then reset one pointer | O(n) | O(1) |
| LC 234 — Palindrome Linked List | Find middle, reverse second half, compare | O(n) | O(1) |
| LC 160 — Intersection | Switch heads when pointers reach the end | O(n+m) | O(1) |
| LC 328 — Odd Even Linked List | Separate odd and even positions | O(n) | O(1) |
| LC 148 — Sort List | Merge sort | O(n log n) | O(log n) recursively |
| LC 138 — Copy Random Pointer | Interleave original and copied nodes | O(n) | O(1) |
| LC 61 — Rotate List | Connect tail to head, calculate new tail | O(n) | O(1) |
| LC 143 — Reorder List | Middle, reverse, alternate merge | O(n) | O(1) |
| LC 25 — Reverse Nodes in k-Group | Reverse complete groups | O(n) | O(1) iteratively |
| LC 23 — Merge k Sorted Lists | Min heap | O(N log k) | O(k) |

`N` represents the total number of nodes across all lists. Output storage is excluded.

### Important linked list patterns

- Dummy node
- Slow and fast pointers
- Reference reversal
- Pointer switching
- List splitting
- Merging
- Cycle detection
