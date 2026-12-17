---
{
  "schemaVersion": 1,
  "id": "java-core-java-java-fundamentals-scope-of-variables",
  "slug": "scope-of-variables",
  "title": "Scope of variables",
  "order": 9,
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
## 9. Scope of Variables

### 9.1 What is Variable Scope?

Scope defines the region of a program where a variable can be accessed by its name.

### 9.2 Types of Scope

- Class scope
- Instance field access
- Method scope
- Block scope
- Loop scope
- Parameter scope

### 9.3 Class-Level Scope

```java
public class Main {

    static int number = 100;

    public static void display() {

        System.out.println(number);
    }

    public static void main(String[] args) {

        System.out.println(number);

        display();
    }
}
```

Output

```text
100
100
```

The static field can be accessed from both static methods.

### 9.4 Method Scope

```java
public class Main {

    public static void display() {

        int number = 100;

        System.out.println(number);
    }

    public static void main(String[] args) {

        display();

        // System.out.println(number);
        // Compilation error
    }
}
```

The variable `number` is accessible only within its declaring method after its declaration.

### 9.5 Block Scope

```java
public class Main {

    public static void main(String[] args) {

        if (true) {

            int number = 50;

            System.out.println(number);
        }

        // System.out.println(number);
        // Compilation error
    }
}
```

Output

```text
50
```

### 9.6 Loop Scope

```java
public class Main {

    public static void main(String[] args) {

        for (int i = 0; i < 5; i++) {

            System.out.println(i);
        }

        // System.out.println(i);
        // Compilation error
    }
}
```

Output

```text
0
1
2
3
4
```

The loop variable `i` is accessible within the loop.

### 9.7 Parameter Scope

```java
public class Main {

    static void display(int number) {

        System.out.println(number);
    }

    public static void main(String[] args) {

        display(100);
    }
}
```

The parameter `number` is accessible within the method body.

### 9.8 Variable Shadowing

Variable shadowing occurs when a local variable or parameter has the same name as a field.

```java
public class Main {

    int number = 100;

    void display() {

        int number = 50;

        System.out.println(number);

        System.out.println(this.number);
    }

    public static void main(String[] args) {

        Main obj = new Main();

        obj.display();
    }
}
```

Output

```text
50
100
```

#### Explanation

```java
System.out.println(number);
```

Accesses the local variable.

```java
System.out.println(this.number);
```

Accesses the instance variable of the current object.

### 9.9 Scope vs Lifetime

| Scope | Lifetime |
|---|---|
| Determines where a name can be accessed | Determines how long a variable exists |
| Mainly a source-code concept | A runtime concept |
| Controlled by declarations and blocks | Depends on method execution, objects and classes |

### 9.10 Important Interview Question

```java
public class Main {

    static int a;

    public static void main(String[] args) {

        int b;

        System.out.println(a);

        System.out.println(b);
    }
}
```

#### Answer

Compilation error.

- `a` is a static variable and receives the default value `0`.
- `b` is a local variable and has not been initialized.
- Java prevents reading an uninitialized local variable.
- The program cannot execute in this form.
