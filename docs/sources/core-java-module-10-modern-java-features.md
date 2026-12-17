# Module 10: Modern Java Features

Modern Java features help developers write cleaner, shorter, more maintainable and efficient code. These concepts are particularly important for Java backend development, Spring Boot, enterprise applications and technical interviews.

For these modules, use **Java 21 or later** so that you can practice all the features covered, including virtual threads.

## Java feature version overview

| Feature | Introduced as a standard feature |
|---|---|
| Lambda expressions | Java 8 |
| Functional interfaces annotation | Java 8 |
| Stream API | Java 8 |
| Optional | Java 8 |
| Method references | Java 8 |
| Date and Time API | Java 8 |
| Default interface methods | Java 8 |
| CompletableFuture | Java 8 |
| Switch expressions | Java 14 |
| Records | Java 16 |
| Sealed classes | Java 17 |
| Virtual threads | Java 21 |

---

# 10.1 Lambda Expressions

## What is a Lambda Expression?

A lambda expression is a short way of implementing the single abstract method of a functional interface.

It allows us to pass behavior as an argument, store behavior in variables and process collections more easily.

## Syntax

```java
(parameters) -> expression
```

Or

```java
(parameters) -> {
    // Multiple statements
    return result;
};
```

## Traditional approach

```java
interface Calculator {
    int add(int a, int b);
}

public class Main {
    public static void main(String[] args) {

        Calculator calculator = new Calculator() {
            @Override
            public int add(int a, int b) {
                return a + b;
            }
        };

        System.out.println(calculator.add(10, 20));
    }
}
```

**Output**

```text
30
```

## Using a Lambda Expression

```java
interface Calculator {
    int add(int a, int b);
}

public class Main {
    public static void main(String[] args) {

        Calculator calculator = (a, b) -> a + b;

        System.out.println(calculator.add(10, 20));
    }
}
```

**Output**

```text
30
```

## Code explanation

```java
Calculator calculator = (a, b) -> a + b;
```

| Part | Meaning |
|---|---|
| `Calculator` | Functional interface |
| `calculator` | Reference variable |
| `(a, b)` | Input parameters |
| `->` | Lambda operator |
| `a + b` | Expression whose result is returned |

Java understands that `a` and `b` are integers from the method declared inside the interface.

## Types of Lambda Expressions

### 1. Without parameters

```java
Runnable task = () -> System.out.println("Hello Java");

task.run();
```

### 2. With one parameter

```java
Consumer<String> greet = name ->
    System.out.println("Hello " + name);

greet.accept("Suman");
```

### 3. With multiple parameters

```java
BiFunction<Integer, Integer, Integer> multiply =
    (a, b) -> a * b;

System.out.println(multiply.apply(5, 4));
```

### 4. With multiple statements

```java
Calculator calculator = (a, b) -> {
    int result = a + b;
    return result;
};
```

The examples using predefined functional interfaces require the following import.

```java
import java.util.function.*;
```

## Lambda with collections

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<String> names = List.of(
            "Suman", "Rahul", "Amit"
        );

        names.forEach(name -> System.out.println(name));
    }
}
```

**Output**

```text
Suman
Rahul
Amit
```

## Important rules

- A lambda requires a functional interface as its target type.
- Parameter types can usually be inferred.
- A single expression does not require braces.
- Local variables captured by a lambda must be final or effectively final.
- A lambda uses the surrounding meaning of `this`.

## Interview question

**Can a lambda expression modify a local variable declared outside it?**

It cannot reassign a captured local variable.

```java
int count = 10;

Runnable task = () -> {
    // count++;   // Compilation error
};
```

However, it can modify the contents of a captured mutable object.

---

# 10.2 Functional Interfaces

## What is a Functional Interface?

A functional interface contains exactly one abstract method, after accounting for inherited methods and methods corresponding to public methods of `Object`.

It can also contain multiple default, static and private methods.

## Example

```java
@FunctionalInterface
interface Greeting {

    void sayHello();

    default void welcome() {
        System.out.println("Welcome");
    }

