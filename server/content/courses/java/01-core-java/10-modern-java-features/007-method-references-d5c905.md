---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-method-references-d5c90564fc",
  "slug": "method-references",
  "title": "Method references",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2761,
  "sourceEndLine": 2778,
  "sourceHeading": "Method References"
}
---
### 10.7 Method References

Method references provide a shorter syntax for lambdas that call existing methods.
Lambda

```java
names.forEach(name -> System.out.println(name));
```

Method reference

```java
names.forEach(System.out::println);
```

Four types

| Type | Example |
| --- | --- |
| Static method | Integer::parseInt |
| Instance method of a particular object | System.out::println |
| Instance method of an arbitrary object | String::length |
| Constructor reference | ArrayList::new |


### Example


```java
List<String> values = Arrays.asList("10", "20", "30");

List<Integer> result = values.stream()
    .map(Integer::parseInt)
    .collect(Collectors.toList());
```
