# Module 9: Java Collections Framework

The Java Collections Framework is one of the most important modules for Java interviews, backend development and DSA.

---

## 9.1 Introduction to Collections Framework

### What is a Collection?

A collection is an object that represents a group of objects.

### What is the Collections Framework?

The Java Collections Framework provides interfaces, implementations and algorithms for storing and manipulating groups of objects.

Most collection classes belong to the `java.util` package.

```java
import java.util.*;
```

### Why Do We Need Collections?

Arrays have a fixed length.

```java
int[] arr = new int[5];
```

An ArrayList can grow dynamically.

```java
ArrayList<Integer> list = new ArrayList<>();

list.add(10);
list.add(20);
list.add(30);
list.add(40);

System.out.println(list);
```

**Output**

```text
[10, 20, 30, 40]
```

### Array vs Collection

| Feature | Array | Collection |
|---|---|---|
| Size | Fixed | Often dynamic |
| Primitive values | Directly supported | Requires wrapper objects |
| Built-in operations | Limited | Extensive |
| Generics | No | Yes |
| Memory overhead | Generally lower | Generally higher |
| Dynamic insertion | Manual | Supported by mutable implementations |

---

## 9.2 Collection Hierarchy

### Simplified Collection Hierarchy

```mermaid
flowchart TD
    A["Iterable"] --> B["Collection"]
    B --> C["List"]
    B --> D["Set"]
    B --> E["Queue"]
    C --> F["ArrayList"]
    C --> G["LinkedList"]
    C --> H["Vector"]
    H --> I["Stack"]
    D --> J["HashSet"]
    J --> K["LinkedHashSet"]
    D --> L["SortedSet"]
    L --> M["NavigableSet"]
    M --> N["TreeSet"]
    E --> O["PriorityQueue"]
    E --> P["Deque"]
    P --> Q["ArrayDeque"]
    P --> G
```

### Map Hierarchy

```mermaid
flowchart TD
    A["Map"] --> B["HashMap"]
    A --> C["SortedMap"]
    A --> D["Hashtable"]
    A --> E["ConcurrentMap"]
    B --> F["LinkedHashMap"]
    C --> G["NavigableMap"]
    G --> H["TreeMap"]
    E --> I["ConcurrentHashMap"]
```

**Important:** Map belongs to the Collections Framework but does not extend the Collection interface.

These diagrams show the main relationships used in this module and omit some intermediate and newer interfaces.

### Main Interfaces

| Interface | Purpose |
|---|---|
| List | Ordered collection allowing duplicates |
| Set | Collection of unique elements |
| Queue | Elements processed according to a queue policy |
| Deque | Insertion and removal at both ends |
| Map | Key-value pairs |
| SortedSet | Sorted unique elements |
| SortedMap | Entries sorted by key |

### Common Collection Methods

| Method | Purpose |
|---|---|
| `add()` | Adds an element |
| `addAll()` | Adds multiple elements |
| `remove()` | Removes an element |
| `removeAll()` | Removes matching elements |
| `retainAll()` | Keeps common elements |
| `contains()` | Checks existence |
| `containsAll()` | Checks multiple elements |
| `size()` | Returns element count |
| `isEmpty()` | Checks whether empty |
| `clear()` | Removes all elements |
| `toArray()` | Converts to an array |
| `iterator()` | Returns an iterator |

Some implementations restrict modification operations.

---

## 9.3 ArrayList

### What is ArrayList?

ArrayList is a resizable array implementation of the List interface.

### Characteristics

- Maintains insertion order.
- Allows duplicate elements.
- Allows multiple null values.
- Supports index-based access.
- Grows dynamically.
- Is not synchronized by default.

### Syntax

```java
ArrayList<Integer> list = new ArrayList<>();
```

Recommended interface-based declaration:

```java
List<Integer> list = new ArrayList<>();
```

### Complete Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> list = new ArrayList<>();

        // Add elements
        list.add(10);
        list.add(20);
        list.add(30);
        list.add(20);

        System.out.println(list);

        // Insert at a specific index
        list.add(1, 15);

        System.out.println(list);

        // Access element
        System.out.println(list.get(2));

        // Update element
        list.set(0, 100);

        // Remove by index
        list.remove(2);

        System.out.println(list);

        // Check existence
        System.out.println(list.contains(30));

        // Get size
        System.out.println(list.size());
    }
}
```

**Output**

```text
[10, 20, 30, 20]
[10, 15, 20, 30, 20]
20
[100, 15, 30, 20]
true
4
```

### Internal Working of ArrayList

Internally, ArrayList uses a resizable array.

When additional capacity is required:

1. A larger array is allocated.
2. Existing references are copied.
3. The new element is inserted.
4. The old array becomes eligible for garbage collection when unreachable.

In common OpenJDK implementations, capacity generally grows by approximately 1.5 times when expansion is needed. This growth policy is an implementation detail.

### Time Complexity

| Operation | Complexity |
|---|---|
| Get by index | O(1) |
| Update by index | O(1) |
| Add at end | O(1) amortized |
| Insert at beginning | O(n) |
| Insert in middle | O(n) |
| Remove from beginning | O(n) |
| Search by value | O(n) |
| Sort | O(n log n) worst case |

### Important Interview Trap

```java
List<Integer> list =
    new ArrayList<>(Arrays.asList(10, 20, 30));

list.remove(1);

System.out.println(list);
```

**Output**

```text
[10, 30]
```

Here, `1` represents an index.

To remove a value:

```java
list.remove(Integer.valueOf(10));
```

---

## 9.4 LinkedList

### What is LinkedList?

Java LinkedList is a doubly linked list implementation of both List and Deque.

Each node contains:

- Previous node reference
- Element
- Next node reference

### Structure

```mermaid
flowchart LR
    A["10"] <--> B["20"]
    B <--> C["30"]
    C <--> D["40"]
