---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-7-annotations",
  "slug": "7-annotations",
  "title": "12.7 Annotations",
  "order": 28,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "intermediate"
}
---
## 12.7 Annotations

### What is an Annotation?

An annotation provides metadata about Java code.

Compilers, frameworks and runtime tools can use this metadata.

### Built-in annotations

| Annotation | Purpose |
|---|---|
| `@Override` | Verify method overriding |
| `@Deprecated` | Mark an API as deprecated |
| `@SuppressWarnings` | Suppress specified compiler warnings |
| `@FunctionalInterface` | Validate a functional interface |
| `@SafeVarargs` | Assert safe handling of generic varargs |

### Example

```java
class Parent {

    void display() {
        System.out.println("Parent");
    }
}

class Child extends Parent {

    @Override
    void display() {
        System.out.println("Child");
    }
}
```

### Custom annotation

```java
import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Developer {

    String name();

    int version() default 1;
}
```

### Usage

```java
class Application {

    @Developer(name = "Suman", version = 2)
    public void execute() {
        System.out.println("Application running");
    }
}
```

### Retention policies

| Policy | Availability |
|---|---|
| SOURCE | Source code only |
| CLASS | Stored in class files |
| RUNTIME | Available through runtime reflection |

### Meta-annotations

- `@Target`
- `@Retention`
- `@Documented`
- `@Inherited`
- `@Repeatable`

Annotations are heavily used in Spring Boot, Hibernate and JUnit.
