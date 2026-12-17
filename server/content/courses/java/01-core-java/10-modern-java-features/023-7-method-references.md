---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-7-method-references",
  "slug": "7-method-references",
  "title": "10.7 Method References",
  "order": 23,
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
## 10.7 Method References

### What is a Method Reference?

A method reference provides a shorter way to refer to an existing method or constructor when it matches a functional interface.

### Syntax

```java
ClassName::methodName
```

### Lambda expression

```java
names.forEach(name -> System.out.println(name));
```

### Method reference

```java
names.forEach(System.out::println);
```

Both perform the same operation.

### Four types of method references

| Type | Syntax | Example |
|---|---|---|
| Static method | `Class::method` | `Integer::parseInt` |
| Particular object method | `object::method` | `System.out::println` |
| Instance method of arbitrary object | `Class::method` | `String::toUpperCase` |
| Constructor | `Class::new` | `ArrayList::new` |

#### Static method reference

```java
Function<String, Integer> convert = Integer::parseInt;

System.out.println(convert.apply("100"));
```

#### Instance method reference

```java
List<String> names = List.of("java", "python");

List<String> result = names.stream()
    .map(String::toUpperCase)
    .toList();

System.out.println(result);
```

**Output**

```text
[JAVA, PYTHON]
```

#### Constructor reference

```java
Supplier<ArrayList<String>> creator = ArrayList::new;

ArrayList<String> list = creator.get();

list.add("Java");

System.out.println(list);
```
