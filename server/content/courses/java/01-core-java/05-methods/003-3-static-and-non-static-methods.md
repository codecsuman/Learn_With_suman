---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-3-static-and-non-static-methods",
  "slug": "3-static-and-non-static-methods",
  "title": "5.3 Static and Non-Static Methods",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Methods"
  ],
  "role": "lesson",
  "topicGroup": "Methods",
  "difficulty": "beginner"
}
---
## 5.3 Static and Non-Static Methods

### 1. What is a static method?

A static method belongs to the class. It can be called using the class name without creating an object.

#### Syntax

```java
static returnType methodName() {
    // Code
}
```

#### Example

```java
class Calculator {

    static int add(int a, int b) {

        return a + b;
    }
}

public class Main {

    public static void main(String[] args) {

        int result = Calculator.add(10, 20);

        System.out.println(result);
    }
}
```

**Output**

```text
30
```

#### Explanation

```java
Calculator.add(10, 20);
```

- `Calculator` is the class name.
- `add()` is a static method.
- No Calculator object is required.

Java's `Math` class provides many static methods.

```java
Math.sqrt(25);
Math.max(10, 20);
Math.pow(2, 3);
```

---

### 2. What is a non-static method?

A non-static method belongs to an instance of a class. It is also called an **instance method**.

It requires an object on which it can execute.

#### Example

```java
class Student {

    String name;

    void display() {

        System.out.println(name);
    }
}

public class Main {

    public static void main(String[] args) {

        // Create an object
        Student s1 = new Student();

        // Assign a name
        s1.name = "Suman";

        // Call the instance method
        s1.display();
    }
}
```

**Output**

```text
Suman
```

#### Understanding object creation

```java
Student s1 = new Student();
```

| Component | Meaning |
|---|---|
| `Student` | Reference type |
| `s1` | Reference variable |
| `new` | Creates an object |
| `Student()` | Constructor invocation |
| `s1.display()` | Calls the instance method |

---

### 3. Multiple objects example

```java
class Student {

    String name;

    void display() {

        System.out.println(name);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();
        Student s2 = new Student();

        s1.name = "Suman";
        s2.name = "Rahul";

        s1.display();
        s2.display();
    }
}
```

**Output**

```text
Suman
Rahul
```

The same method works with different objects and their individual data.

---

### 4. Static vs non-static methods

| Static method | Non-static method |
|---|---|
| Belongs to the class | Invoked on an object |
| Uses `static` keyword | Does not use `static` |
| Object creation is unnecessary for calling | Requires an object |
| Called using class name | Called using object reference |
| Cannot directly access instance members | Can directly access instance and static members |
| Cannot use `this` | Can use `this` |
| Can be overloaded | Can be overloaded |
| Can be hidden in subclasses | Can be overridden when eligible |

---

### 5. Can a static method access a non-static variable?

It cannot directly access an instance variable without an object reference.

#### Incorrect code

```java
public class Main {

    int number = 100;

    public static void main(String[] args) {

        System.out.println(number); // Error
    }
}
```

**Compilation error**

```text
non-static variable number cannot be referenced
from a static context
```

#### Correct code

```java
public class Main {

    int number = 100;

    public static void main(String[] args) {

        Main obj = new Main();

        System.out.println(obj.number);
    }
}
```

**Output**

```text
100
```

### 6. Method accessibility rules

| Calling method | Called method | Directly possible? |
|---|---|---|
| Static | Static | Yes |
| Static | Non-static | No, requires an object |
| Non-static | Static | Yes |
| Non-static | Non-static | Yes, on the current object |

### 7. Why is the main method static?

The traditional Java entry point is:

```java
public static void main(String[] args)
```

| Keyword | Purpose |
|---|---|
| `public` | Makes the method accessible to the launcher |
| `static` | Allows execution without creating an object |
| `void` | Returns no value |
| `main` | Entry method name |
| `String[] args` | Receives command-line arguments |

The traditional `main()` method is static so that Java can start executing it without first creating an instance of the class.

Modern Java also supports alternative entry-point forms, but the traditional format is widely used in placement preparation.
