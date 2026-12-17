---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-4-method-overloading",
  "slug": "4-method-overloading",
  "title": "5.4 Method Overloading",
  "order": 4,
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
## 5.4 Method Overloading

### 1. What is method overloading?

Method overloading means defining multiple methods with the same name but different parameter lists.

It is an example of **compile-time polymorphism**.

The compiler determines which method to call based on the arguments and their compile-time types.

### 2. Ways to achieve method overloading

- Changing the number of parameters.
- Changing the data types of parameters.
- Changing the order of different parameter types.

---

### 3. Changing the number of parameters

```java
public class Main {

    static int add(int a, int b) {

        return a + b;
    }

    static int add(int a, int b, int c) {

        return a + b + c;
    }

    public static void main(String[] args) {

        System.out.println(add(10, 20));

        System.out.println(add(10, 20, 30));
    }
}
```

**Output**

```text
30
60
```

| Method call | Selected method |
|---|---|
| `add(10, 20)` | `add(int, int)` |
| `add(10, 20, 30)` | `add(int, int, int)` |

---

### 4. Changing parameter data types

```java
public class Main {

    static int add(int a, int b) {

        return a + b;
    }

    static double add(double a, double b) {

        return a + b;
    }

    public static void main(String[] args) {

        System.out.println(add(10, 20));

        System.out.println(add(10.5, 20.5));
    }
}
```

**Output**

```text
30
31.0
```

---

### 5. Changing parameter order

```java
public class Main {

    static void display(int age, String name) {

        System.out.println(age + " " + name);
    }

    static void display(String name, int age) {

        System.out.println(name + " " + age);
    }

    public static void main(String[] args) {

        display(22, "Suman");

        display("Suman", 22);
    }
}
```

**Output**

```text
22 Suman
Suman 22
```

---

### 6. Can we overload methods by changing only the return type?

**No.**

```java
static int add(int a, int b) {

    return a + b;
}

static double add(int a, int b) {

    return a + b;
}
```

This produces a compilation error because both methods have the same signature.

### 7. What is a method signature?

For the methods covered here, a method signature consists of the method name and its ordered parameter types.

```java
public static int add(int a, int b)
```

Its signature is:

```java
add(int, int)
```

The following components do not distinguish overloaded methods by themselves.

- Return type
- Access modifier
- Parameter names
- `static` keyword
- `throws` clause

#### Example

```java
static int add(int a, int b) {
    return a + b;
}

static int add(int x, int y) {
    return x + y;
}
```

This produces a compilation error because changing parameter names does not change the signature.

---

### 8. Type promotion in method overloading

Java can automatically convert certain smaller primitive types into larger compatible types.

```java
public class Main {

    static void show(int number) {

        System.out.println("Integer method");
    }

    static void show(double number) {

        System.out.println("Double method");
    }

    public static void main(String[] args) {

        byte a = 10;

        show(a);
        show(10);
        show(10.5);
        show('A');
    }
}
```

**Output**

```text
Integer method
Integer method
Double method
Integer method
```

#### Explanation

| Argument | Original type | Selected method |
|---|---|---|
| `a` | byte | int |
| `10` | int | int |
| `10.5` | double | double |
| `'A'` | char | int |

#### Primitive widening conversions

```text
byte → short → int → long → float → double

char → int → long → float → double
```

`boolean` does not participate in numeric conversions.

---

### 9. Method overloading ambiguity

Sometimes Java cannot determine which overloaded method should execute.

```java
static void show(int a, double b) {

    System.out.println("Method 1");
}

static void show(double a, int b) {

    System.out.println("Method 2");
}
```

Calling:

```java
show(10, 20);
```

Produces a compilation error.

Both methods require one widening conversion, and neither method is more specific overall.

#### Solution

```java
show(10, 20.0);

show(10.0, 20);
```