```

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        LinkedList<Integer> list = new LinkedList<>();

        list.add(20);
        list.add(30);

        list.addFirst(10);
        list.addLast(40);

        System.out.println(list);

        System.out.println(list.getFirst());
        System.out.println(list.getLast());

        list.removeFirst();
        list.removeLast();

        System.out.println(list);
    }
}
```

**Output**

```text
[10, 20, 30, 40]
10
40
[20, 30]
```

### Time Complexity

| Operation | Complexity |
|---|---|
| Access by index | O(n) worst case |
| Search | O(n) |
| Add first | O(1) |
| Add last | O(1) |
| Remove first | O(1) |
| Remove last | O(1) |
| Insert at arbitrary index | O(n) worst case |
| Insert using an already positioned iterator | O(1) |

### ArrayList vs LinkedList

| Feature | ArrayList | LinkedList |
|---|---|---|
| Internal structure | Dynamic array | Doubly linked list |
| Random access | O(1) | O(n) |
| Add first | O(n) | O(1) |
| Add last | O(1) amortized | O(1) |
| Memory overhead | Lower | Higher |
| Cache locality | Better | Generally poorer |
| Implements Deque | No | Yes |

---

## 9.5 Vector

Vector is a legacy synchronized dynamic array implementation.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Vector<Integer> vector = new Vector<>();

        vector.add(10);
        vector.add(20);
        vector.add(30);

        System.out.println(vector);

        System.out.println(vector.size());

        System.out.println(vector.capacity());
    }
}
```

**Output**

```text
[10, 20, 30]
3
10
```

### ArrayList vs Vector

| Feature | ArrayList | Vector |
|---|---|---|
| Synchronization | No | Yes |
| Performance | Usually faster in single-threaded use | Synchronization overhead |
| Typical growth | Approximately 50% | Doubles by default |
| Legacy class | No | Yes |
| Recommended for ordinary lists | Yes | Rarely |

---

## 9.6 Stack

### What is a Stack?

A stack follows the **LIFO — Last In, First Out** principle.

### Real-Life Examples

- Undo operation
- Browser navigation history
- Function call stack
- Stack of plates
- Expression evaluation

### Important Methods

| Method | Purpose |
|---|---|
| `push()` | Adds an element to the top |
| `pop()` | Removes and returns top element |
| `peek()` | Returns top element |
| `empty()` | Checks whether empty |
| `search()` | Returns 1-based distance from top |

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Stack<Integer> stack = new Stack<>();

        stack.push(10);
        stack.push(20);
        stack.push(30);

        System.out.println(stack);

        System.out.println(stack.peek());

        System.out.println(stack.pop());

        System.out.println(stack);
    }
}
```

**Output**

```text
[10, 20, 30]
30
30
[10, 20]
```

### Dry Run

| Operation | Stack, bottom to top | Returned value |
|---|---|---|
| push(10) | [10] | 10 |
| push(20) | [10, 20] | 20 |
| push(30) | [10, 20, 30] | 30 |
| peek() | [10, 20, 30] | 30 |
| pop() | [10, 20] | 30 |

### Modern Recommended Approach

```java
Deque<Integer> stack = new ArrayDeque<>();

stack.push(10);
stack.push(20);
stack.push(30);

System.out.println(stack.pop());
```

Use ArrayDeque for most modern stack implementations.

---

## 9.7 HashSet

### What is HashSet?

HashSet stores unique elements using hashing.

### Characteristics

- Does not allow duplicate elements.
- Allows one null element.
- Provides no guaranteed iteration order.
- Internally uses HashMap.
- Provides average O(1) insertion, deletion and lookup.

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Set<Integer> set = new HashSet<>();

        set.add(10);
        set.add(20);
        set.add(30);

        System.out.println(set.add(10));

        System.out.println(set.size());

        System.out.println(set.contains(20));

        set.remove(20);

        System.out.println(set.contains(20));
    }
}
```

**Output**

```text
false
3
true
false
```

### How Does HashSet Prevent Duplicates?

Internally, elements are stored as keys in a HashMap with a shared placeholder value.

Conceptually:

```java
map.put(element, PRESENT);
```

HashSet uses `hashCode()` to locate a bucket and `equals()` to identify equal elements.

### DSA Example — Find Duplicate Elements

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        int[] arr = {1, 2, 3, 2, 4, 1};

        Set<Integer> seen = new HashSet<>();

        for (int num : arr) {

            // add() returns false if already present
            if (!seen.add(num)) {

                System.out.println(num);
            }
        }
    }
}
```

**Output**

```text
2
1
```

**Time Complexity:** O(n) average  
**Space Complexity:** O(n)

---

## 9.8 LinkedHashSet

LinkedHashSet maintains unique elements in insertion order.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Set<Integer> set = new LinkedHashSet<>();

        set.add(30);
        set.add(10);
        set.add(20);
        set.add(10);

        System.out.println(set);
    }
}
```

**Output**

```text
[30, 10, 20]
```

### Use Cases

- Remove duplicates while maintaining original order.
- Maintain unique user history.
- Store ordered unique categories.
- Preserve first occurrence of elements.

---

## 9.9 TreeSet

TreeSet stores unique elements in sorted order.

Internally, it is backed by a TreeMap that uses a Red-Black Tree.

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        TreeSet<Integer> set = new TreeSet<>();

        set.add(40);
        set.add(10);
        set.add(30);
        set.add(20);
        set.add(10);

        System.out.println(set);

        System.out.println(set.first());
        System.out.println(set.last());

        System.out.println(set.higher(20));
        System.out.println(set.lower(20));

        System.out.println(set.floor(25));
        System.out.println(set.ceiling(25));
    }
}
```

**Output**

```text
[10, 20, 30, 40]
10
40
30
10
20
30
```

### Important Methods

| Method | Meaning |
|---|---|
| `first()` | Smallest element |
| `last()` | Largest element |
| `higher(x)` | Smallest element greater than x |
| `lower(x)` | Largest element smaller than x |
| `floor(x)` | Largest element less than or equal to x |
| `ceiling(x)` | Smallest element greater than or equal to x |
| `pollFirst()` | Removes smallest element |
| `pollLast()` | Removes largest element |