    static void information() {
        System.out.println("Greeting Interface");
    }
}
```

## Implementation

```java
public class Main {
    public static void main(String[] args) {

        Greeting greeting = () ->
            System.out.println("Hello Java");

        greeting.sayHello();
        greeting.welcome();

        Greeting.information();
    }
}
```

**Output**

```text
Hello Java
Welcome
Greeting Interface
```

## Why use `@FunctionalInterface`?

It tells the compiler to verify that the interface satisfies the functional interface rules.

```java
@FunctionalInterface
interface Test {

    void display();

    // void show(); // Compilation error
}
```

The annotation is optional but recommended.

## Common functional interfaces

| Interface | Purpose |
|---|---|
| Runnable | Execute a task |
| Callable | Execute a task and return a result |
| Comparator | Compare two objects |
| Predicate | Check a condition |
| Consumer | Consume a value |
| Supplier | Supply a value |
| Function | Transform a value |

---

# 10.3 Predicate, Consumer, Supplier and Function

These predefined functional interfaces are available inside the `java.util.function` package.

```java
import java.util.function.*;
```

## A. Predicate

A Predicate accepts one argument and returns a boolean result.

### Syntax

```java
Predicate<T>
```

### Main method

```java
boolean test(T value);
```

### Example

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

### Predicate chaining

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

## B. Consumer

A Consumer accepts a value and performs an operation without returning a value.

### Syntax

```java
Consumer<T>
```

### Main method

```java
void accept(T value);
```

### Example

```java
Consumer<String> printName = name ->
    System.out.println("Name: " + name);

printName.accept("Suman");
```

**Output**

```text
Name: Suman
```

### Consumer chaining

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

### Real-world uses

- Printing information
- Logging
- Updating objects
- Processing collection elements

---

## C. Supplier

A Supplier does not accept an argument and returns a value.

### Syntax

```java
Supplier<T>
```

### Main method

```java
T get();
```

### Example

```java
Supplier<Double> randomNumber = () -> Math.random();

System.out.println(randomNumber.get());
```

**Possible output**

```text
0.754213
```

### Real-world example

```java
Supplier<String> generateId = () ->
    java.util.UUID.randomUUID().toString();

System.out.println(generateId.get());
```

### Uses

- Generating IDs
- Creating objects
- Providing default values
- Lazy initialization

---

## D. Function

A Function accepts one value, performs an operation and returns a result.

### Syntax

```java
Function<T, R>
```

- `T` represents the input type.
- `R` represents the return type.

### Main method

```java
R apply(T value);
```

### Example

```java
Function<String, Integer> findLength =
    text -> text.length();

System.out.println(findLength.apply("Java"));
```

**Output**

```text
4
```

### Function chaining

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

### Dry run

| Operation | Calculation | Result |
|---|---|---|
| `andThen()` | `(10 × 2) + 5` | 25 |
| `compose()` | `(10 + 5) × 2` | 30 |

## Most important comparison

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

---

# 10.4 Stream API

## What is a Stream?

The Stream API is used to process sequences of data through operations such as filtering, sorting, transformation and aggregation.

A stream processes data from a source such as a collection or array. It does not store the elements itself.

## Without Stream API

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);

        List<Integer> result = new ArrayList<>();

        for (int number : numbers) {

            if (number % 2 == 0) {
                result.add(number);
            }
        }

        System.out.println(result);
    }
}
```

## With Stream API

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);

        List<Integer> result = numbers.stream()
            .filter(number -> number % 2 == 0)
            .toList();

        System.out.println(result);
    }
}
```

**Output**

```text
[2, 4, 6]
```

## Stream processing architecture

```mermaid
flowchart TD
    A["Data source"] --> B["Create stream"]
    B --> C["Intermediate operations"]
    C --> D["Terminal operation"]
    D --> E["Final result"]
