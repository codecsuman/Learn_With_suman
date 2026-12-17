---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-6-variable-arguments-varargs",
  "slug": "6-variable-arguments-varargs",
  "title": "5.6 Variable Arguments (Varargs)",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Methods"
  ],
  "role": "lesson",
  "topicGroup": "Methods",
  "difficulty": "intermediate"
}
---
## 5.6 Variable Arguments (Varargs)

### 1. What are variable arguments?

Varargs allow a method to accept zero or more arguments of a specified type.

Varargs were introduced in Java 5.

#### Without varargs

```java
static int add(int a, int b) {

    return a + b;
}

static int add(int a, int b, int c) {

    return a + b + c;
}

static int add(int a, int b, int c, int d) {

    return a + b + c + d;
}
```

We need multiple overloaded methods to accept different argument counts this way.

#### With varargs

```java
static int add(int... numbers) {

    int sum = 0;

    for (int number : numbers) {

        sum += number;
    }

    return sum;
}
```

This single method can accept different numbers of integer arguments.

---

### 2. Varargs syntax

```java
returnType methodName(dataType... variableName) {
    // Code
}
```

#### Examples

```java
int... numbers

String... names

double... prices

char... letters
```

---

### 3. Complete varargs program

```java
public class Main {

    static int add(int... numbers) {

        // Initialize sum
        int sum = 0;

        // Traverse all arguments
        for (int number : numbers) {

            sum += number;
        }

        // Return final result
        return sum;
    }

    public static void main(String[] args) {

        System.out.println(add());

        System.out.println(add(10));

        System.out.println(add(10, 20));

        System.out.println(add(10, 20, 30));

        System.out.println(add(1, 2, 3, 4, 5));
    }
}
```

**Output**

```text
0
10
30
60
15
```

---

### 4. How varargs work internally

Inside the method, the varargs parameter behaves as an array.

```java
add(10, 20, 30);
```

Java effectively supplies:

```java
add(new int[]{10, 20, 30});
```

Therefore, we can access the values using indexes and the `length` property.

```java
static void display(int... numbers) {

    System.out.println(numbers.length);

    for (int i = 0; i < numbers.length; i++) {

        System.out.println(numbers[i]);
    }
}
```

#### Dry run

For:

```java
add(10, 20, 30, 40);
```

| Iteration | number | Previous sum | Updated sum |
|---|---:|---:|---:|
| 1 | 10 | 0 | 10 |
| 2 | 20 | 10 | 30 |
| 3 | 30 | 30 | 60 |
| 4 | 40 | 60 | 100 |

Final result is `100`.

---

### 5. Varargs with normal parameters

```java
public class Main {

    static void display(String name, int... marks) {

        System.out.println("Student = " + name);

        for (int mark : marks) {

            System.out.println(mark);
        }
    }

    public static void main(String[] args) {

        display("Suman", 80, 90, 75, 85);
    }
}
```

**Output**

```text
Student = Suman
80
90
75
85
```

---

### 6. Rules of varargs

#### Rule 1 — Only one varargs parameter is allowed

Incorrect:

```java
static void show(int... a, int... b) {
}
```

Correct:

```java
static void show(int... a) {
}
```

#### Rule 2 — Varargs must be the last parameter

Incorrect:

```java
static void show(int... numbers, String name) {
}
```

Correct:

```java
static void show(String name, int... numbers) {
}
```

#### Rule 3 — Varargs can accept zero arguments

```java
show();
```

This works for a method such as:

```java
static void show(int... numbers) {

    System.out.println(numbers.length);
}
```

**Output**

```text
0
```

#### Rule 4 — An existing array can be passed

```java
int[] arr = {10, 20, 30};

System.out.println(add(arr));
```

**Output**

```text
60
```

#### Rule 5 — Array and varargs declarations cannot have the same signature

```java
static void show(int[] arr) {
}

static void show(int... arr) {
}
```

This produces a compilation error because both declarations have the same parameter type, `int[]`.

---

### 7. Varargs and method overloading

```java
public class Main {

    static void show(int a) {

        System.out.println("Normal method");
    }

    static void show(int... a) {

        System.out.println("Varargs method");
    }

    public static void main(String[] args) {

        show(10);

        show(10, 20);

        show();
    }
}
```

**Output**

```text
Normal method
Varargs method
Varargs method
```

Java considers applicable fixed-arity methods before it resorts to variable-arity invocation.