### HashSet vs LinkedHashSet vs TreeSet

| Feature | HashSet | LinkedHashSet | TreeSet |
|---|---|---|---|
| Duplicates | No | No | No |
| Order | Unspecified | Insertion | Sorted |
| Null | One | One | Generally disallowed with natural ordering |
| Add | O(1) average | O(1) average | O(log n) |
| Remove | O(1) average | O(1) average | O(log n) |
| Search | O(1) average | O(1) average | O(log n) |
| Internal structure | Hash table | Hash table and linked ordering | Red-Black Tree |

TreeSet identifies duplicates using its ordering comparison. Elements comparing as zero are treated as equivalent.

---

## 9.10 HashMap

### What is HashMap?

HashMap stores data in key-value pairs.

### Real-World Example

| Key | Value |
|---|---|
| 101 | Suman |
| 102 | Rahul |
| 103 | Priya |

### Characteristics

- Unique keys.
- Duplicate values allowed.
- One null key allowed.
- Multiple null values allowed.
- No guaranteed iteration order.
- Average O(1) insertion and lookup.
- Not synchronized by default.

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Map<Integer, String> map = new HashMap<>();

        // Insert data
        map.put(101, "Suman");
        map.put(102, "Rahul");
        map.put(103, "Priya");

        // Access data
        System.out.println(map.get(101));

        // Update existing value
        map.put(102, "Amit");

        System.out.println(map.get(102));

        // Check key
        System.out.println(map.containsKey(103));

        // Check value
        System.out.println(map.containsValue("Suman"));

        // Remove entry
        map.remove(103);

        System.out.println(map.size());
    }
}
```

**Output**

```text
Suman
Amit
true
true
2
```

### Important HashMap Methods

| Method | Purpose |
|---|---|
| `put()` | Inserts or updates a mapping |
| `get()` | Returns associated value |
| `remove()` | Removes a mapping |
| `containsKey()` | Checks key existence |
| `containsValue()` | Checks value existence |
| `getOrDefault()` | Returns default for absent key |
| `putIfAbsent()` | Adds when absent or mapped to null |
| `replace()` | Updates an existing mapping |
| `keySet()` | Returns key view |
| `values()` | Returns values view |
| `entrySet()` | Returns entry view |
| `computeIfAbsent()` | Computes a missing or null value |
| `merge()` | Combines values |
| `size()` | Returns mapping count |
| `clear()` | Removes all mappings |

### Different Ways to Iterate HashMap

#### Method 1 — keySet()

```java
for (Integer key : map.keySet()) {

    System.out.println(key + " " + map.get(key));
}
```

#### Method 2 — values()

```java
for (String value : map.values()) {

    System.out.println(value);
}
```

#### Method 3 — entrySet()

```java
for (Map.Entry<Integer, String> entry : map.entrySet()) {

    System.out.println(
        entry.getKey() + " " + entry.getValue()
    );
}
```

#### Method 4 — forEach()

```java
map.forEach((key, value) -> {

    System.out.println(key + " " + value);
});
```

### DSA Example — Frequency Counting

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        int[] arr = {1, 2, 2, 3, 1, 2};

        Map<Integer, Integer> map = new HashMap<>();

        for (int num : arr) {

            map.put(
                num,
                map.getOrDefault(num, 0) + 1
            );
        }

        System.out.println(map);
    }
}
```

**One possible output**

```text
{1=2, 2=3, 3=1}
```

### Understanding getOrDefault()

```java
map.put(num, map.getOrDefault(num, 0) + 1);
```

Equivalent logic for this frequency map:

```java
if (map.containsKey(num)) {

    int frequency = map.get(num);

    map.put(num, frequency + 1);

} else {

    map.put(num, 1);
}
```

### Dry Run

| Iteration | Number | Previous Frequency | New Frequency | Map |
|---|---|---|---|---|
| 1 | 1 | 0 | 1 | {1=1} |
| 2 | 2 | 0 | 1 | {1=1, 2=1} |
| 3 | 2 | 1 | 2 | {1=1, 2=2} |
| 4 | 3 | 0 | 1 | {1=1, 2=2, 3=1} |
| 5 | 1 | 1 | 2 | {1=2, 2=2, 3=1} |
| 6 | 2 | 2 | 3 | {1=2, 2=3, 3=1} |

**Time Complexity:** O(n) average  
**Space Complexity:** O(n)

---

## 9.11 LinkedHashMap

LinkedHashMap maintains a predictable iteration order, normally insertion order.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Map<Integer, String> map = new LinkedHashMap<>();

        map.put(3, "Java");
        map.put(1, "Python");
        map.put(2, "JavaScript");

        System.out.println(map);
    }
}
```

**Output**

```text
{3=Java, 1=Python, 2=JavaScript}
```

### Access Order

LinkedHashMap can also maintain access order.

```java
Map<Integer, String> map =
    new LinkedHashMap<>(16, 0.75f, true);

map.put(1, "A");
map.put(2, "B");
map.put(3, "C");

map.get(1);

System.out.println(map);
```

**Output**

```text
{2=B, 3=C, 1=A}
```

### Use Cases

- LRU cache implementation.
- Maintaining insertion order.
- Tracking recently accessed entries.
- Ordered frequency counting.

---

## 9.12 TreeMap

TreeMap stores key-value pairs sorted by keys.

It uses a Red-Black Tree internally.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        TreeMap<Integer, String> map = new TreeMap<>();

        map.put(30, "Java");
        map.put(10, "Python");
        map.put(20, "C++");

        System.out.println(map);

        System.out.println(map.firstKey());
        System.out.println(map.lastKey());

        System.out.println(map.floorKey(25));
        System.out.println(map.ceilingKey(25));
    }
}
```

**Output**

