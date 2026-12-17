---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-6-collectors",
  "slug": "6-collectors",
  "title": "10.6 Collectors",
  "order": 22,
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
## 10.6 Collectors

### What are Collectors?

Collectors provide predefined ways of accumulating stream elements into collections, strings, groups and summary results.

```java
import java.util.stream.Collectors;
```

### 1. Collect into a List

```java
List<Integer> result = List.of(1, 2, 3, 4)
    .stream()
    .filter(n -> n > 2)
    .collect(Collectors.toList());
```

**Result**

```text
[3, 4]
```

### 2. Collect into a Set

```java
Set<Integer> result = List.of(1, 2, 2, 3, 3)
    .stream()
    .collect(Collectors.toSet());
```

The resulting set contains `1`, `2` and `3`. Its iteration order is unspecified.

### 3. Joining strings

```java
List<String> names = List.of("Java", "Python", "C++");

String result = names.stream()
    .collect(Collectors.joining(", "));

System.out.println(result);
```

**Output**

```text
Java, Python, C++
```

### 4. Grouping by

```java
List<String> names = List.of(
    "Ram", "Sam", "Java", "Code"
);

Map<Integer, List<String>> result = names.stream()
    .collect(Collectors.groupingBy(String::length));

System.out.println(result);
```

**Possible output**

```text
{3=[Ram, Sam], 4=[Java, Code]}
```

### 5. Partitioning by

```java
List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);

Map<Boolean, List<Integer>> result = numbers.stream()
    .collect(Collectors.partitioningBy(
        n -> n % 2 == 0
    ));

System.out.println(result);
```

**Possible output**

```text
{false=[1, 3, 5], true=[2, 4, 6]}
```

### 6. Frequency counting

```java
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {

        List<String> fruits = List.of(
            "Apple", "Banana", "Apple", "Mango", "Banana"
        );

        Map<String, Long> frequency = fruits.stream()
            .collect(Collectors.groupingBy(
                Function.identity(),
                Collectors.counting()
            ));

        System.out.println(frequency);
    }
}
```

**Possible output**

```text
{Apple=2, Banana=2, Mango=1}
```

### Important collector methods

| Method | Purpose |
|---|---|
| `toList()` | Collect into a list |
| `toSet()` | Collect into a set |
| `toMap()` | Collect into a map |
| `joining()` | Combine strings |
| `groupingBy()` | Group by a key |
| `partitioningBy()` | Divide into true/false groups |
| `counting()` | Count elements |
| `summingInt()` | Calculate sum |
| `averagingInt()` | Calculate average |
| `summarizingInt()` | Calculate statistical summary |
| `mapping()` | Transform values during collection |

#### Interview point

`Stream.toList()` returns an unmodifiable list.

`Collectors.toList()` does not guarantee a particular implementation or mutability.

When you explicitly require a mutable `ArrayList`, use

```java
.collect(Collectors.toCollection(ArrayList::new));
```
