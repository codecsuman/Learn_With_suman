---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-important-oop-output-based-interview-questions",
  "slug": "important-oop-output-based-interview-questions",
  "title": "22. Important OOP Output-Based Interview Questions",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Object-Oriented Programming"
  ],
  "role": "lesson",
  "topicGroup": "Object-Oriented Programming",
  "difficulty": "intermediate"
}
---
## 22. Important OOP Output-Based Interview Questions

### Question 1 — Constructor execution order

```java
class A {

    A() {
        System.out.println("A");
    }
}

class B extends A {

    B() {
        System.out.println("B");
    }
}

class C extends B {

    C() {
        System.out.println("C");
    }
}

public class Main {

    public static void main(String[] args) {

        new C();
    }
}
```

#### Output

```text
A
B
C
```

The parent constructors execute before the remaining child constructor statements.

---

### Question 2 — Runtime polymorphism

```java
class A {

    void display() {
        System.out.println("A");
    }
}

class B extends A {

    @Override
    void display() {
        System.out.println("B");
    }
}

public class Main {

    public static void main(String[] args) {

        A obj = new B();

        obj.display();
    }
}
```

#### Output

```text
B
```

The actual object determines which overridden instance method executes.

---

### Question 3 — Variable hiding

```java
class A {

    int value = 10;
}

class B extends A {

    int value = 20;
}

public class Main {

    public static void main(String[] args) {

        A obj = new B();

        System.out.println(obj.value);
    }
}
```

#### Output

```text
10
```

Fields are selected according to the reference's compile-time type.

---

### Question 4 — Static method hiding

```java
class A {

    static void display() {

        System.out.println("A");
    }
}

class B extends A {

    static void display() {

        System.out.println("B");
    }
}

public class Main {

    public static void main(String[] args) {

        A obj = new B();

        obj.display();
    }
}
```

#### Output

```text
A
```

Static methods are resolved using the compile-time type. Calling them through the class name is recommended.

---

### Question 5 — Static block and constructor

```java
class Demo {

    static {

        System.out.println("Static block");
    }

    {

        System.out.println("Instance block");
    }

    Demo() {

        System.out.println("Constructor");
    }
}

public class Main {

    public static void main(String[] args) {

        new Demo();

        new Demo();
    }
}
```

#### Output

```text
Static block
Instance block
Constructor
Instance block
Constructor
```

The static block executes once during class initialization. The instance block executes for each object.