```text
{10=Python, 20=C++, 30=Java}
10
30
20
30
```

### Time Complexity

| Operation | Complexity |
|---|---|
| Insert | O(log n) |
| Delete | O(log n) |
| Search by key | O(log n) |
| Search by value | O(n) |

---

## 9.13 Hashtable

Hashtable is a legacy synchronized implementation of Map.

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Hashtable<Integer, String> table =
            new Hashtable<>();

        table.put(1, "Java");
        table.put(2, "Python");

        System.out.println(table.get(1));
    }
}
```

**Output**

```text
Java
```

Hashtable does not allow null keys or null values.

### HashMap vs LinkedHashMap vs TreeMap vs Hashtable

| Feature | HashMap | LinkedHashMap | TreeMap | Hashtable |
|---|---|---|---|---|
| Order | Unspecified | Insertion or access | Sorted keys | Unspecified |
| Null key | One | One | Generally no | No |
| Null values | Yes | Yes | Yes | No |
| Synchronized | No | No | No | Yes |
| Average lookup | O(1) | O(1) | O(log n) | O(1) |
| Internal structure | Hash table | Hash table with linked ordering | Red-Black Tree | Hash table |
| Legacy | No | No | No | Yes |

For modern concurrent key-value operations, consider ConcurrentHashMap.

---

## 9.14 PriorityQueue

### What is PriorityQueue?

PriorityQueue processes elements according to their priority.

Java PriorityQueue normally uses a binary min-heap.

The smallest element receives the highest removal priority under natural ordering.

### Min-Heap Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        PriorityQueue<Integer> pq = new PriorityQueue<>();

        pq.offer(40);
        pq.offer(10);
        pq.offer(30);
        pq.offer(20);

        System.out.println(pq.peek());

        while (!pq.isEmpty()) {

            System.out.println(pq.poll());
        }
    }
}
```

**Output**

```text
10
10
20
30
40
```

### Possible Internal Heap Structure

```mermaid
flowchart TD
    A["10"] --> B["20"]
    A --> C["30"]
    B --> D["40"]
```

### Max-Heap Example

```java
PriorityQueue<Integer> pq =
    new PriorityQueue<>(Comparator.reverseOrder());

pq.offer(10);
pq.offer(40);
pq.offer(20);
pq.offer(30);

while (!pq.isEmpty()) {

    System.out.println(pq.poll());
}
```

**Output**

```text
40
30
20
10
```

### Important Methods

| Method | Purpose | Complexity |
|---|---|---|
| `offer()` | Insert | O(log n) |
| `add()` | Insert | O(log n) |
| `peek()` | Read highest-priority element | O(1) |
| `poll()` | Remove highest-priority element | O(log n) |
| `contains()` | Search | O(n) |
| `remove(Object)` | Remove particular element | O(n) |
| `size()` | Return size | O(1) |

**Important:** Printing or iterating over a PriorityQueue does not guarantee fully sorted order. Repeated `poll()` operations produce priority order.

### DSA Applications

- Kth largest element.
- Kth smallest element.
- Top K frequent elements.
- Merge K sorted linked lists.
- Dijkstra's algorithm.
- Task scheduling.
- Find median from data stream.
- K closest points to origin.

---

## 9.15 ArrayDeque

ArrayDeque is a resizable-array implementation of the Deque interface.

Deque means **Double-Ended Queue**.

It allows insertion and deletion from both ends.

### Important Methods

| Operation | Front | Rear |
|---|---|---|
| Insert | `addFirst()` | `addLast()` |
| Insert with boolean result | `offerFirst()` | `offerLast()` |
| Remove | `removeFirst()` | `removeLast()` |
| Remove or return null | `pollFirst()` | `pollLast()` |
| Read | `getFirst()` | `getLast()` |
| Read or return null | `peekFirst()` | `peekLast()` |

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Deque<Integer> deque = new ArrayDeque<>();

        deque.addFirst(20);
        deque.addFirst(10);
        deque.addLast(30);
        deque.addLast(40);

        System.out.println(deque);

        deque.removeFirst();
        deque.removeLast();

        System.out.println(deque);
    }
}
```

**Output**

```text
[10, 20, 30, 40]
[20, 30]
```

### ArrayDeque as Stack

```java
Deque<Integer> stack = new ArrayDeque<>();

stack.push(10);
stack.push(20);
stack.push(30);

System.out.println(stack.pop());
```

**Output**

```text
30
```

### ArrayDeque as Queue

```java
Queue<Integer> queue = new ArrayDeque<>();

queue.offer(10);
queue.offer(20);
queue.offer(30);

System.out.println(queue.poll());
```

**Output**

```text
10
```

ArrayDeque does not allow null elements. Most operations at either end take O(1) amortized time.

### Queue Method Comparison

| Operation | Throws exception on failure | Returns special value |
|---|---|---|
| Insert | `add()` | `offer()` |
| Remove | `remove()` | `poll()` |
| Examine | `element()` | `peek()` |

---

## 9.16 Iterator and ListIterator

### What is an Iterator?

An Iterator is an object that traverses elements of a collection.

### Iterator Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> list =
            new ArrayList<>(Arrays.asList(10, 20, 30));

        Iterator<Integer> iterator = list.iterator();

        while (iterator.hasNext()) {

            int value = iterator.next();

            System.out.println(value);
        }
    }
}
```

**Output**

```text
10
20
30
```

### Iterator Methods

| Method | Purpose |
|---|---|
| `hasNext()` | Checks next element |
| `next()` | Returns next element |
| `remove()` | Removes last returned element if supported |
| `forEachRemaining()` | Processes remaining elements |

### Safely Remove Elements During Iteration

```java
List<Integer> list =
    new ArrayList<>(Arrays.asList(1, 2, 3, 4, 5));

Iterator<Integer> iterator = list.iterator();

while (iterator.hasNext()) {

    int num = iterator.next();

    if (num % 2 == 0) {

        iterator.remove();
    }
}

System.out.println(list);
```