```

## Types of stream operations

### 1. Intermediate operations

Intermediate operations return another stream and are generally lazy.

| Method | Purpose |
|---|---|
| `filter()` | Select matching elements |
| `map()` | Transform elements |
| `sorted()` | Sort elements |
| `distinct()` | Remove duplicates |
| `limit()` | Restrict the number of elements |
| `skip()` | Skip elements |
| `flatMap()` | Flatten nested streams |
| `peek()` | Observe elements during processing |

### 2. Terminal operations

Terminal operations produce a result or perform a final action.

| Method | Purpose |
|---|---|
| `collect()` | Collect results |
| `toList()` | Create an unmodifiable list |
| `forEach()` | Perform an action |
| `count()` | Count elements |
| `reduce()` | Combine elements |
| `min()` | Find minimum |
| `max()` | Find maximum |
| `findFirst()` | Find first element |
| `anyMatch()` | Check whether any element matches |
| `allMatch()` | Check whether all elements match |
| `noneMatch()` | Check whether no elements match |

## Creating streams

```java
import java.util.*;
import java.util.stream.*;

List<Integer> list = List.of(1, 2, 3);

Stream<Integer> stream1 = list.stream();

Stream<Integer> stream2 = Stream.of(10, 20, 30);

int[] array = {1, 2, 3};

IntStream stream3 = Arrays.stream(array);

IntStream stream4 = IntStream.rangeClosed(1, 10);
```

## Lazy evaluation

```java
List<Integer> numbers = List.of(1, 2, 3, 4);

Stream<Integer> stream = numbers.stream()
    .filter(n -> {
        System.out.println("Checking " + n);
        return n % 2 == 0;
    });
```

At this point, nothing is printed.

```java
stream.forEach(System.out::println);
```

**Output**

```text
Checking 1
Checking 2
2
Checking 3
Checking 4
4
```

The terminal operation starts processing the stream.

## Important rules

- A stream can be consumed only once.
- Intermediate operations are lazy.
- Stream operations generally leave the original collection unchanged.
- Avoid modifying the stream source during processing.
- Parallel streams do not guarantee faster execution.

---

# 10.5 Map, Filter and Reduce

These are three of the most important Stream API operations for interviews.

## A. Filter

Used to select elements based on a condition.

```java
List<Integer> numbers = List.of(1, 2, 3, 4, 5);

List<Integer> result = numbers.stream()
    .filter(n -> n % 2 == 0)
    .toList();

System.out.println(result);
```

**Output**

```text
[2, 4]
```

## B. Map

Used to transform each element.

```java
List<Integer> numbers = List.of(1, 2, 3, 4, 5);

List<Integer> squares = numbers.stream()
    .map(n -> n * n)
    .toList();

System.out.println(squares);
```

**Output**

```text
[1, 4, 9, 16, 25]
```

## C. Reduce

Used to combine multiple elements into a single result.

```java
List<Integer> numbers = List.of(1, 2, 3, 4, 5);

int sum = numbers.stream()
    .reduce(0, (a, b) -> a + b);

System.out.println(sum);
```

**Output**

```text
15
```

## Dry run of reduce

```java
.reduce(0, (a, b) -> a + b)
```

| Iteration | Accumulator | Current value | Result |
|---|---:|---:|---:|
| 1 | 0 | 1 | 1 |
| 2 | 1 | 2 | 3 |
| 3 | 3 | 3 | 6 |
| 4 | 6 | 4 | 10 |
| 5 | 10 | 5 | 15 |

The first argument, `0`, is the identity value for addition.

## Combined example

**Problem**

Find the sum of the squares of all even numbers.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> numbers = List.of(
            1, 2, 3, 4, 5, 6
        );

        int result = numbers.stream()

            // Select even numbers
            .filter(n -> n % 2 == 0)

            // Calculate squares
            .map(n -> n * n)

            // Calculate total
            .reduce(0, Integer::sum);

        System.out.println(result);
    }
}
```

**Output**

```text
56
```

## Step-by-step dry run

| Stage | Result |
|---|---|
| Original list | `[1, 2, 3, 4, 5, 6]` |
| Filter | `[2, 4, 6]` |
| Map | `[4, 16, 36]` |
| Reduce | `4 + 16 + 36` |
| Final answer | `56` |

**Time complexity:** O(n)

**Auxiliary space complexity:** O(1) for this sequential pipeline, excluding the input and temporary boxing allocations.

---

# 10.6 Collectors

