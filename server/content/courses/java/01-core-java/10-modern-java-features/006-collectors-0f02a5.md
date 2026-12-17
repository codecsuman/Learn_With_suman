---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-collectors-0f02a57550",
  "slug": "collectors",
  "title": "Collectors",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2713,
  "sourceEndLine": 2760,
  "sourceHeading": "Collectors"
}
---
### 10.6 Collectors

Collectors converts stream elements into lists, sets, maps, strings and grouped results.

```java
import java.util.stream.Collectors;
```

Convert to List
List&lt;Integer&gt; result = numbers.stream()
    .filter(n -&gt; n &gt; 3)
    .collect(Collectors.toList());
Convert to Set
Set&lt;Integer&gt; unique = numbers.stream()
    .collect(Collectors.toSet());
Join strings

```java
List<String> names = Arrays.asList("Java", "DSA", "SQL");

String result = names.stream()
    .collect(Collectors.joining(", "));
```

Result: Java, DSA, SQL
Grouping
Map&lt;Integer, List&lt;String&gt;&gt; result = names.stream()
    .collect(Collectors.groupingBy(String::length));

### Logical result:


### 3 -&gt; [DSA, SQL]


### 4 -&gt; [Java]

Frequency counting

```java
List<String> words = Arrays.asList(
    "Java", "SQL", "Java", "DSA"
);

Map<String, Long> frequency = words.stream()
    .collect(Collectors.groupingBy(
        Function.identity(),
        Collectors.counting()
    ));
```

Partitioning
Map&lt;Boolean, List&lt;Integer&gt;&gt; result = numbers.stream()
    .collect(Collectors.partitioningBy(
        n -&gt; n % 2 == 0
    ));
Important collectors

| Collector | Purpose |
| --- | --- |
| toList() | Collect into a list |
| toSet() | Collect into a set |
| toMap() | Collect key-value pairs |
| groupingBy() | Group by classifier |
| partitioningBy() | Divide using boolean condition |
| counting() | Count elements |
| summingInt() | Integer summation |
| averagingInt() | Calculate average |
| joining() | Join strings |
