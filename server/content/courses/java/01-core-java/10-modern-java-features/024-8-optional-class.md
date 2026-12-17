---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-8-optional-class",
  "slug": "8-optional-class",
  "title": "10.8 Optional Class",
  "order": 24,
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
## 10.8 Optional Class

### What is Optional?

`Optional` is a container that may contain a non-null value or may be empty.

It helps represent missing results explicitly and reduces unnecessary null checks.

### Creating Optional objects

```java
import java.util.Optional;

Optional<String> first = Optional.of("Java");

Optional<String> second = Optional.ofNullable(null);

Optional<String> third = Optional.empty();
```

| Method | Behavior |
|---|---|
| `of()` | Requires a non-null value |
| `ofNullable()` | Accepts null and returns empty when null |
| `empty()` | Creates an empty Optional |

### Example

```java
import java.util.Optional;

public class Main {
    public static void main(String[] args) {

        String name = null;

        Optional<String> optional =
            Optional.ofNullable(name);

        System.out.println(optional.orElse("Guest"));
    }
}
```

**Output**

```text
Guest
```

### Important methods

```java
Optional<String> name = Optional.of("Suman");
```

```java
name.isPresent();
```

Checks whether a value exists.

```java
name.isEmpty();
```

Checks whether the Optional is empty.

```java
name.ifPresent(System.out::println);
```

Performs an action if a value exists.

```java
name.orElse("Guest");
```

Provides a default value.

```java
name.orElseGet(() -> "Guest");
```

Generates a default value only when needed.

```java
name.orElseThrow();
```

Throws an exception when empty.

```java
name.map(String::toUpperCase);
```

Transforms the contained value.

### `orElse()` vs `orElseGet()`

| `orElse()` | `orElseGet()` |
|---|---|
| Evaluates the fallback expression immediately | Evaluates the supplier when empty |
| Accepts a value | Accepts a Supplier |
| Suitable for simple defaults | Suitable for expensive fallback operations |

Avoid calling `get()` without ensuring that a value exists because it can throw `NoSuchElementException`.
