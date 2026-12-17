# MODULE 11 — Stack and Queue

## 11.1 Stack

A stack follows **LIFO — Last In, First Out**.

The last inserted element is removed first.

### Operations

| Operation | Purpose | Time |
|---|---|---|
| push | Insert element | O(1) |
| pop | Remove top | O(1) |
| peek | Read top | O(1) |
| isEmpty | Check whether empty | O(1) |

### Java built-in implementation

```java
Deque<Integer> stack = new ArrayDeque<>();

stack.push(10);
stack.push(20);
stack.push(30);

System.out.println(stack.peek());

System.out.println(stack.pop());
```

Output:

```text
30
30
```

---

## 11.2 Implement Stack Using Arrays

```java
class ArrayStack {

    private final int[] arr;

    private int top = -1;

    ArrayStack(int capacity) {

        arr = new int[capacity];
    }

    public void push(int value) {

        if (top == arr.length - 1) {

            throw new IllegalStateException(
                "Stack overflow"
            );
        }

        arr[++top] = value;
    }

    public int pop() {

        if (isEmpty()) {

            throw new java.util.NoSuchElementException();
        }

        return arr[top--];
    }

    public int peek() {

        if (isEmpty()) {

            throw new java.util.NoSuchElementException();
        }

        return arr[top];
    }

    public boolean isEmpty() {

        return top == -1;
    }
}
```

---

## 11.3 Implement Stack Using Linked List

Use the head node as the top.

```java
class LinkedStack {

    static class Node {

        int value;
        Node next;

        Node(int value) {
            this.value = value;
        }
    }

    private Node top;

    public void push(int value) {

        Node node = new Node(value);

        node.next = top;

        top = node;
    }

    public int pop() {

        if (top == null) {

            throw new java.util.NoSuchElementException();
        }

        int value = top.value;

        top = top.next;

        return value;
    }

    public int peek() {

        if (top == null) {

            throw new java.util.NoSuchElementException();
        }

        return top.value;
    }
}
```

---

## 11.4 Queue

A queue follows **FIFO — First In, First Out**.

```java
Queue<Integer> queue = new ArrayDeque<>();

queue.offer(10);
queue.offer(20);
queue.offer(30);

System.out.println(queue.poll());
System.out.println(queue.peek());
```

Output:

```text
10
20
```

### Applications

- CPU scheduling
- BFS traversal
- Message processing
- Request handling
- Printer scheduling

---

## 11.5 Array Queue and Circular Queue

A simple array queue uses `front` and `rear` indices. A circular queue reuses freed positions through modulo arithmetic.

```java
class CircularQueue {

    private final int[] arr;

    private int front = 0;
    private int rear = 0;
    private int size = 0;

    CircularQueue(int capacity) {

        if (capacity <= 0) {
            throw new IllegalArgumentException();
        }

        arr = new int[capacity];
    }

    public boolean enqueue(int value) {

        if (size == arr.length) {
            return false;
        }

        arr[rear] = value;

        rear = (rear + 1) % arr.length;

        size++;

        return true;
    }

    public int dequeue() {

        if (size == 0) {

            throw new java.util.NoSuchElementException();
        }

        int value = arr[front];

        front = (front + 1) % arr.length;

        size--;

        return value;
    }

    public boolean isEmpty() {

        return size == 0;
    }
}
```

Both insertion and deletion take O(1).

---

## 11.6 Valid Parentheses — LC 20

```java
import java.util.*;

class Solution {

    public boolean isValid(String s) {

        Deque<Character> stack = new ArrayDeque<>();

        for (char ch : s.toCharArray()) {

            if (ch == '(') {

                stack.push(')');

            } else if (ch == '{') {

                stack.push('}');

            } else if (ch == '[') {

                stack.push(']');

            } else {

                if (stack.isEmpty() || stack.pop() != ch) {

                    return false;
                }
            }
        }

        return stack.isEmpty();
    }
}
```

Time O(n), space O(n).

---

## 11.7 Monotonic Stack

A monotonic stack maintains elements in increasing or decreasing order.

### Common applications

- Next greater element
- Previous greater element
- Next smaller element
- Previous smaller element
- Histogram problems
- Stock span
- Daily temperatures

### Daily Temperatures — LC 739

```java
class Solution {

    public int[] dailyTemperatures(int[] temperatures) {

        int n = temperatures.length;

        int[] result = new int[n];

        Deque<Integer> stack = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {

            while (!stack.isEmpty()
                    && temperatures[i]
                    > temperatures[stack.peek()]) {

                int previous = stack.pop();

                result[previous] = i - previous;
            }

            stack.push(i);
        }

        return result;
    }
}
```

Each index enters and leaves the stack at most once.

Time O(n), space O(n).

---

## 11.8 Monotonic Queue

A monotonic queue is generally implemented using a deque.

For sliding window maximum:

1. Remove expired indices from the front.
2. Remove smaller values from the back.
3. Insert the current index.
4. Read the maximum from the front.

Main practice problem — LC 239.

---

## 11.9 Infix, Prefix and Postfix Expressions

| Expression type | Example |
|---|---|
| Infix | `(A + B) * C` |
| Prefix | `* + A B C` |
| Postfix | `A B + C *` |

### Postfix evaluation

```text
Expression: 2 3 + 4 *
```

| Token | Stack |
|---|---|
| 2 | [2] |
| 3 | [2,3] |
| + | [5] |
| 4 | [5,4] |
| * | [20] |

Answer: `20`

### Topics to learn

- Operator precedence
- Associativity
- Infix to postfix
- Infix to prefix
- Postfix evaluation
- Prefix evaluation
- Parentheses handling

---

## 11.10 Stack and Queue Practice Problems

| Problem | Approach | Time |
|---|---|---|
| LC 232 — Queue Using Stacks | Input and output stacks | O(1) amortized |
| LC 225 — Stack Using Queues | Rotate queue after insertion | O(n) push |
| LC 155 — Min Stack | Store running minimum | O(1) per operation |
| LC 496 — Next Greater Element I | Monotonic stack and map | O(n+m) expected |
| LC 503 — Next Greater Element II | Circular traversal using modulo | O(n) |
| LC 735 — Asteroid Collision | Stack-based collision simulation | O(n) |
| LC 150 — Reverse Polish Notation | Operand stack | O(n) |
| LC 901 — Online Stock Span | Stack of price and span | O(1) amortized |
| LC 84 — Largest Rectangle | Increasing stack | O(n) |
| LC 146 — LRU Cache | HashMap and doubly linked list | O(1) expected |
| LC 460 — LFU Cache | Frequency buckets and maps | O(1) expected |

### LRU Cache

LRU stands for Least Recently Used.

When capacity is full, remove the element that has remained unused for the longest time.

Learn:

- HashMap lookup
- Doubly linked list
- Moving accessed nodes to the front
- Removing the least recently used node

### LFU Cache

LFU stands for Least Frequently Used.

Remove the item with the lowest access frequency. If frequencies are equal, remove the least recently used among those items.

Learn:

- Key-to-node mapping
- Frequency-to-list mapping
- Minimum frequency tracking
- O(1) expected insertion and eviction
