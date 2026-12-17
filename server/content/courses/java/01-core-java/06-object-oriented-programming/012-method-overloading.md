---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-method-overloading",
  "slug": "method-overloading",
  "title": "12. Method Overloading",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Object-Oriented Programming"
  ],
  "role": "lesson",
  "topicGroup": "Object-Oriented Programming",
  "difficulty": "beginner"
}
---
## 12. Method Overloading

### 12.1 What is Method Overloading?

Method overloading means defining multiple methods with the same name and different parameter lists.

It is an example of compile-time polymorphism.

### 12.2 Different number of parameters

```java
class Calculator {

    int add(int a, int b) {

        return a + b;
    }

    int add(int a, int b, int c) {

        return a + b + c;
    }
}

public class Main {

    public static void main(String[] args) {

        Calculator calculator = new Calculator();

        System.out.println(calculator.add(10, 20));

        System.out.println(calculator.add(10, 20, 30));
    }
}
```

#### Output

```text
30
60
```

### 12.3 Different parameter types

```java
class Calculator {

    int add(int a, int b) {

        return a + b;
    }

    double add(double a, double b) {

        return a + b;
    }
}
```

```java
Calculator obj = new Calculator();

System.out.println(obj.add(10, 20));

System.out.println(obj.add(10.5, 20.5));
```

#### Output

```text
30
31.0
```

### 12.4 Different order of parameters

```java
class Display {

    void show(int age, String name) {

        System.out.println(age + " " + name);
    }

    void show(String name, int age) {

        System.out.println(name + " " + age);
    }
}
```

### 12.5 Can we overload by changing only the return type?

```java
class Calculator {

    int add(int a, int b) {
        return a + b;
    }

    // Invalid overload
    // double add(int a, int b) {
    //     return a + b;
    // }
}
```

**Answer:** No. Return type alone does not distinguish overloaded method signatures.

### 12.6 Method overloading with type promotion

```java
class Demo {

    void show(long number) {

        System.out.println("Long method");
    }

    void show(double number) {

        System.out.println("Double method");
    }
}

public class Main {

    public static void main(String[] args) {

        Demo obj = new Demo();

        obj.show(10);
    }
}
```

#### Output

```text
Long method
```

The integer argument can be widened to both `long` and `double`. Java selects the more specific applicable overload, `long`.

### 12.7 Ambiguous method overloading

```java
class Demo {

    void show(String value) { }

    void show(Integer value) { }
}
```

```java
Demo obj = new Demo();

// obj.show(null);
// Compilation error
```

Both methods can accept `null`, and neither parameter type is more specific than the other.
