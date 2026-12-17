---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-20-generics",
  "slug": "20-generics",
  "title": "9.20 Generics",
  "order": 45,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "intermediate"
}
---
## 9.20 Generics

### What are Generics?

Generics allow classes, interfaces and methods to operate with specified types while providing compile-time type checking.

### Without Generics

```java
ArrayList list = new ArrayList();

list.add("Java");
list.add(100);

String s = (String) list.get(1);
```

This causes a ClassCastException at runtime.

### With Generics

```java
ArrayList<String> list = new ArrayList<>();

list.add("Java");

// list.add(100); // Compile-time error

String s = list.get(0);
```

### Benefits

- Type safety.
- Code reusability.
- Compile-time error detection.
- Reduced explicit casting.
- Improved readability.

### 1. Generic Class

```java
class Box<T> {

    private T value;

    public void setValue(T value) {

        this.value = value;
    }

    public T getValue() {

        return value;
    }
}

public class Main {

    public static void main(String[] args) {

        Box<Integer> numberBox = new Box<>();

        numberBox.setValue(100);

        System.out.println(numberBox.getValue());

        Box<String> textBox = new Box<>();

        textBox.setValue("Java");

        System.out.println(textBox.getValue());
    }
}
```

**Output**

```text
100
Java
```

### Common Generic Type Parameters

| Symbol | Meaning |
|---|---|
| T | Type |
| E | Element |
| K | Key |
| V | Value |
| N | Number |
| S | Additional type |
| ? | Unknown type |

### 2. Generic Method

```java
public class Main {

    static <T> void printArray(T[] arr) {

        for (T element : arr) {

            System.out.println(element);
        }
    }

    public static void main(String[] args) {

        Integer[] numbers = {1, 2, 3};

        String[] names = {"Java", "Python"};

        printArray(numbers);

        printArray(names);
    }
}
```

### 3. Multiple Generic Parameters

```java
class Pair<K, V> {

    K key;
    V value;

    Pair(K key, V value) {

        this.key = key;
        this.value = value;
    }
}
```

```java
Pair<Integer, String> pair =
    new Pair<>(101, "Suman");
```

### 4. Bounded Generics

Restricts the allowed types.

```java
class Calculator<T extends Number> {

    double square(T number) {

        return number.doubleValue()
                * number.doubleValue();
    }
}
```

```java
Calculator<Integer> calculator = new Calculator<>();

System.out.println(calculator.square(5));
```

**Output**

```text
25.0
```

### 5. Wildcards

#### Unbounded Wildcard

```java
static void printList(List<?> list) {

    for (Object value : list) {

        System.out.println(value);
    }
}
```

Accepts lists of any element type.

#### Upper Bounded Wildcard

```java
static double sum(List<? extends Number> list) {

    double total = 0;

    for (Number number : list) {

        total += number.doubleValue();
    }

    return total;
}
```

Accepts lists such as:

```java
List<Integer>
List<Double>
List<Float>
```

#### Lower Bounded Wildcard

```java
static void addNumbers(List<? super Integer> list) {

    list.add(10);
    list.add(20);
}
```

Accepts lists such as:

```java
List<Integer>
List<Number>
List<Object>
```

### PECS Principle

**Producer Extends, Consumer Super**

| Wildcard | Usage |
|---|---|
| `<?>` | Unknown element type |
| `<? extends Number>` | Read Number values |
| `<? super Integer>` | Add Integer values |

### 6. Type Erasure

Java implements generics primarily through type erasure.

The compiler checks generic types and removes most generic type information from executable instructions, inserting casts where necessary.

```java
List<String> names = new ArrayList<>();

List<Integer> numbers = new ArrayList<>();

System.out.println(
    names.getClass() == numbers.getClass()
);
```

**Output**

```text
true
```

### Generic Restrictions

```java
// Invalid
// List<int> numbers;

// Valid
List<Integer> numbers = new ArrayList<>();
```

Other restrictions include:

- Cannot directly instantiate `new T()`.
- Cannot directly create `new T[10]`.
- Cannot use `instanceof List<String>`.
- Cannot overload methods whose signatures become identical after type erasure.
- `List<Integer>` is not a subtype of `List<Number>`.