**Output**

```text
[1, 3, 5]
```

### ListIterator

ListIterator supports forward and backward traversal of lists.

```java
List<Integer> list =
    new ArrayList<>(Arrays.asList(10, 20, 30));

ListIterator<Integer> iterator = list.listIterator();

while (iterator.hasNext()) {

    System.out.println(iterator.next());
}

while (iterator.hasPrevious()) {

    System.out.println(iterator.previous());
}
```

**Output**

```text
10
20
30
30
20
10
```

### Iterator vs ListIterator

| Feature | Iterator | ListIterator |
|---|---|---|
| Forward traversal | Yes | Yes |
| Backward traversal | No | Yes |
| Add element | No | Yes, if supported |
| Remove element | If supported | If supported |
| Update element | No | Yes, if supported |
| Index information | No | Yes |
| Applicable to | Collections | Lists |

---

## 9.17 Comparable and Comparator

These interfaces are used to define object ordering.

### Comparable

Comparable defines the natural ordering of a class.

It belongs to `java.lang`.

```java
int compareTo(T object);
```

### Example — Sort Students by Marks

```java
import java.util.*;

class Student implements Comparable<Student> {

    String name;
    int marks;

    Student(String name, int marks) {

        this.name = name;
        this.marks = marks;
    }

    @Override
    public int compareTo(Student other) {

        return Integer.compare(this.marks, other.marks);
    }

    @Override
    public String toString() {

        return name + " " + marks;
    }
}

public class Main {

    public static void main(String[] args) {

        List<Student> students = new ArrayList<>();

        students.add(new Student("Suman", 90));
        students.add(new Student("Rahul", 70));
        students.add(new Student("Priya", 85));

        Collections.sort(students);

        for (Student student : students) {

            System.out.println(student);
        }
    }
}
```

**Output**

```text
Rahul 70
Priya 85
Suman 90
```

### Understanding compareTo()

```java
return Integer.compare(this.marks, other.marks);
```

| Comparison | Return |
|---|---|
| First marks smaller | Negative |
| Both equal | Zero |
| First marks greater | Positive |

Prefer `Integer.compare()` over subtraction because subtraction can overflow.

### Comparator

Comparator defines external or custom ordering.

It belongs to `java.util`.

```java
int compare(T first, T second);
```

Using the same Student class:

#### Sort by Name

```java
students.sort(
    Comparator.comparing((Student s) -> s.name)
);
```

#### Sort by Marks

```java
students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
);
```

#### Sort by Descending Marks

```java
students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
              .reversed()
);
```

#### Sort by Marks and Then Name

```java
students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
              .thenComparing(s -> s.name)
);
```

### Comparable vs Comparator

| Feature | Comparable | Comparator |
|---|---|---|
| Package | java.lang | java.util |
| Method | compareTo() | compare() |
| Parameters | One | Two |
| Ordering | Natural ordering | Custom ordering |
| Changes model class | Usually required | No |
| Multiple sorting strategies | One natural order | Multiple |
| Lambda support | Not normally used as a sorting strategy | Yes |

---

## 9.18 Collections Utility Class

The `Collections` class provides static methods for working with collections.

### Collection vs Collections

| Collection | Collections |
|---|---|
| Interface | Utility class |
| Represents collection behavior | Provides utility algorithms |
| Extended by List, Set and Queue | Contains static methods |
| Example `Collection<Integer>` | Example `Collections.sort()` |

### Important Methods

| Method | Purpose |
|---|---|
| `sort()` | Sorts a list |
| `reverse()` | Reverses a list |
| `shuffle()` | Randomizes order |
| `max()` | Finds maximum |
| `min()` | Finds minimum |
| `frequency()` | Counts occurrences |
| `binarySearch()` | Searches a sorted list |
| `swap()` | Swaps two elements |
| `rotate()` | Rotates elements |
| `fill()` | Replaces all elements |
| `replaceAll()` | Replaces matching elements |
| `copy()` | Copies into an existing destination list |
| `unmodifiableList()` | Creates an unmodifiable view |
| `synchronizedList()` | Creates a synchronized wrapper |
| `reverseOrder()` | Returns reverse comparator |
| `disjoint()` | Checks whether collections share no elements |

### Complete Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> list =
            new ArrayList<>(
                Arrays.asList(40, 10, 30, 20, 10)
            );

        Collections.sort(list);

        System.out.println(list);

        System.out.println(Collections.max(list));

        System.out.println(Collections.min(list));

        System.out.println(Collections.frequency(list, 10));

        System.out.println(Collections.binarySearch(list, 30));

        Collections.reverse(list);

        System.out.println(list);

        Collections.swap(list, 0, 1);

        System.out.println(list);

        Collections.rotate(list, 2);

        System.out.println(list);
    }
}
```

**Output**

```text
[10, 10, 20, 30, 40]
40
10
2
3
[40, 30, 20, 10, 10]
[30, 40, 20, 10, 10]
[10, 10, 30, 40, 20]
```

**Important:** Binary search requires a list sorted according to the same ordering used for searching.

---

## 9.19 Internal Working of HashMap

This is a particularly important Java interview topic.

### What Happens Internally?

```java
HashMap<Integer, String> map = new HashMap<>();

map.put(1, "Java");
map.put(2, "Python");
map.put(17, "C++");
```

In common Java 8+ OpenJDK implementations, HashMap uses:

- An array of buckets.
- Nodes containing key-value pairs.
- Hashing.
- Linked lists for collisions.
- Red-Black Trees for certain heavily populated buckets.

### Internal Node Structure

A simplified representation:

```java
class Node<K, V> {

    final int hash;

    final K key;

    V value;

    Node<K, V> next;

