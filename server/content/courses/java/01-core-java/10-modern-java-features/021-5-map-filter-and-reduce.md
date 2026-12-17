---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-5-map-filter-and-reduce",
  "slug": "5-map-filter-and-reduce",
  "title": "10.5 Map, Filter and Reduce",
  "order": 21,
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
## 10.5 Map, Filter and Reduce

These are three of the most important Stream API operations for interviews.

### A. Filter

Used to select elements based on a condition.

```java
List<Integer> numbers = List.of(1, 2, 3, 4, 5);

List<Integer> result = numbers.stream()
    .filter(n -> n % 2 == 0)
    .toList();

System.out.println(result);
```

**Output**

```text
[2, 4]
```

### B. Map

Used to transform each element.

```java
List<Integer> numbers = List.of(1, 2, 3, 4, 5);

List<Integer> squares = numbers.stream()
    .map(n -> n * n)
    .toList();

System.out.println(squares);
```

**Output**

```text
[1, 4, 9, 16, 25]
```

### C. Reduce

Used to combine multiple elements into a single result.

```java
List<Integer> numbers = List.of(1, 2, 3, 4, 5);

int sum = numbers.stream()
    .reduce(0, (a, b) -> a + b);

System.out.println(sum);
```

**Output**

```text
15
```

### Dry run of reduce

```java
.reduce(0, (a, b) -> a + b)
```

| Iteration | Accumulator | Current value | Result |
|---|---:|---:|---:|
| 1 | 0 | 1 | 1 |
| 2 | 1 | 2 | 3 |
| 3 | 3 | 3 | 6 |
| 4 | 6 | 4 | 10 |
| 5 | 10 | 5 | 15 |

The first argument, `0`, is the identity value for addition.

### Combined example

**Problem**

Find the sum of the squares of all even numbers.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> numbers = List.of(
            1, 2, 3, 4, 5, 6
        );

        int result = numbers.stream()

            // Select even numbers
            .filter(n -> n % 2 == 0)

            // Calculate squares
            .map(n -> n * n)

            // Calculate total
            .reduce(0, Integer::sum);

        System.out.println(result);
    }
}
```

**Output**

```text
56
```

### Step-by-step dry run

| Stage | Result |
|---|---|
| Original list | `[1, 2, 3, 4, 5, 6]` |
| Filter | `[2, 4, 6]` |
| Map | `[4, 16, 36]` |
| Reduce | `4 + 16 + 36` |
| Final answer | `56` |

**Time complexity:** O(n)

**Auxiliary space complexity:** O(1) for this sequential pipeline, excluding the input and temporary boxing allocations.
