---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-optional-class-267f4c48cf",
  "slug": "optional-class",
  "title": "Optional class",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2779,
  "sourceEndLine": 2804,
  "sourceHeading": "Optional Class"
}
---
### 10.8 Optional Class

Optional represents a value that may or may not be present.

```java
Optional<String> name = Optional.of("Java");

System.out.println(name.isPresent()); // true
```

Creating Optional objects

```java
Optional<String> empty = Optional.empty();

Optional<String> present = Optional.of("Java");

Optional<String> nullable = Optional.ofNullable(null);
Optional.of(null) throws a NullPointerException.
```

Providing a default

```java
String result = nullable.orElse("Unknown");
```

Executing a supplier when absent

```java
String result = nullable.orElseGet(() -> "Default");
```

Throwing an exception

```java
String result = nullable.orElseThrow(
```

    () -&gt; new IllegalStateException(&quot;Value missing&quot;)
);
Transformation

```java
Optional<Integer> length = present.map(String::length);
```

orElse() vs orElseGet()
- orElse() evaluates its argument even if the Optional contains a value.
- orElseGet() invokes the supplier only when the Optional is empty.
Optional is especially useful for method return values when absence is an expected outcome.