    Node(int hash, K key, V value, Node<K, V> next) {

        this.hash = hash;
        this.key = key;
        this.value = value;
        this.next = next;
    }
}
```

### Important Default Values

| Property | Common OpenJDK Default |
|---|---|
| Initial capacity | 16 |
| Load factor | 0.75 |
| Initial resize threshold after allocation | 12 |
| Treeify threshold constant | 8 |
| Untreeify threshold constant | 6 |
| Minimum treeify capacity | 64 |

These values describe widely used OpenJDK implementations. They are implementation details.

### Step 1 — Calculate Hash Code

```java
int hashCode = key.hashCode();
```

HashMap applies additional mixing to spread the high bits.

Simplified implementation:

```java
int hash = hashCode ^ (hashCode >>> 16);
```

### Step 2 — Calculate Bucket Index

```java
int index = (capacity - 1) & hash;
```

For an initial capacity of 16:

```java
index = (16 - 1) & hash;
```

### Step 3 — Insert into Bucket

For small Integer keys in this example:

| Key | Hash | Bucket Index |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 2 | 2 |
| 17 | 17 | 1 |

### Step 4 — Handle Collision

Keys `1` and `17` reach the same bucket.

```mermaid
flowchart TD
    A["HashMap bucket array"] --> B["Bucket 0"]
    A --> C["Bucket 1"]
    A --> D["Bucket 2"]
    A --> E["Remaining buckets"]
    B --> F["Empty"]
    C --> G["1 — Java"]
    G --> H["17 — C++"]
    D --> I["2 — Python"]
```

### What is a Hash Collision?

A collision occurs when different keys are assigned to the same bucket.

HashMap checks the stored hash and key equality to distinguish entries.

### Step 5 — Update Existing Key

```java
map.put(1, "Spring Boot");
```

If HashMap finds an equal existing key, it replaces the associated value.

```java
System.out.println(map.get(1));
```

**Output**

```text
Spring Boot
```

The map size remains unchanged.

### Step 6 — Resizing

The load factor determines the threshold for resizing.

```text
Threshold = Capacity × Load Factor

Threshold = 16 × 0.75

Threshold = 12
```

Under ordinary conditions, inserting the 13th distinct entry triggers resizing.

| Before | After |
|---|---|
| Capacity 16 | Capacity 32 |
| Threshold 12 | Threshold 24 |

Entries are redistributed across the expanded bucket array.

### Step 7 — Treeification

When a bucket becomes heavily populated, HashMap can convert its linked structure into a Red-Black Tree.

In common OpenJDK implementations:

- The treeification threshold constant is 8.
- Treeification is normally considered when adding another entry to an already eight-node bucket.
- The table capacity must normally be at least 64.
- At smaller capacities, resizing is preferred.

### HashMap put() Execution Flow

```mermaid
flowchart TD
    A["put key and value"] --> B["Calculate hash"]
    B --> C["Calculate bucket index"]
    C --> D{"Bucket empty?"}
    D -->|Yes| E["Insert new node"]
    D -->|No| F{"Equal key exists?"}
    F -->|Yes| G["Update existing value"]
    F -->|No| H["Insert into bucket"]
    H --> I["Check collision structure"]
    E --> J["Increase size"]
    I --> J
    J --> K{"Resize required?"}
    K -->|Yes| L["Expand table"]
    K -->|No| M["Finish"]
    L --> M
    G --> M
```

### Internal Working of get()

```java
map.get(17);
```

1. Calculate the key's hash.
2. Determine the bucket index.
3. Access the corresponding bucket.
4. Compare hashes and keys.
5. Return the matching value.
6. Return null if no mapping exists.

### Time Complexity

| Operation | Average | Worst case |
|---|---|---|
| put() | O(1) amortized | O(n), including resizing |
| get() | O(1) | O(n) |
| remove() | O(1) | O(n) |
| containsKey() | O(1) | O(n) |
| containsValue() | O(n) for ordinary capacity | O(n + capacity) |
| Resize | O(n + capacity) | O(n + capacity) |

Treeified buckets can improve lookup to O(log n) when keys can be efficiently distinguished through their hashes or ordering.

### Important Interview Question — Why Override equals() and hashCode()?

```java
class Student {

    int id;

    Student(int id) {
        this.id = id;
    }
}
```

```java
Student s1 = new Student(101);
Student s2 = new Student(101);

HashSet<Student> set = new HashSet<>();

set.add(s1);
set.add(s2);

System.out.println(set.size());
```

**Output**

```text
2
```

The default Object equality implementation treats these as separate objects.

### Correct Implementation

```java
import java.util.Objects;

final class Student {

    private final int id;

    Student(int id) {
        this.id = id;
    }

    @Override
    public boolean equals(Object obj) {

        if (this == obj) {
            return true;
        }

        if (!(obj instanceof Student)) {
            return false;
        }

        Student other = (Student) obj;

        return this.id == other.id;
    }

    @Override
    public int hashCode() {

        return Objects.hash(id);
    }
}
```

Now adding both students to a HashSet produces a size of `1`.

### equals() and hashCode() Contract

- Equal objects must have equal hash codes.
- Equal hash codes do not guarantee equal objects.
- Override both methods when defining logical equality for hash-based collections.
- Avoid modifying fields that participate in key equality while the key is stored in a HashMap.

---

## 9.20 Generics

### What are Generics?

Generics allow classes, interfaces and methods to operate with specified types while providing compile-time type checking.

### Without Generics

```java
ArrayList list = new ArrayList();

list.add("Java");
list.add(100);

String s = (String) list.get(1);
```

This causes a ClassCastException at runtime.

### With Generics

```java
ArrayList<String> list = new ArrayList<>();

list.add("Java");

// list.add(100); // Compile-time error

String s = list.get(0);
```

### Benefits

- Type safety.
- Code reusability.
- Compile-time error detection.
- Reduced explicit casting.
- Improved readability.

### 1. Generic Class

```java
class Box<T> {

    private T value;

    public void setValue(T value) {

        this.value = value;
    }

    public T getValue() {

        return value;
    }
}

public class Main {

