---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-3-predicate-consumer-supplier-and-function",
  "slug": "3-predicate-consumer-supplier-and-function",
  "title": "10.3 Predicate, Consumer, Supplier and Function",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Modern Java"
  ],
  "role": "lesson",
  "topicGroup": "Modern Java Features",
  "difficulty": "beginner"
}
---
## 10.3 Predicate, Consumer, Supplier and Function

These predefined functional interfaces are available inside the `java.util.function` package.

```java
import java.util.function.*;
```

### A. Predicate

A Predicate accepts one argument and returns a boolean result.

#### Syntax

```java
Predicate<T>
```

#### Main method

```java
boolean test(T value);
```

#### Example

```java
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {

        Predicate<Integer> isEven = number ->
            number % 2 == 0;

        System.out.println(isEven.test(10));
        System.out.println(isEven.test(7));
    }
}
```

**Output**

```text
true
false
```

#### Predicate chaining

```java
Predicate<Integer> positive = n -> n > 0;

Predicate<Integer> even = n -> n % 2 == 0;

System.out.println(positive.and(even).test(10));
System.out.println(positive.or(even).test(-4));
System.out.println(even.negate().test(5));
```

**Output**

```text
true
true
true
```

| Method | Purpose |
|---|---|
| `test()` | Check a condition |
| `and()` | Both conditions must be true |
| `or()` | At least one condition must be true |
| `negate()` | Reverse the result |

---

### B. Consumer

A Consumer accepts a value and performs an operation without returning a value.

#### Syntax

```java
Consumer<T>
```

#### Main method

```java
void accept(T value);
```

#### Example

```java
Consumer<String> printName = name ->
    System.out.println("Name: " + name);

printName.accept("Suman");
```

**Output**

```text
Name: Suman
```

#### Consumer chaining

```java
Consumer<String> first = name ->
    System.out.println(name);

Consumer<String> second = name ->
    System.out.println(name.toUpperCase());

first.andThen(second).accept("java");
```

**Output**

```text
java
JAVA
```

#### Real-world uses

- Printing information
- Logging
- Updating objects
- Processing collection elements

---

### C. Supplier

A Supplier does not accept an argument and returns a value.

#### Syntax

```java
Supplier<T>
```

#### Main method

```java
T get();
```

#### Example

```java
Supplier<Double> randomNumber = () -> Math.random();

System.out.println(randomNumber.get());
```

**Possible output**

```text
0.754213
```

#### Real-world example

```java
Supplier<String> generateId = () ->
    java.util.UUID.randomUUID().toString();

System.out.println(generateId.get());
```

#### Uses

- Generating IDs
- Creating objects
- Providing default values
- Lazy initialization

---

### D. Function

A Function accepts one value, performs an operation and returns a result.

#### Syntax

```java
Function<T, R>
```

- `T` represents the input type.
- `R` represents the return type.

#### Main method

```java
R apply(T value);
```

#### Example

```java
Function<String, Integer> findLength =
    text -> text.length();

System.out.println(findLength.apply("Java"));
```

**Output**

```text
4
```

#### Function chaining

```java
Function<Integer, Integer> multiply = n -> n * 2;

Function<Integer, Integer> add = n -> n + 5;

System.out.println(multiply.andThen(add).apply(10));

System.out.println(multiply.compose(add).apply(10));
```

**Output**

```text
25
30
```

#### Dry run

| Operation | Calculation | Result |
|---|---|---|
| `andThen()` | `(10 × 2) + 5` | 25 |
| `compose()` | `(10 + 5) × 2` | 30 |

### Most important comparison

| Interface | Input | Output | Method |
|---|---|---|---|
| Predicate | One | Boolean | `test()` |
| Consumer | One | Nothing | `accept()` |
| Supplier | None | Value | `get()` |
| Function | One | Value | `apply()` |
| BiPredicate | Two | Boolean | `test()` |
| BiConsumer | Two | Nothing | `accept()` |
| BiFunction | Two | Value | `apply()` |
| UnaryOperator | One | Same type | `apply()` |
| BinaryOperator | Two | Same type | `apply()` |

**Memory trick**

- Predicate checks.
- Consumer performs.
- Supplier provides.
- Function transforms.
