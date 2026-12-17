---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-generics-4619f67eb1",
  "slug": "generics",
  "title": "Generics",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2246,
  "sourceEndLine": 2310,
  "sourceHeading": "Generics"
}
---
### 9.20 Generics

Generics provide compile-time type safety.
Without generics
ArrayList list = new ArrayList();


```java
list.add("Java");
list.add(100);
```

This raw type permits incompatible elements and can cause runtime problems.
With generics

```java
ArrayList<String> list = new ArrayList<>();

list.add("Java");
// list.add(100); // Compilation error
```

Generic class

```java
class Box<T> {

    private T value;

    public void set(T value) {
        this.value = value;
    }

    public T get() {
        return value;
    }
}
Box<Integer> b1 = new Box<>();
b1.set(100);

Box<String> b2 = new Box<>();
b2.set("Java");
```

Generic method
static &lt;T&gt; void printArray(T[] arr) {


```java
    for (T element : arr) {
        System.out.println(element);
    }
}
```

Bounded types

```java
class Calculator<T extends Number> {

    T number;
}
```

Now T must be a subclass of Number or Number itself.
Wildcards

| Syntax | Meaning |
| --- | --- |
| &lt;?&gt; | Unknown type |
| &lt;? extends Number&gt; | Number or subtype |
| &lt;? super Integer&gt; | Integer or supertype |

PECS principle
- Producer Extends: Use extends when reading values of a particular type.
- Consumer Super: Use super when adding values of a particular type.

```java
static void readNumbers(List<? extends Number> list) {

    for (Number n : list) {
        System.out.println(n);
    }
}

static void addNumbers(List<? super Integer> list) {

    list.add(10);
    list.add(20);
}
```

Generics are largely implemented using type erasure, meaning generic type parameters are mostly erased during compilation.