    public static void main(String[] args) {

        Box<Integer> numberBox = new Box<>();

        numberBox.setValue(100);

        System.out.println(numberBox.getValue());

        Box<String> textBox = new Box<>();

        textBox.setValue("Java");

        System.out.println(textBox.getValue());
    }
}
```

**Output**

```text
100
Java
```

### Common Generic Type Parameters

| Symbol | Meaning |
|---|---|
| T | Type |
| E | Element |
| K | Key |
| V | Value |
| N | Number |
| S | Additional type |
| ? | Unknown type |

### 2. Generic Method

```java
public class Main {

    static <T> void printArray(T[] arr) {

        for (T element : arr) {

            System.out.println(element);
        }
    }

    public static void main(String[] args) {

        Integer[] numbers = {1, 2, 3};

        String[] names = {"Java", "Python"};

        printArray(numbers);

        printArray(names);
    }
}
```

### 3. Multiple Generic Parameters

```java
class Pair<K, V> {

    K key;
    V value;

    Pair(K key, V value) {

        this.key = key;
        this.value = value;
    }
}
```

```java
Pair<Integer, String> pair =
    new Pair<>(101, "Suman");
```

### 4. Bounded Generics

Restricts the allowed types.

```java
class Calculator<T extends Number> {

    double square(T number) {

        return number.doubleValue()
                * number.doubleValue();
    }
}
```

```java
Calculator<Integer> calculator = new Calculator<>();

System.out.println(calculator.square(5));
```

**Output**

```text
25.0
```

### 5. Wildcards

#### Unbounded Wildcard

```java
static void printList(List<?> list) {

    for (Object value : list) {

        System.out.println(value);
    }
}
```

Accepts lists of any element type.

#### Upper Bounded Wildcard

```java
static double sum(List<? extends Number> list) {

    double total = 0;

    for (Number number : list) {

        total += number.doubleValue();
    }

    return total;
}
```

Accepts lists such as:

```java
List<Integer>
List<Double>
List<Float>
```

#### Lower Bounded Wildcard

```java
static void addNumbers(List<? super Integer> list) {

    list.add(10);
    list.add(20);
}
```

Accepts lists such as:

```java
List<Integer>
List<Number>
List<Object>
```

### PECS Principle

**Producer Extends, Consumer Super**

| Wildcard | Usage |
|---|---|
| `<?>` | Unknown element type |
| `<? extends Number>` | Read Number values |
| `<? super Integer>` | Add Integer values |

### 6. Type Erasure

Java implements generics primarily through type erasure.

The compiler checks generic types and removes most generic type information from executable instructions, inserting casts where necessary.

```java
List<String> names = new ArrayList<>();

List<Integer> numbers = new ArrayList<>();

System.out.println(
    names.getClass() == numbers.getClass()
);
```

**Output**

```text
true
```

### Generic Restrictions

```java
// Invalid
// List<int> numbers;

// Valid
List<Integer> numbers = new ArrayList<>();
```

Other restrictions include:

- Cannot directly instantiate `new T()`.
- Cannot directly create `new T[10]`.
- Cannot use `instanceof List<String>`.
- Cannot overload methods whose signatures become identical after type erasure.
- `List<Integer>` is not a subtype of `List<Number>`.

---

## 9.21 Fail-Fast and Fail-Safe Iteration

### What is Fail-Fast Iteration?

Fail-fast iterators attempt to detect unexpected structural modification during iteration.

They may throw `ConcurrentModificationException`.

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> list =
            new ArrayList<>(Arrays.asList(10, 20, 30));

        for (Integer number : list) {

            if (number == 10) {

                list.add(40);
            }
        }
    }
}
```

**Typical output**

```text
java.util.ConcurrentModificationException
```

### Internal Working

Many fail-fast implementations maintain a modification counter called `modCount`.

An iterator records an expected modification count.

Conceptually:

```java
if (modCount != expectedModCount) {

    throw new ConcurrentModificationException();
}
```

Fail-fast detection operates on a best-effort basis and should never be relied upon for program correctness.

### Correct Approach

```java
Iterator<Integer> iterator = list.iterator();

while (iterator.hasNext()) {

    int num = iterator.next();

    if (num == 10) {

        iterator.remove();
    }
}
```

Another convenient approach:

```java
list.removeIf(num -> num == 10);
```

### Collections With Common Fail-Fast Iterators

- ArrayList
- LinkedList
- HashSet
- HashMap collection views
- TreeSet
- TreeMap collection views

---

### What is Fail-Safe Iteration?

Fail-safe is an informal interview term commonly used for iterators that tolerate concurrent modification.

Java provides different behaviors, including snapshot and weakly consistent iteration.

### 1. Snapshot Iteration — CopyOnWriteArrayList

```java
import java.util.concurrent.CopyOnWriteArrayList;

public class Main {
    public static void main(String[] args) {

        CopyOnWriteArrayList<Integer> list =
            new CopyOnWriteArrayList<>();

        list.add(10);
        list.add(20);
        list.add(30);

        for (Integer number : list) {

            System.out.println(number);

            if (number == 10) {

                list.add(40);
            }
        }

        System.out.println(list);
    }
}
```

**Output**

```text
10
20
30
[10, 20, 30, 40]
```

The iterator traverses the snapshot that existed when it was created.

### 2. Weakly Consistent Iteration — ConcurrentHashMap

```java
import java.util.concurrent.ConcurrentHashMap;

public class Main {
    public static void main(String[] args) {

        ConcurrentHashMap<Integer, String> map =
            new ConcurrentHashMap<>();

        map.put(1, "Java");
        map.put(2, "Python");

        for (Integer key : map.keySet()) {

            map.put(3, "C++");

            System.out.println(key);
        }
    }
}
```

The iterator may observe changes made during iteration. It does not throw ConcurrentModificationException because of those changes.

### Comparison

