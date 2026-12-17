---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-variables-and-constants",
  "slug": "variables-and-constants",
  "title": "Variables and constants",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Fundamentals"
  ],
  "role": "lesson",
  "topicGroup": "Java Fundamentals",
  "difficulty": "beginner"
}
---
## 4. Variables and Constants

### 4.1 What is a Variable?

A variable is a named storage location used to hold a value during program execution.

#### Syntax

```java
dataType variableName = value;
```

Example

```java
int age = 22;
```

| Component | Meaning |
|---|---|
| int | Data type |
| age | Variable name |
| = | Assignment operator |
| 22 | Value |

### 4.2 Variable Declaration

```java
int age;
```

### 4.3 Variable Initialization

```java
age = 22;
```

### 4.4 Declaration and Initialization

```java
int age = 22;
```

### 4.5 Variable Reassignment

```java
int age = 22;

age = 23;

System.out.println(age);
```

Output

```text
23
```

### 4.6 Types of Variables

Java has three commonly discussed categories of variables.

1. Local variables
2. Instance variables
3. Static variables

#### Local Variable

A variable declared inside a method, constructor or block.

```java
public class Main {

    public static void main(String[] args) {

        int age = 22;

        System.out.println(age);
    }
}
```

Local variables must be definitely assigned before being read.

#### Instance Variable

A variable declared inside a class but outside methods, without the `static` keyword.

```java
class Student {

    String name;
    int age;
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();
        Student s2 = new Student();

        s1.name = "Rahul";
        s2.name = "Suman";

        System.out.println(s1.name);
        System.out.println(s2.name);
    }
}
```

Output

```text
Rahul
Suman
```

Each object has its own copy of instance variables.

#### Static Variable

A variable declared using the `static` keyword.

```java
class Student {

    String name;

    static String college = "ABC College";
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();
        Student s2 = new Student();

        s1.name = "Rahul";
        s2.name = "Suman";

        System.out.println(s1.name);
        System.out.println(s2.name);

        System.out.println(Student.college);
    }
}
```

Output

```text
Rahul
Suman
ABC College
```

Static variables belong to the class and are shared by its instances.

### 4.7 Difference Between Variables

| Feature | Local | Instance | Static |
|---|---|---|---|
| Declared inside method | Yes | No | No |
| Belongs to | Method or block execution | Object | Class |
| Default value | No | Yes | Yes |
| Shared between objects | No | No | Yes |
| Access | Variable name | Object reference | Class name |
| Created | During block execution | During object creation | During class preparation and initialization |

### 4.8 Constants in Java

A constant is commonly declared using the `final` keyword.

```java
final double PI = 3.14159;
```

Reassignment is prohibited.

```java
final int MAX = 100;

MAX = 200; // Compilation error
```

#### Class-level Constant

```java
public class Main {

    static final double PI = 3.14159;

    public static void main(String[] args) {

        double radius = 5;

        double area = PI * radius * radius;

        System.out.println(area);
    }
}
```

Output

```text
78.53975
```

#### Important Interview Concept

A final reference cannot be reassigned, but the referenced object may still be mutable.

```java
final int[] numbers = {10, 20, 30};

numbers[0] = 100; // Allowed

// numbers = new int[5]; // Not allowed

System.out.println(numbers[0]);
```

Output

```text
100
```

### 4.9 The var Keyword

Java supports local variable type inference using `var`.

```java
var age = 22;
var name = "Suman";
var salary = 45000.50;
```

The compiler determines the types.

```java
var age = 22;

// age = "Hello"; // Compilation error
```

Java remains statically typed.
