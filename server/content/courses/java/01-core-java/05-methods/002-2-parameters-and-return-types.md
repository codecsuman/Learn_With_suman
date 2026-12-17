---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-2-parameters-and-return-types",
  "slug": "2-parameters-and-return-types",
  "title": "5.2 Parameters and Return Types",
  "order": 2,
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
## 5.2 Parameters and Return Types

### 1. What is a parameter?

A parameter is a variable declared in a method definition that receives a value when the method is called.

```java
static void display(int number) {

    System.out.println(number);
}
```

Here, `number` is a parameter.

### 2. What is an argument?

An argument is the actual expression or value supplied during a method call.

```java
display(100);
```

Here, `100` is an argument.

#### Parameters vs arguments

```java
static void add(int a, int b) {
    System.out.println(a + b);
}

add(10, 20);
```

| Parameters | Arguments |
|---|---|
| `int a` | `10` |
| `int b` | `20` |
| Declared in method definition | Supplied during method calling |
| Also called formal parameters | Also called actual arguments |

---

### 3. What is a return type?

A return type specifies the type of value that a method returns to its caller.

| Return type | Example value |
|---|---|
| `int` | `100` |
| `double` | `99.50` |
| `boolean` | `true` |
| `char` | `'A'` |
| `String` | `"Java"` |
| `int[]` | `{10, 20, 30}` |
| `void` | No value |
| `Student` | A Student object reference |

---

### 4. Four categories of methods

| Type | Parameters | Return value |
|---|---|---|
| Type 1 | No | No |
| Type 2 | Yes | No |
| Type 3 | No | Yes |
| Type 4 | Yes | Yes |

#### Type 1 — No parameters and no return value

```java
public class Main {

    static void welcome() {
        System.out.println("Welcome to Java");
    }

    public static void main(String[] args) {

        welcome();
    }
}
```

**Output**

```text
Welcome to Java
```

The method receives no input and returns no value.

---

#### Type 2 — Parameters and no return value

```java
public class Main {

    static void add(int a, int b) {

        int sum = a + b;

        System.out.println(sum);
    }

    public static void main(String[] args) {

        add(10, 20);
    }
}
```

**Output**

```text
30
```

The method receives input and directly prints the result.

---

#### Type 3 — No parameters and a return value

```java
public class Main {

    static int getNumber() {

        return 100;
    }

    public static void main(String[] args) {

        int result = getNumber();

        System.out.println(result);
    }
}
```

**Output**

```text
100
```

#### Internal working

```java
int result = getNumber();
```

After the method returns, this has the same effect as writing:

```java
int result = 100;
```

---

#### Type 4 — Parameters and a return value

This is particularly important for DSA and LeetCode problems.

```java
public class Main {

    static int add(int a, int b) {

        int sum = a + b;

        return sum;
    }

    public static void main(String[] args) {

        int result = add(10, 20);

        System.out.println(result);
    }
}
```

**Output**

```text
30
```

#### Dry run

| Step | Statement | Result |
|---|---|---|
| 1 | `add(10, 20)` | Method called |
| 2 | `a = 10` | First parameter receives 10 |
| 3 | `b = 20` | Second parameter receives 20 |
| 4 | `sum = a + b` | 30 |
| 5 | `return sum` | Returns 30 |
| 6 | `result = 30` | Stores returned value |
| 7 | `println(result)` | Prints 30 |

---

### 5. Difference between return and print

This is a very important beginner and interview concept.

#### Using print

```java
static void add(int a, int b) {

    System.out.println(a + b);
}
```

```java
add(10, 20);
```

Prints `30` on the screen.

You cannot write:

```java
int result = add(10, 20); // Compilation error
```

Because the method returns `void`.

#### Using return

```java
static int add(int a, int b) {

    return a + b;
}
```

```java
int result = add(10, 20);

System.out.println(result * 2);
```

**Output**

```text
60
```

| Print | Return |
|---|---|
| Displays output | Sends a value to the caller |
| Used for displaying information | Used for further calculations |
| Does not automatically stop execution | Ends the current method execution, subject to `finally` |
| `System.out.println()` returns void | Can return a declared value type |

**For DSA practice, focus on returning answers because most coding platforms expect a returned result.**

---

### 6. Returning different data types

#### Returning boolean

```java
static boolean isEven(int number) {

    return number % 2 == 0;
}
```

```java
System.out.println(isEven(10));
System.out.println(isEven(7));
```

**Output**

```text
true
false
```

#### Returning String

```java
static String getName(String name) {

    return "Hello " + name;
}
```

```java
System.out.println(getName("Suman"));
```

**Output**

```text
Hello Suman
```

#### Returning an array

```java
import java.util.Arrays;

public class Main {

    static int[] getNumbers() {

        int[] arr = {10, 20, 30, 40};

        return arr;
    }

    public static void main(String[] args) {

        int[] result = getNumbers();

        System.out.println(Arrays.toString(result));
    }
}
```

**Output**

```text
[10, 20, 30, 40]
```

---

### 7. Early return

An early return stops a method when a particular condition is satisfied.

```java
static boolean isPositive(int number) {

    if (number <= 0) {
        return false;
    }

    return true;
}
```

This can also be simplified to:

```java
static boolean isPositive(int number) {

    return number > 0;
}
```

#### Early return in a void method

```java
static void checkAge(int age) {

    if (age < 18) {
        System.out.println("Not eligible");
        return;
    }

    System.out.println("Eligible");
}
```

A `void` method can contain an empty `return;` statement.
