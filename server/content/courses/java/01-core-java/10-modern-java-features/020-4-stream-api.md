---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-4-stream-api",
  "slug": "4-stream-api",
  "title": "10.4 Stream API",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Modern Java"
  ],
  "role": "lesson",
  "topicGroup": "Modern Java Features",
  "difficulty": "intermediate"
}
---
## 10.4 Stream API

### What is a Stream?

The Stream API is used to process sequences of data through operations such as filtering, sorting, transformation and aggregation.

A stream processes data from a source such as a collection or array. It does not store the elements itself.

### Without Stream API

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);

        List<Integer> result = new ArrayList<>();

        for (int number : numbers) {

            if (number % 2 == 0) {
                result.add(number);
            }
        }

        System.out.println(result);
    }
}
```

### With Stream API

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);

        List<Integer> result = numbers.stream()
            .filter(number -> number % 2 == 0)
            .toList();

        System.out.println(result);
    }
}
```

**Output**

```text
[2, 4, 6]
```

### Stream processing architecture

```mermaid
flowchart TD
    A["Data source"] --> B["Create stream"]
    B --> C["Intermediate operations"]
    C --> D["Terminal operation"]
    D --> E["Final result"]
```

### Types of stream operations

#### 1. Intermediate operations

Intermediate operations return another stream and are generally lazy.

| Method | Purpose |
|---|---|
| `filter()` | Select matching elements |
| `map()` | Transform elements |
| `sorted()` | Sort elements |
| `distinct()` | Remove duplicates |
| `limit()` | Restrict the number of elements |
| `skip()` | Skip elements |
| `flatMap()` | Flatten nested streams |
| `peek()` | Observe elements during processing |

#### 2. Terminal operations

Terminal operations produce a result or perform a final action.

| Method | Purpose |
|---|---|
| `collect()` | Collect results |
| `toList()` | Create an unmodifiable list |
| `forEach()` | Perform an action |
| `count()` | Count elements |
| `reduce()` | Combine elements |
| `min()` | Find minimum |
| `max()` | Find maximum |
| `findFirst()` | Find first element |
| `anyMatch()` | Check whether any element matches |
| `allMatch()` | Check whether all elements match |
| `noneMatch()` | Check whether no elements match |

### Creating streams

```java
import java.util.*;
import java.util.stream.*;

List<Integer> list = List.of(1, 2, 3);

Stream<Integer> stream1 = list.stream();

Stream<Integer> stream2 = Stream.of(10, 20, 30);

int[] array = {1, 2, 3};

IntStream stream3 = Arrays.stream(array);

IntStream stream4 = IntStream.rangeClosed(1, 10);
```

### Lazy evaluation

```java
List<Integer> numbers = List.of(1, 2, 3, 4);

Stream<Integer> stream = numbers.stream()
    .filter(n -> {
        System.out.println("Checking " + n);
        return n % 2 == 0;
    });
```

At this point, nothing is printed.

```java
stream.forEach(System.out::println);
```

**Output**

```text
Checking 1
Checking 2
2
Checking 3
Checking 4
4
```

The terminal operation starts processing the stream.

### Important rules

- A stream can be consumed only once.
- Intermediate operations are lazy.
- Stream operations generally leave the original collection unchanged.
- Avoid modifying the stream source during processing.
- Parallel streams do not guarantee faster execution.
