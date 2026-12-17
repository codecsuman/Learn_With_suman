---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-1-wrapper-classes",
  "slug": "1-wrapper-classes",
  "title": "12.1 Wrapper Classes",
  "order": 22,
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
## 12.1 Wrapper Classes

### What is a Wrapper Class?

A wrapper class represents a primitive data type as an object.

Java collections and generics work with reference types, which is one of the main reasons wrapper classes are necessary.

### Primitive and wrapper mapping

| Primitive type | Wrapper class |
|---|---|
| byte | Byte |
| short | Short |
| int | Integer |
| long | Long |
| float | Float |
| double | Double |
| char | Character |
| boolean | Boolean |

### Example

```java
int number = 100;

Integer object = Integer.valueOf(number);

System.out.println(object);
```

### Why wrapper classes are required

```java
// ArrayList<int> numbers; // Invalid

ArrayList<Integer> numbers = new ArrayList<>();

numbers.add(10);
numbers.add(20);
```

### Important methods

```java
Integer.parseInt("123");

Integer.valueOf("123");

Double.parseDouble("12.5");

Boolean.parseBoolean("true");

Character.isDigit('5');

Character.isLetter('A');

Integer.toBinaryString(10);

Integer.max(10, 20);
```

### parseInt vs valueOf

| `Integer.parseInt()` | `Integer.valueOf()` |
|---|---|
| Returns primitive `int` | Returns an `Integer` object |
| Converts text to integer | Produces a wrapper object |
