---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-12-sealed-classes",
  "slug": "12-sealed-classes",
  "title": "10.12 Sealed Classes",
  "order": 28,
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
## 10.12 Sealed Classes

### What is a Sealed Class?

A sealed class restricts which classes are allowed to directly extend it.

It became a standard feature in Java 17.

### Example

```java
sealed class Vehicle permits Car, Bike {}

final class Car extends Vehicle {}

final class Bike extends Vehicle {}
```

The following declaration produces a compilation error.

```java
// class Bus extends Vehicle {}
```

`Bus` is absent from the permitted subclasses.

### Important keywords

| Keyword | Meaning |
|---|---|
| `sealed` | Restricts direct inheritance |
| `permits` | Specifies allowed subclasses |
| `final` | Prevents further inheritance |
| `non-sealed` | Allows unrestricted further inheritance |

### Example with different subclass types

```java
sealed class Animal permits Dog, Cat {}

final class Dog extends Animal {}

non-sealed class Cat extends Animal {}

class PersianCat extends Cat {}
```

### Real-world uses

- Payment methods
- User roles
- Order statuses represented by different classes
- Restricted business domain models
