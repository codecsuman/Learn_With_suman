---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-functional-interfaces-1f3e64526e",
  "slug": "functional-interfaces",
  "title": "Functional interfaces",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2467,
  "sourceEndLine": 2506,
  "sourceHeading": "Functional Interfaces"
}
---
### 10.2 Functional Interfaces

A functional interface is an interface with exactly one abstract method, excluding declarations corresponding to public methods of Object.

```java
@FunctionalInterface
interface Greeting {

    void greet(String name);
}
```


### Implementation:

Greeting greeting = name -&gt;

```java
    System.out.println("Hello " + name);

greeting.greet("Suman");
```


### Output:

Hello Suman
A functional interface may contain default and static methods.

```java
@FunctionalInterface
interface Task {

    void execute();

    default void start() {

        System.out.println("Starting");
    }

    static void info() {

        System.out.println("Task interface");
    }
}
```

Common built-in functional interfaces

| Interface | Abstract method |
| --- | --- |
| Runnable | run() |
| Callable | call() |
| Comparator | compare() |
| Predicate | test() |
| Consumer | accept() |
| Supplier | get() |
| Function | apply() |

The @FunctionalInterface annotation is optional, but it allows the compiler to verify the single-abstract-method requirement.
