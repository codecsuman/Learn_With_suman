---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-map-filter-and-reduce-233e620d3f",
  "slug": "map-filter-and-reduce",
  "title": "Map, filter and reduce",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2658,
  "sourceEndLine": 2712,
  "sourceHeading": "Map, Filter and Reduce"
}
---
### 10.5 Map, Filter and Reduce

These are the three most important Stream API operations.
Map
Transforms each element into another value.
List&lt;Integer&gt; squares = numbers.stream()
    .map(n -&gt; n * n)
    .collect(Collectors.toList());
Filter
Keeps elements satisfying a condition.
List&lt;Integer&gt; even = numbers.stream()
    .filter(n -&gt; n % 2 == 0)
    .collect(Collectors.toList());
Reduce
Combines elements into a single result.
int sum = numbers.stream()
    .reduce(0, (a, b) -&gt; a + b);
Dry run of reduce

### Input:

[1, 2, 3, 4]

| Accumulator | Current element | New accumulator |
| --- | --- | --- |
| 0 | 1 | 1 |
| 1 | 2 | 3 |
| 3 | 3 | 6 |
| 6 | 4 | 10 |

Interactive stream pipeline
1
2
3
4
5
6
7
8
Filter conditionEven numbers2
4
6
8
Map transformationSquareDoubleUnchanged
4
16
36
64
reduce(0, Integer::sum)4 + 16 + 36 + 64
120
FlatMap
Used to flatten nested collections.

```java
List<List<Integer>> nested = Arrays.asList(
    Arrays.asList(1, 2),
    Arrays.asList(3, 4)
);

List<Integer> result = nested.stream()
    .flatMap(List::stream)
    .collect(Collectors.toList());
```

Result: [1, 2, 3, 4]
