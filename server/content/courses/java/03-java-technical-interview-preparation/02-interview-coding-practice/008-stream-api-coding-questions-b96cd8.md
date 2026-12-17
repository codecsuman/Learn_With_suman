---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-interview-cod-stream-api-coding-questions-b96cd8fa61",
  "slug": "stream-api-coding-questions",
  "title": "Stream API coding questions",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18539,
  "sourceEndLine": 18574,
  "sourceHeading": "Stream API coding questions"
}
---
### 8. Stream API coding questions

List&lt;Integer&gt; nums =

```java
        Arrays.asList(5, 2, 8, 2, 10, 3);
```


### Find even numbers:

List&lt;Integer&gt; result = nums.stream()
        .filter(n -&gt; n % 2 == 0)
        .collect(Collectors.toList());

### Square every number:

List&lt;Integer&gt; result = nums.stream()
        .map(n -&gt; n * n)
        .collect(Collectors.toList());

### Remove duplicates and sort:

List&lt;Integer&gt; result = nums.stream()
        .distinct()
        .sorted()
        .collect(Collectors.toList());

### Find the second-largest distinct element:

Optional&lt;Integer&gt; result = nums.stream()
        .distinct()
        .sorted(Comparator.reverseOrder())
        .skip(1)
        .findFirst();

### Count element frequency:

Map&lt;Integer, Long&gt; result = nums.stream()
        .collect(Collectors.groupingBy(
                n -&gt; n,
                Collectors.counting()
        ));

### More practice:

- Group employees by department.
- Find the highest salary.
- Calculate average salary.
- Partition even and odd numbers.
- Convert a list into a map.
- Sort employees by multiple fields.
- Flatten nested lists using flatMap().