## What are Collectors?

Collectors provide predefined ways of accumulating stream elements into collections, strings, groups and summary results.

```java
import java.util.stream.Collectors;
```

## 1. Collect into a List

```java
List<Integer> result = List.of(1, 2, 3, 4)
    .stream()
    .filter(n -> n > 2)
    .collect(Collectors.toList());
```

**Result**

```text
[3, 4]
```

## 2. Collect into a Set

```java
Set<Integer> result = List.of(1, 2, 2, 3, 3)
    .stream()
    .collect(Collectors.toSet());
```

The resulting set contains `1`, `2` and `3`. Its iteration order is unspecified.

## 3. Joining strings

```java
List<String> names = List.of("Java", "Python", "C++");

String result = names.stream()
    .collect(Collectors.joining(", "));

System.out.println(result);
```

**Output**

```text
Java, Python, C++
```

## 4. Grouping by

```java
List<String> names = List.of(
    "Ram", "Sam", "Java", "Code"
);

Map<Integer, List<String>> result = names.stream()
    .collect(Collectors.groupingBy(String::length));

System.out.println(result);
```

**Possible output**

```text
{3=[Ram, Sam], 4=[Java, Code]}
```

## 5. Partitioning by

```java
List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);

Map<Boolean, List<Integer>> result = numbers.stream()
    .collect(Collectors.partitioningBy(
        n -> n % 2 == 0
    ));

System.out.println(result);
```

**Possible output**

```text
{false=[1, 3, 5], true=[2, 4, 6]}
```

## 6. Frequency counting

```java
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {

        List<String> fruits = List.of(
            "Apple", "Banana", "Apple", "Mango", "Banana"
        );

        Map<String, Long> frequency = fruits.stream()
            .collect(Collectors.groupingBy(
                Function.identity(),
                Collectors.counting()
            ));

        System.out.println(frequency);
    }
}
```

**Possible output**

```text
{Apple=2, Banana=2, Mango=1}
```

## Important collector methods

| Method | Purpose |
|---|---|
| `toList()` | Collect into a list |
| `toSet()` | Collect into a set |
| `toMap()` | Collect into a map |
| `joining()` | Combine strings |
| `groupingBy()` | Group by a key |
| `partitioningBy()` | Divide into true/false groups |
| `counting()` | Count elements |
| `summingInt()` | Calculate sum |
| `averagingInt()` | Calculate average |
| `summarizingInt()` | Calculate statistical summary |
| `mapping()` | Transform values during collection |

### Interview point

`Stream.toList()` returns an unmodifiable list.

`Collectors.toList()` does not guarantee a particular implementation or mutability.

When you explicitly require a mutable `ArrayList`, use

```java
.collect(Collectors.toCollection(ArrayList::new));
```

---

# 10.7 Method References

## What is a Method Reference?

A method reference provides a shorter way to refer to an existing method or constructor when it matches a functional interface.

## Syntax

```java
ClassName::methodName
```

## Lambda expression

```java
names.forEach(name -> System.out.println(name));
```

## Method reference

```java
names.forEach(System.out::println);
```

Both perform the same operation.

## Four types of method references

| Type | Syntax | Example |
|---|---|---|
| Static method | `Class::method` | `Integer::parseInt` |
| Particular object method | `object::method` | `System.out::println` |
| Instance method of arbitrary object | `Class::method` | `String::toUpperCase` |
| Constructor | `Class::new` | `ArrayList::new` |

### Static method reference

```java
Function<String, Integer> convert = Integer::parseInt;

System.out.println(convert.apply("100"));
```

### Instance method reference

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

### Constructor reference

```java
Supplier<ArrayList<String>> creator = ArrayList::new;

ArrayList<String> list = creator.get();

list.add("Java");

System.out.println(list);
```

---

# 10.8 Optional Class

## What is Optional?

`Optional` is a container that may contain a non-null value or may be empty.

It helps represent missing results explicitly and reduces unnecessary null checks.

## Creating Optional objects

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

## Example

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

## Important methods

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

## `orElse()` vs `orElseGet()`