| Feature | Fail-Fast | Snapshot | Weakly Consistent |
|---|---|---|---|
| Example | ArrayList | CopyOnWriteArrayList | ConcurrentHashMap |
| Concurrent structural modification | May throw exception | Supported | Supported |
| Snapshot | No | Yes | No fixed snapshot |
| Sees later additions | Unreliable | No | May |
| Write cost | Generally lower | Higher due to copying | Designed for concurrency |
| Typical use | Ordinary collections | Read-heavy shared lists | Concurrent key-value storage |

---

# Module 9 — Collections Time Complexity Cheat Sheet

| Data Structure | Access or key lookup | Search by element | Insert | Remove |
|---|---|---|---|---|
| ArrayList | O(1) | O(n) | O(1)* at end | O(n) |
| LinkedList | O(n) | O(n) | O(1) at ends | O(1) at ends |
| Vector | O(1) | O(n) | O(1)* at end | O(n) |
| Stack | O(1) top | O(n) | O(1)* | O(1) top |
| HashSet | — | O(1) average | O(1) average | O(1) average |
| LinkedHashSet | — | O(1) average | O(1) average | O(1) average |
| TreeSet | — | O(log n) | O(log n) | O(log n) |
| HashMap | O(1) average | O(n) by value, typical | O(1) average | O(1) average |
| LinkedHashMap | O(1) average | O(n) by value | O(1) average | O(1) average |
| TreeMap | O(log n) | O(n) by value | O(log n) | O(log n) |
| PriorityQueue | O(1) head | O(n) | O(log n) | O(log n) head |
| ArrayDeque | O(1) ends | O(n) | O(1)* at ends | O(1) at ends |

`*` — Amortized complexity.

---

# Which Collection Should You Use?

| Requirement | Recommended Collection |
|---|---|
| Dynamic array | ArrayList |
| Fast index-based access | ArrayList |
| Doubly linked list | LinkedList |
| Remove duplicates | HashSet |
| Remove duplicates while preserving order | LinkedHashSet |
| Store unique sorted elements | TreeSet |
| Store key-value pairs | HashMap |
| Frequency counting | HashMap |
| Maintain key insertion order | LinkedHashMap |
| Maintain sorted keys | TreeMap |
| Implement LRU cache | LinkedHashMap |
| Implement stack | ArrayDeque |
| Implement queue | ArrayDeque |
| Implement double-ended queue | ArrayDeque |
| Find Kth largest element | PriorityQueue |
| Find minimum repeatedly | Min-heap PriorityQueue |
| Find maximum repeatedly | Max-heap PriorityQueue |
| Thread-safe key-value storage | ConcurrentHashMap |
| Read-heavy shared list | CopyOnWriteArrayList |

---

# Module 9 — Practice Programming Questions

## Level 1 — Basic

1. Create and traverse an ArrayList.
2. Find maximum and minimum elements.
3. Reverse an ArrayList.
4. Remove duplicate elements.
5. Sort an ArrayList.
6. Merge two ArrayLists.
7. Find common elements between two lists.
8. Convert Array to ArrayList.
9. Convert ArrayList to Array.
10. Implement stack using ArrayDeque.
11. Implement queue using ArrayDeque.
12. Count character frequency using HashMap.
13. Count word frequency using HashMap.
14. Remove duplicates using HashSet.
15. Maintain insertion order using LinkedHashSet.

## Level 2 — Intermediate

16. Find the first non-repeating character.
17. Find the first repeating element.
18. Sort students by marks using Comparable.
19. Sort employees by salary using Comparator.
20. Sort HashMap entries by value.
21. Find the Kth largest element.
22. Find the Kth smallest element.
23. Find the top K frequent elements.
24. Implement a phone directory using HashMap.
25. Find the union of two arrays.
26. Find the intersection of two arrays.
27. Group anagrams.
28. Implement a custom generic class.
29. Remove elements using Iterator.
30. Implement a priority-based task scheduler.

## Level 3 — Advanced

31. Implement HashMap from scratch.
32. Implement HashSet from scratch.
33. Implement ArrayList from scratch.
34. Implement a generic linked list.
35. Implement an LRU cache.
36. Implement an LFU cache.
37. Implement Min Stack.
38. Implement a heap from scratch.
39. Find the median from a data stream.
40. Implement a thread-safe frequency counter.

---

# Important LeetCode Questions — Collections Framework

| No. | Problem | Data Structure | Difficulty |
|---|---|---|---|
| 1 | Two Sum | HashMap | Easy |
| 217 | Contains Duplicate | HashSet | Easy |
| 242 | Valid Anagram | HashMap | Easy |
| 349 | Intersection of Two Arrays | HashSet | Easy |
| 350 | Intersection of Two Arrays II | HashMap | Easy |
| 387 | First Unique Character in a String | HashMap | Easy |
| 20 | Valid Parentheses | Stack | Easy |
| 225 | Implement Stack Using Queues | Queue | Easy |
| 232 | Implement Queue Using Stacks | Stack | Easy |
| 496 | Next Greater Element I | Stack and HashMap | Easy |
| 705 | Design HashSet | Hashing | Easy |
| 706 | Design HashMap | Hashing | Easy |
| 49 | Group Anagrams | HashMap | Medium |
| 128 | Longest Consecutive Sequence | HashSet | Medium |
| 347 | Top K Frequent Elements | HashMap and Heap | Medium |
| 215 | Kth Largest Element in an Array | PriorityQueue | Medium |
| 973 | K Closest Points to Origin | Heap | Medium |
| 560 | Subarray Sum Equals K | HashMap | Medium |
| 155 | Min Stack | Stack | Medium |
| 739 | Daily Temperatures | Monotonic Stack | Medium |
| 146 | LRU Cache | HashMap and Doubly Linked List | Medium |
| 692 | Top K Frequent Words | HashMap and Heap | Medium |
| 239 | Sliding Window Maximum | Deque | Hard |
| 295 | Find Median from Data Stream | Two Heaps | Hard |
| 460 | LFU Cache | HashMap and Linked Structures | Hard |
| 23 | Merge K Sorted Lists | PriorityQueue | Hard |
