---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-stream-api-8f0b71415e",
  "slug": "stream-api",
  "title": "Stream API",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2571,
  "sourceEndLine": 2657,
  "sourceHeading": "Stream API"
}
---
### 10.4 Stream API

A stream is a pipeline for processing data from a source such as a collection or array.

Streams allow declarative operations such as filtering, mapping, sorting and aggregation.
Without Stream API

```java
List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6);

List<Integer> result = new ArrayList<>();

for (int number : numbers) {

    if (number % 2 == 0) {

        result.add(number * number);
    }
}

System.out.println(result);
```

With Stream API
List&lt;Integer&gt; result = numbers.stream()
    .filter(n -&gt; n % 2 == 0)
    .map(n -&gt; n * n)
    .collect(Collectors.toList());


```java
System.out.println(result);
```


### Output:

[4, 16, 36]
Stream pipeline
Source — List1
2
3
4
5
6
↓ filter(n → n % 2 == 0)
2
4
6
↓ map(n → n × n)
4
16
36
↓ collect(toList())
[4, 16, 36]
Intermediate operations
Intermediate operations return a stream and are generally lazy.

| Method | Purpose |
| --- | --- |
| filter() | Select elements |
| map() | Transform elements |
| flatMap() | Flatten nested values |
| sorted() | Sort values |
| distinct() | Remove duplicates |
| limit() | Limit number of elements |
| skip() | Skip first elements |
| peek() | Observe elements, primarily for debugging |

Terminal operations
Terminal operations trigger stream processing and consume the stream.

| Method | Purpose |
| --- | --- |
| forEach() | Perform action |
| collect() | Collect results |
| reduce() | Combine elements |
| count() | Count elements |
| min() | Minimum |
| max() | Maximum |
| findFirst() | First element |
| findAny() | Any element |
| anyMatch() | At least one match |
| allMatch() | All elements match |
| noneMatch() | No elements match |

Other important examples
numbers.stream()
       .distinct()
       .sorted()
       .forEach(System.out::println);
long count = numbers.stream()
    .filter(n -&gt; n &gt; 3)
    .count();
Stream vs Collection

| Collection | Stream |
| --- | --- |
| Stores elements | Processes elements |
| Reusable | Normally consumed only once |
| Operations are generally eager | Intermediate operations are lazy |
| Data structure | Processing pipeline |

Parallel streams
numbers.parallelStream()
       .forEach(System.out::println);
Parallel streams can distribute work across threads. However, they are not automatically faster and require careful handling of shared mutable state and ordering.