| `orElse()` | `orElseGet()` |
|---|---|
| Evaluates the fallback expression immediately | Evaluates the supplier when empty |
| Accepts a value | Accepts a Supplier |
| Suitable for simple defaults | Suitable for expensive fallback operations |

Avoid calling `get()` without ensuring that a value exists because it can throw `NoSuchElementException`.

---

# 10.9 Default and Static Interface Methods

Before Java 8, interfaces could not declare default and static methods with implementations in the way they can today.

## Default method

A default method contains an implementation that implementing classes can inherit or override.

## Static method

A static interface method belongs to the interface and is called using its name.

```java
interface Vehicle {

    void start();

    default void stop() {
        System.out.println("Vehicle stopped");
    }

    static void information() {
        System.out.println("Vehicle information");
    }
}

class Car implements Vehicle {

    @Override
    public void start() {
        System.out.println("Car started");
    }
}

public class Main {
    public static void main(String[] args) {

        Car car = new Car();

        car.start();
        car.stop();

        Vehicle.information();
    }
}
```

**Output**

```text
Car started
Vehicle stopped
Vehicle information
```

## Comparison

| Feature | Default method | Static method |
|---|---|---|
| Has implementation | Yes | Yes |
| Inherited by implementing class | Yes | No |
| Can be overridden | Yes | No |
| Called using | Object | Interface name |

## Default method conflict

```java
interface A {
    default void show() {
        System.out.println("A");
    }
}

interface B {
    default void show() {
        System.out.println("B");
    }
}

class Test implements A, B {

    @Override
    public void show() {
        A.super.show();
        B.super.show();
    }
}
```

When two unrelated interfaces provide the same default method, the implementing class must resolve the conflict.

---

# 10.10 Date and Time API

Java 8 introduced the `java.time` package for working with dates, times, time zones and durations.

Its main date and time classes are immutable and thread-safe.

```java
import java.time.*;
import java.time.format.DateTimeFormatter;
```

## Important classes

| Class | Purpose |
|---|---|
| LocalDate | Date without time |
| LocalTime | Time without date |
| LocalDateTime | Date and time without zone |
| ZonedDateTime | Date and time with time zone |
| Instant | A point on the timeline |
| Period | Date-based difference |
| Duration | Time-based difference |
| DateTimeFormatter | Formatting and parsing |

## Current date and time

```java
LocalDate date = LocalDate.now();

LocalTime time = LocalTime.now();

LocalDateTime dateTime = LocalDateTime.now();

System.out.println(date);
System.out.println(time);
System.out.println(dateTime);
```

## Create a specific date

```java
LocalDate date = LocalDate.of(2026, 12, 17);

System.out.println(date);
```

**Output**

```text
2026-12-17
```

## Add and subtract dates

```java
LocalDate date = LocalDate.of(2026, 12, 17);

System.out.println(date.plusDays(10));

System.out.println(date.minusMonths(2));

System.out.println(date.plusYears(1));
```

**Output**

```text
2026-12-27
2026-10-17
2027-12-17
```

## Date formatting

```java
LocalDate date = LocalDate.of(2026, 12, 17);

DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("dd-MM-yyyy");

System.out.println(date.format(formatter));
```

**Output**

```text
17-12-2026
```

## Calculate age

```java
LocalDate birthDate = LocalDate.of(2003, 5, 10);

LocalDate referenceDate = LocalDate.of(2026, 12, 17);

int age = Period.between(
    birthDate, referenceDate
).getYears();

System.out.println(age);
```

**Output**

```text
23
```

## Work with time zones

```java
ZonedDateTime indiaTime = ZonedDateTime.now(
    ZoneId.of("Asia/Kolkata")
);

System.out.println(indiaTime);
```

## Period vs Duration

| Period | Duration |
|---|---|
| Date-based | Time-based |
| Years, months and days | Seconds and nanoseconds |
| Useful for age calculation | Useful for elapsed time |

---

# 10.11 Records

## What is a Record?

A record is a special type of Java class designed to represent a fixed set of data values with a concise declaration.

Records became a standard feature in Java 16.

## Traditional class

