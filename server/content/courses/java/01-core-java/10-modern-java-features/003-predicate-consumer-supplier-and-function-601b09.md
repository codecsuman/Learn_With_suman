---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-predicate-consumer-supplier-and-function-601b0970db",
  "slug": "predicate-consumer-supplier-and-function",
  "title": "Predicate, Consumer, Supplier and Function",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2507,
  "sourceEndLine": 2570,
  "sourceHeading": "Predicate, Consumer, Supplier and Function"
}
---
### 10.3 Predicate, Consumer, Supplier and Function

These are built-in functional interfaces under java.util.function.
Predicate&lt;T&gt;
Input T
boolean
Checks a condition.test(value)
Consumer&lt;T&gt;
Input T
void
Performs an action.accept(value)
Supplier&lt;T&gt;
No input
Output T
Supplies a value.get()
Function&lt;T,R&gt;
Input T
Output R
Transforms a value.apply(value)
Predicate example

```java
import java.util.function.Predicate;

Predicate<Integer> isEven = n -> n % 2 == 0;

System.out.println(isEven.test(10)); // true
```


### Combining conditions:


```java
Predicate<Integer> positive = n -> n > 0;
Predicate<Integer> even = n -> n % 2 == 0;

Predicate<Integer> condition = positive.and(even);

System.out.println(condition.test(8)); // true
```

Consumer example

```java
import java.util.function.Consumer;

Consumer<String> print = s -> System.out.println(s);

print.accept("Java");
```

Supplier example

```java
import java.util.function.Supplier;

Supplier<String> message = () -> "Hello Java";

System.out.println(message.get());
```

Function example

```java
import java.util.function.Function;

Function<String, Integer> length = s -> s.length();

System.out.println(length.apply("Java")); // 4
```


### Function composition:


```java
Function<Integer, Integer> doubleIt = x -> x * 2;
Function<Integer, Integer> square = x -> x * x;

System.out.println(
    doubleIt.andThen(square).apply(3)
);
```

Output: 36, because 3 is doubled to 6, then squared.
Additional useful interfaces

| Interface | Purpose |
| --- | --- |
| BiPredicate&lt;T,U&gt; | Two inputs, boolean result |
| BiConsumer&lt;T,U&gt; | Two inputs, no result |
| BiFunction&lt;T,U,R&gt; | Two inputs, one result |
| UnaryOperator&lt;T&gt; | Input and result of same type |
| BinaryOperator&lt;T&gt; | Two inputs and result of same type |
