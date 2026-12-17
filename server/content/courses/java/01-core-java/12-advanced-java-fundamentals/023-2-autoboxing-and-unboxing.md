---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-2-autoboxing-and-unboxing",
  "slug": "2-autoboxing-and-unboxing",
  "title": "12.2 Autoboxing and Unboxing",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "beginner"
}
---
## 12.2 Autoboxing and Unboxing

### Autoboxing

Automatic conversion of a primitive value into its corresponding wrapper object.

```java
int number = 10;

Integer object = number;
```

Equivalent conversion

```java
Integer object = Integer.valueOf(number);
```

### Unboxing

Automatic conversion of a wrapper object into its corresponding primitive value.

```java
Integer object = 20;

int number = object;
```

Equivalent conversion

```java
int number = object.intValue();
```

### Example

```java
List<Integer> numbers = new ArrayList<>();

numbers.add(10); // Autoboxing

int value = numbers.get(0); // Unboxing
```

### Important interview question

```java
Integer a = 100;
Integer b = 100;

Integer c = 200;
Integer d = 200;

System.out.println(a == b);

System.out.println(c == d);

System.out.println(c.equals(d));
```

**Typical output**

```text
true
false
true
```

Java guarantees caching for these constant integer boxing values between `-128` and `127`. Implementations may cache additional values.

Use `equals()` to compare wrapper values.

### Null unboxing problem

```java
Integer number = null;

int value = number;
```

This throws `NullPointerException`.