```java
class Student {

    private final int id;
    private final String name;

    public Student(int id, String name) {
        this.id = id;
        this.name = name;
    }

    public int id() {
        return id;
    }

    public String name() {
        return name;
    }
}
```

## Using a record

```java
record Student(int id, String name) {}
```

Java automatically provides the following members.

- Private final component fields
- Canonical constructor
- Accessor methods
- `equals()`
- `hashCode()`
- `toString()`

## Example

```java
record Student(int id, String name) {}

public class Main {
    public static void main(String[] args) {

        Student student = new Student(101, "Suman");

        System.out.println(student.id());
        System.out.println(student.name());
        System.out.println(student);
    }
}
```

**Output**

```text
101
Suman
Student[id=101, name=Suman]
```

## Record with validation

```java
record Student(int id, String name) {

    public Student {

        if (id <= 0) {
            throw new IllegalArgumentException(
                "Invalid student ID"
            );
        }
    }
}
```

## Important rules

- Records are implicitly final.
- Records can implement interfaces.
- Records cannot extend another user-defined class.
- Records can contain methods and static fields.
- Records provide shallow immutability.
- Mutable components require defensive copying when deep immutability is needed.

---

# 10.12 Sealed Classes

## What is a Sealed Class?

A sealed class restricts which classes are allowed to directly extend it.

It became a standard feature in Java 17.

## Example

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

## Important keywords

| Keyword | Meaning |
|---|---|
| `sealed` | Restricts direct inheritance |
| `permits` | Specifies allowed subclasses |
| `final` | Prevents further inheritance |
| `non-sealed` | Allows unrestricted further inheritance |

## Example with different subclass types

```java
sealed class Animal permits Dog, Cat {}

final class Dog extends Animal {}

non-sealed class Cat extends Animal {}

class PersianCat extends Cat {}
```

## Real-world uses

- Payment methods
- User roles
- Order statuses represented by different classes
- Restricted business domain models

---

# 10.13 Switch Expressions

Switch expressions allow a switch to return a value.

## Traditional switch

```java
int day = 2;

String result;

switch (day) {

    case 1:
        result = "Monday";
        break;

    case 2:
        result = "Tuesday";
        break;

    default:
        result = "Invalid";
}
```

## Modern switch expression

```java
int day = 2;

String result = switch (day) {

    case 1 -> "Monday";
    case 2 -> "Tuesday";
    case 3 -> "Wednesday";

    default -> "Invalid";
};

System.out.println(result);
```

**Output**

```text
Tuesday
```

## Multiple cases

```java
int day = 6;

String result = switch (day) {

    case 1, 2, 3, 4, 5 -> "Weekday";

    case 6, 7 -> "Weekend";

    default -> "Invalid";
};
```

## Yield keyword

`yield` returns a value from a block inside a switch expression.

```java
int number = 5;

int result = switch (number) {

    case 5 -> {
        int square = number * number;
        yield square;
    }

    default -> 0;
};

System.out.println(result);
```

**Output**

```text
25
```

---

# Module 10 — Practice Programming Questions

| No. | Problem | Difficulty |
|---|---|---|
| 1 | Check even or odd using Predicate | Easy |
| 2 | Add two numbers using lambda | Easy |
| 3 | Print names using Consumer | Easy |
| 4 | Generate random IDs using Supplier | Easy |
| 5 | Convert strings to uppercase using Function | Easy |
| 6 | Find even numbers using streams | Easy |
| 7 | Find squares of numbers | Easy |
| 8 | Calculate sum using reduce | Easy |
| 9 | Remove duplicates using streams | Easy |
| 10 | Sort employees by salary | Medium |
| 11 | Find second-highest distinct salary | Medium |
| 12 | Count character frequency | Medium |
| 13 | Find duplicate elements | Medium |
| 14 | Group employees by department | Medium |
| 15 | Find highest-paid employee by department | Medium |
| 16 | Find the first non-repeating character | Medium |
| 17 | Flatten a nested list | Medium |
| 18 | Calculate age using Date API | Easy |
| 19 | Handle missing user details using Optional | Easy |
| 20 | Implement a payment hierarchy using sealed classes | Medium |
