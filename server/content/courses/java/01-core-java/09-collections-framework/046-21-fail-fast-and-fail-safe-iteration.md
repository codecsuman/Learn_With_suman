---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-21-fail-fast-and-fail-safe-iteration",
  "slug": "21-fail-fast-and-fail-safe-iteration",
  "title": "9.21 Fail-Fast and Fail-Safe Iteration",
  "order": 46,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "intermediate"
}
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
