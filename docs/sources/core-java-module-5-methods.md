Methods are one of the most important concepts in Java. They are used extensively in object-oriented programming, DSA, backend development and placement coding interviews.

## Module syllabus

| No. | Topic | Importance |
|---|---|---|
| 5.1 | Method declaration and calling | ⭐⭐⭐⭐⭐ |
| 5.2 | Parameters and return types | ⭐⭐⭐⭐⭐ |
| 5.3 | Static and non-static methods | ⭐⭐⭐⭐⭐ |
| 5.4 | Method overloading | ⭐⭐⭐⭐⭐ |
| 5.5 | Pass by value | ⭐⭐⭐⭐⭐ |
| 5.6 | Variable arguments (Varargs) | ⭐⭐⭐⭐ |
| 5.7 | Recursion fundamentals | ⭐⭐⭐⭐⭐ |
| 5.8 | Practice programming questions | ⭐⭐⭐⭐⭐ |
| 5.9 | Interview questions and MCQs | ⭐⭐⭐⭐⭐ |

---

# 5.1 Method Declaration and Calling

## 1. What is a method?

A method is a block of code that performs a specific task and executes when it is called.

We can write a method once and call it multiple times whenever required.

### Real-life example

Consider a calculator application. It performs different operations.

- Addition
- Subtraction
- Multiplication
- Division

We can create a separate method for every operation.

```java
add();
subtract();
multiply();
divide();
```

Each method has its own responsibility.

## 2. Why do we need methods?

### Without methods

```java
public class Main {
    public static void main(String[] args) {

        int a = 10;
        int b = 20;

        System.out.println(a + b);

        int c = 30;
        int d = 40;

        System.out.println(c + d);

        int e = 50;
        int f = 60;

        System.out.println(e + f);
    }
}
```

### With methods

```java
public class Main {

    static void add(int a, int b) {
        System.out.println(a + b);
    }

    public static void main(String[] args) {

        add(10, 20);
        add(30, 40);
        add(50, 60);
    }
}
```

**Output**

```text
30
70
110
```

### Advantages of methods

- Code reusability
- Reduced code duplication
- Better readability
- Easier debugging
- Easier maintenance
- Modular programming
- Easier unit testing
- Better code organization

---

## 3. Types of methods in Java

### A. Predefined methods

Methods already provided by Java libraries.

```java
System.out.println("Hello");

Math.sqrt(25);

Math.max(10, 20);

Math.abs(-50);

"Java".length();
```

| Method | Purpose | Result |
|---|---|---|
| `Math.sqrt(25)` | Square root | 5.0 |
| `Math.max(10, 20)` | Maximum value | 20 |
| `Math.min(10, 20)` | Minimum value | 10 |
| `Math.abs(-50)` | Absolute value | 50 |
| `"Java".length()` | String length | 4 |
| `Math.pow(2, 3)` | Power | 8.0 |

### B. User-defined methods

Methods created by programmers according to application requirements.

```java
static void greeting() {
    System.out.println("Welcome to Java");
}
```

---

## 4. Method declaration syntax

```java
accessModifier static returnType methodName(parameters) {
    // Method body
}
```

The access modifier and `static` keyword are optional.

### Example

```java
public static int add(int a, int b) {
    int sum = a + b;
    return sum;
}
```

### Explanation of every component

| Component | Meaning |
|---|---|
| `public` | Access modifier |
| `static` | Method belongs to the class |
| `int` | Return type |
| `add` | Method name |
| `int a, int b` | Parameters |
| `{ }` | Method body |
| `int sum = a + b` | Business logic |
| `return sum` | Returns the calculated result |

### Access modifiers

| Modifier | Accessibility |
|---|---|
| `public` | Accessible wherever the containing class is accessible |
| `private` | Accessible within the enclosing top-level class and its nested classes |
| `protected` | Same package and subclasses, subject to access rules |
| Default (package-private) | Same package |

---

## 5. Method calling

Method calling means requesting Java to execute a particular method.

### Complete program

```java
public class Main {

    // Method declaration
    static void greet() {
        System.out.println("Hello Suman");
    }

    public static void main(String[] args) {

        // Method calling
        greet();

        greet();

        greet();
    }
}
```

**Output**

```text
Hello Suman
Hello Suman
Hello Suman
```

### Execution flow

```mermaid
flowchart TD
    A["Program starts"] --> B["main()"]
    B --> C["First greet() call"]
    C --> D["Print Hello Suman"]
    D --> E["Return to main()"]
    E --> F["Second greet() call"]
    F --> G["Print Hello Suman"]
    G --> H["Third greet() call"]
    H --> I["Print Hello Suman"]
    I --> J["Program ends"]
```

Whenever a method finishes execution, control returns to the calling method.

---

## 6. Method execution and stack memory

When a method is called, Java creates a stack frame for that method's execution.

A stack frame contains information such as local variables, parameters and information needed to resume the caller.

```java
public class Main {

    static void first() {
        System.out.println("First Start");

        second();

        System.out.println("First End");
    }

    static void second() {
        System.out.println("Second");
    }

    public static void main(String[] args) {

        System.out.println("Main Start");

        first();

        System.out.println("Main End");
    }
}
```

**Output**

```text
Main Start
First Start
Second
First End
Main End
```

### Dry run

| Step | Operation | Active method stack, bottom to top |
|---|---|---|
| 1 | Start main | `main()` |
| 2 | Call first | `main(), first()` |
| 3 | Call second | `main(), first(), second()` |
| 4 | Finish second | `main(), first()` |
| 5 | Finish first | `main()` |
| 6 | Finish main | Empty |

The call stack follows **LIFO — Last In, First Out**.

This concept is extremely important for understanding recursion.

---

# 5.2 Parameters and Return Types

## 1. What is a parameter?

A parameter is a variable declared in a method definition that receives a value when the method is called.

```java
static void display(int number) {

    System.out.println(number);
}
```

Here, `number` is a parameter.

## 2. What is an argument?

An argument is the actual expression or value supplied during a method call.

```java
display(100);
```

Here, `100` is an argument.

### Parameters vs arguments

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

## 3. What is a return type?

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

## 4. Four categories of methods

| Type | Parameters | Return value |
|---|---|---|
| Type 1 | No | No |
| Type 2 | Yes | No |
| Type 3 | No | Yes |
| Type 4 | Yes | Yes |

### Type 1 — No parameters and no return value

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

### Type 2 — Parameters and no return value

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

### Type 3 — No parameters and a return value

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

### Internal working

```java
int result = getNumber();
```

After the method returns, this has the same effect as writing:

```java
int result = 100;
```

---

### Type 4 — Parameters and a return value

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

### Dry run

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

## 5. Difference between return and print

This is a very important beginner and interview concept.

### Using print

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

### Using return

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

## 6. Returning different data types

### Returning boolean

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

### Returning String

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

### Returning an array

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

## 7. Early return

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

### Early return in a void method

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

---


# 5.3 Static and Non-Static Methods

## 1. What is a static method?

A static method belongs to the class. It can be called using the class name without creating an object.

### Syntax

```java
static returnType methodName() {
    // Code
}
```

### Example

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

### Explanation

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

## 2. What is a non-static method?

A non-static method belongs to an instance of a class. It is also called an **instance method**.

It requires an object on which it can execute.

### Example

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

### Understanding object creation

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

## 3. Multiple objects example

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

## 4. Static vs non-static methods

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

## 5. Can a static method access a non-static variable?

It cannot directly access an instance variable without an object reference.

### Incorrect code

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

### Correct code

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

## 6. Method accessibility rules

| Calling method | Called method | Directly possible? |
|---|---|---|
| Static | Static | Yes |
| Static | Non-static | No, requires an object |
| Non-static | Static | Yes |
| Non-static | Non-static | Yes, on the current object |

## 7. Why is the main method static?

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

---

# 5.4 Method Overloading

## 1. What is method overloading?

Method overloading means defining multiple methods with the same name but different parameter lists.

It is an example of **compile-time polymorphism**.

The compiler determines which method to call based on the arguments and their compile-time types.

## 2. Ways to achieve method overloading

- Changing the number of parameters.
- Changing the data types of parameters.
- Changing the order of different parameter types.

---

## 3. Changing the number of parameters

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

## 4. Changing parameter data types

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

## 5. Changing parameter order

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

## 6. Can we overload methods by changing only the return type?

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

## 7. What is a method signature?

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

### Example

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

## 8. Type promotion in method overloading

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

### Explanation

| Argument | Original type | Selected method |
|---|---|---|
| `a` | byte | int |
| `10` | int | int |
| `10.5` | double | double |
| `'A'` | char | int |

### Primitive widening conversions

```text
byte → short → int → long → float → double

char → int → long → float → double
```

`boolean` does not participate in numeric conversions.

---

## 9. Method overloading ambiguity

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

### Solution

```java
show(10, 20.0);

show(10.0, 20);
```

---

# 5.5 Pass by Value in Java

This is one of the most important Java interview topics.

## 1. What is pass by value?

Pass by value means that a method receives a copy of the value supplied by the caller.

**Java always uses pass by value.**

This applies to both primitive values and object references.

---

## 2. Pass by value with primitive data types

```java
public class Main {

    static void change(int number) {

        number = 100;

        System.out.println("Inside method = " + number);
    }

    public static void main(String[] args) {

        int x = 10;

        change(x);

        System.out.println("Outside method = " + x);
    }
}
```

**Output**

```text
Inside method = 100
Outside method = 10
```

### Step-by-step explanation

**Step 1**

```java
int x = 10;
```

The variable `x` stores 10.

**Step 2**

```java
change(x);
```

Java copies the value of `x` into the parameter `number`.

**Step 3**

```java
number = 100;
```

Only the local parameter changes.

**Step 4**

The method finishes. The original variable `x` remains unchanged.

### Dry run

| Step | x | number |
|---|---:|---:|
| Before method call | 10 | — |
| Method called | 10 | 10 |
| After modification | 10 | 100 |
| Method finishes | 10 | — |

---

## 3. Why swapping two numbers using a method fails

```java
public class Main {

    static void swap(int a, int b) {

        int temp = a;

        a = b;

        b = temp;

        System.out.println("Inside = " + a + " " + b);
    }

    public static void main(String[] args) {

        int x = 10;
        int y = 20;

        swap(x, y);

        System.out.println("Outside = " + x + " " + y);
    }
}
```

**Output**

```text
Inside = 20 10
Outside = 10 20
```

The swap occurs only between the copied variables `a` and `b`.

---

## 4. Pass by value with arrays

Arrays are objects in Java. An array variable stores a reference to an array.

When passing an array, Java copies that reference.

```java
import java.util.Arrays;

public class Main {

    static void change(int[] arr) {

        arr[0] = 100;
    }

    public static void main(String[] args) {

        int[] numbers = {10, 20, 30};

        change(numbers);

        System.out.println(Arrays.toString(numbers));
    }
}
```

**Output**

```text
[100, 20, 30]
```

### Why does the original array change?

Both reference variables point to the same array object.

```mermaid
flowchart LR
    A["numbers in main()"] --> C["Array object [10, 20, 30]"]
    B["arr in change()"] --> C
    C --> D["arr[0] = 100"]
    D --> E["Array becomes [100, 20, 30]"]
```

The method modifies the shared object's contents.

The reference itself was passed by value.

---

## 5. Reassigning an array reference

```java
import java.util.Arrays;

public class Main {

    static void change(int[] arr) {

        arr = new int[]{100, 200, 300};
    }

    public static void main(String[] args) {

        int[] numbers = {10, 20, 30};

        change(numbers);

        System.out.println(Arrays.toString(numbers));
    }
}
```

**Output**

```text
[10, 20, 30]
```

### Why?

```java
arr = new int[]{100, 200, 300};
```

This creates a new array and changes the local parameter `arr` to reference it.

The original variable `numbers` still references the original array.

### Important difference

| Operation | Original array affected? |
|---|---|
| `arr[0] = 100` | Yes |
| `arr[1] = 200` | Yes |
| `arr = new int[]{1, 2}` | No |
| `arr = null` | No |
| `Arrays.sort(arr)` | Yes |

---

## 6. Pass by value with objects

```java
class Student {

    String name;
}

public class Main {

    static void change(Student student) {

        student.name = "Rahul";
    }

    public static void main(String[] args) {

        Student s1 = new Student();

        s1.name = "Suman";

        change(s1);

        System.out.println(s1.name);
    }
}
```

**Output**

```text
Rahul
```

Both `s1` and `student` reference the same Student object.

---

## 7. Pass by value with Strings

```java
public class Main {

    static void change(String name) {

        name = "Rahul";
    }

    public static void main(String[] args) {

        String name = "Suman";

        change(name);

        System.out.println(name);
    }
}
```

**Output**

```text
Suman
```

The local parameter is reassigned to another String. The caller's reference remains unchanged.

Strings are also immutable, so their contents cannot be modified in place.

### Interview-ready answer

> Java is always pass by value. For primitive data types, Java passes a copy of the primitive value. For objects, Java passes a copy of the reference value. A method can modify a mutable object's contents through that reference, but reassigning the parameter cannot change the caller's reference.

---


# 5.6 Variable Arguments (Varargs)

## 1. What are variable arguments?

Varargs allow a method to accept zero or more arguments of a specified type.

Varargs were introduced in Java 5.

### Without varargs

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

### With varargs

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

## 2. Varargs syntax

```java
returnType methodName(dataType... variableName) {
    // Code
}
```

### Examples

```java
int... numbers

String... names

double... prices

char... letters
```

---

## 3. Complete varargs program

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

## 4. How varargs work internally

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

### Dry run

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

## 5. Varargs with normal parameters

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

## 6. Rules of varargs

### Rule 1 — Only one varargs parameter is allowed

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

### Rule 2 — Varargs must be the last parameter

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

### Rule 3 — Varargs can accept zero arguments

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

### Rule 4 — An existing array can be passed

```java
int[] arr = {10, 20, 30};

System.out.println(add(arr));
```

**Output**

```text
60
```

### Rule 5 — Array and varargs declarations cannot have the same signature

```java
static void show(int[] arr) {
}

static void show(int... arr) {
}
```

This produces a compilation error because both declarations have the same parameter type, `int[]`.

---

## 7. Varargs and method overloading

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

---

# 5.7 Recursion Fundamentals

Recursion is one of the most important concepts for DSA, especially for the following topics.

- Trees
- Graphs
- Backtracking
- Dynamic programming
- Merge sort
- Quick sort
- Binary search
- Subsets
- Permutations
- Divide and conquer

## 1. What is recursion?

Recursion is a programming technique in which a method calls itself directly or indirectly to solve a smaller version of a problem.

### Basic example

```java
static void display() {

    System.out.println("Hello");

    display();
}
```

The method continuously calls itself.

Without a stopping condition, it will eventually cause a `StackOverflowError`.

---

## 2. Components of recursion

Every terminating recursive solution needs three essential components.

| Component | Purpose |
|---|---|
| Base case | Stops recursion |
| Recursive call | Calls the method again |
| Progress toward the base case | Makes the problem smaller or closer to termination |

### General syntax

```java
static void function(int n) {

    // Base case
    if (n <= 0) {
        return;
    }

    // Processing
    System.out.println(n);

    // Recursive call
    function(n - 1);
}
```

---

## 3. Print numbers from N to 1

### Problem

Given `n = 5`, print numbers from 5 to 1 using recursion.

### Expected output

```text
5 4 3 2 1
```

### Complete code

```java
public class Main {

    static void printNumbers(int n) {

        // Base case
        if (n <= 0) {
            return;
        }

        // Print current number
        System.out.print(n + " ");

        // Recursive call with smaller input
        printNumbers(n - 1);
    }

    public static void main(String[] args) {

        printNumbers(5);
    }
}
```

### Code explanation

#### Part 1 — Method declaration

```java
static void printNumbers(int n)
```

- `static` allows calling without an object.
- `void` means no value is returned.
- `n` represents the current number.

#### Part 2 — Base case

```java
if (n <= 0) {
    return;
}
```

When `n` reaches zero, the method stops calling itself.

#### Part 3 — Processing

```java
System.out.print(n + " ");
```

Prints the current number before making the recursive call.

#### Part 4 — Recursive call

```java
printNumbers(n - 1);
```

Reduces the current number by one and calls the same method again.

### Dry run

| Call | n | Base case | Output | Next call |
|---|---:|---|---:|---|
| 1 | 5 | False | 5 | `printNumbers(4)` |
| 2 | 4 | False | 4 | `printNumbers(3)` |
| 3 | 3 | False | 3 | `printNumbers(2)` |
| 4 | 2 | False | 2 | `printNumbers(1)` |
| 5 | 1 | False | 1 | `printNumbers(0)` |
| 6 | 0 | True | — | Return |

### Recursion flow

```mermaid
flowchart TD
    A["printNumbers(5) — Print 5"] --> B["printNumbers(4) — Print 4"]
    B --> C["printNumbers(3) — Print 3"]
    C --> D["printNumbers(2) — Print 2"]
    D --> E["printNumbers(1) — Print 1"]
    E --> F["printNumbers(0) — Base case"]
    F --> G["Return through previous calls"]
```

**Time complexity:** O(n)  
**Auxiliary space complexity:** O(n)

---

## 4. Print numbers from 1 to N

Now we change the position of the recursive call.

```java
public class Main {

    static void printNumbers(int n) {

        if (n <= 0) {
            return;
        }

        // First make the recursive call
        printNumbers(n - 1);

        // Print while returning
        System.out.print(n + " ");
    }

    public static void main(String[] args) {

        printNumbers(5);
    }
}
```

**Output**

```text
1 2 3 4 5
```

### Why does the output change?

The printing statement executes after the recursive call finishes.

### Calling phase

| Call | Action |
|---|---|
| `printNumbers(5)` | Wait for 4 |
| `printNumbers(4)` | Wait for 3 |
| `printNumbers(3)` | Wait for 2 |
| `printNumbers(2)` | Wait for 1 |
| `printNumbers(1)` | Wait for 0 |
| `printNumbers(0)` | Return |

### Returning phase

| Returning method | Output |
|---|---:|
| `printNumbers(1)` | 1 |
| `printNumbers(2)` | 2 |
| `printNumbers(3)` | 3 |
| `printNumbers(4)` | 4 |
| `printNumbers(5)` | 5 |

### Most important recursion concept

| Processing position | Execution |
|---|---|
| Before recursive call | During the calling phase |
| After recursive call | During the returning phase |

---

## 5. Factorial using recursion

### Problem

Find the factorial of a non-negative number.

### Mathematical concept

\[
5! = 5 \times 4 \times 3 \times 2 \times 1
\]

\[
5! = 120
\]

Recursive formula:

\[
n! = n \times (n-1)!
\]

Base case:

\[
0! = 1
\]

### Complete code

```java
public class Main {

    static long factorial(int n) {

        // Validate input
        if (n < 0 || n > 20) {
            throw new IllegalArgumentException(
                "Enter a number between 0 and 20"
            );
        }

        // Base case
        if (n == 0 || n == 1) {
            return 1;
        }

        // Recursive calculation
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {

        long result = factorial(5);

        System.out.println(result);
    }
}
```

**Output**

```text
120
```

The upper limit is 20 because `21!` exceeds the range of Java's `long` data type.

### Understanding the most important line

```java
return n * factorial(n - 1);
```

When `n = 5`, the method must calculate:

```java
return 5 * factorial(4);
```

It cannot complete the multiplication until `factorial(4)` returns its answer.

### Complete dry run

#### Calling phase

```text
factorial(5) = 5 × factorial(4)

factorial(4) = 4 × factorial(3)

factorial(3) = 3 × factorial(2)

factorial(2) = 2 × factorial(1)

factorial(1) = 1
```

#### Returning phase

```text
factorial(1) = 1

factorial(2) = 2 × 1  = 2

factorial(3) = 3 × 2  = 6

factorial(4) = 4 × 6  = 24

factorial(5) = 5 × 24 = 120
```

### Recursion visualization

```mermaid
flowchart TD
    A["factorial(5)"] -->|"5 ×"| B["factorial(4)"]
    B -->|"4 ×"| C["factorial(3)"]
    C -->|"3 ×"| D["factorial(2)"]
    D -->|"2 ×"| E["factorial(1)"]
    E -->|"Return 1"| F["2 × 1 = 2"]
    F --> G["3 × 2 = 6"]
    G --> H["4 × 6 = 24"]
    H --> I["5 × 24 = 120"]
```

**Time complexity:** O(n)  
**Auxiliary space complexity:** O(n)

---

## 6. Sum of first N natural numbers

### Problem

For `n = 5`, calculate:

```text
5 + 4 + 3 + 2 + 1 = 15
```

### Recursive formula

\[
sum(n) = n + sum(n-1)
\]

### Code

```java
public class Main {

    static int sum(int n) {

        // Base case
        if (n <= 0) {
            return 0;
        }

        // Recursive call
        return n + sum(n - 1);
    }

    public static void main(String[] args) {

        System.out.println(sum(5));
    }
}
```

**Output**

```text
15
```

### Dry run

| Method | Calculation | Return value |
|---|---|---:|
| `sum(0)` | Base case | 0 |
| `sum(1)` | 1 + 0 | 1 |
| `sum(2)` | 2 + 1 | 3 |
| `sum(3)` | 3 + 3 | 6 |
| `sum(4)` | 4 + 6 | 10 |
| `sum(5)` | 5 + 10 | 15 |

**Time complexity:** O(n)  
**Auxiliary space complexity:** O(n)

For production calculations, the mathematical formula `n * (n + 1) / 2` can solve this in O(1) time with appropriate overflow handling.

---

## 7. Fibonacci number using recursion

### Problem

Find the Nth Fibonacci number, using zero-based indexing.

```text
0 1 1 2 3 5 8 13 21 34
```

### Formula

\[
F(n) = F(n-1) + F(n-2)
\]

Base cases:

\[
F(0) = 0
\]

\[
F(1) = 1
\]

### Code

```java
public class Main {

    static int fibonacci(int n) {

        if (n < 0) {
            throw new IllegalArgumentException(
                "Negative index"
            );
        }

        // Base cases
        if (n == 0 || n == 1) {
            return n;
        }

        // Two recursive calls
        return fibonacci(n - 1)
             + fibonacci(n - 2);
    }

    public static void main(String[] args) {

        System.out.println(fibonacci(5));
    }
}
```

**Output**

```text
5
```

### Recursion tree for fibonacci(5)

```mermaid
flowchart TD
    A["F(5)"] --> B["F(4)"]
    A --> C["F(3)"]
    B --> D["F(3)"]
    B --> E["F(2)"]
    C --> F["F(2)"]
    C --> G["F(1) = 1"]
    D --> H["F(2)"]
    D --> I["F(1) = 1"]
    E --> J["F(1) = 1"]
    E --> K["F(0) = 0"]
    F --> L["F(1) = 1"]
    F --> M["F(0) = 0"]
    H --> N["F(1) = 1"]
    H --> O["F(0) = 0"]
```

### Dry run

```text
F(0) = 0

F(1) = 1

F(2) = 1 + 0 = 1

F(3) = 1 + 1 = 2

F(4) = 2 + 1 = 3

F(5) = 3 + 2 = 5
```

### Complexity

- Time complexity — O(2ⁿ) upper bound, more precisely Θ(φⁿ).
- Auxiliary space complexity — O(n).

### Why is recursive Fibonacci slow?

The same problems are calculated repeatedly.

For example, `F(3)` and `F(2)` appear multiple times in the recursion tree.

This problem can be optimized using:

- Memoization
- Dynamic programming
- Iteration

Also, Fibonacci numbers above `F(46)` exceed Java's `int` range.

---

## 8. Sum of digits using recursion

### Problem

```text
Input = 1234

Output = 10
```

### Logic

```java
n % 10
```

Extracts the last digit.

```java
n / 10
```

Removes the last digit for a non-negative integer.

### Code

```java
public class Main {

    static int sumDigits(int n) {

        if (n == 0) {
            return 0;
        }

        return Math.abs(n % 10) + sumDigits(n / 10);
    }

    public static void main(String[] args) {

        System.out.println(sumDigits(1234));
    }
}
```

**Output**

```text
10
```

### Dry run

```text
sumDigits(1234)
= 4 + sumDigits(123)

= 4 + 3 + sumDigits(12)

= 4 + 3 + 2 + sumDigits(1)

= 4 + 3 + 2 + 1 + sumDigits(0)

= 4 + 3 + 2 + 1 + 0

= 10
```

**Time complexity:** O(d), where d is the number of digits.  
**Auxiliary space complexity:** O(d).

---

## 9. Reverse an array using recursion

### Problem

```text
Input  = [10, 20, 30, 40, 50]

Output = [50, 40, 30, 20, 10]
```

### Approach

Use two pointers.

- `left` starts at the first index.
- `right` starts at the last index.
- Swap both elements.
- Move both pointers toward the middle.
- Stop when `left >= right`.

### Complete code

```java
import java.util.Arrays;

public class Main {

    static void reverse(int[] arr, int left, int right) {

        // Base case
        if (left >= right) {
            return;
        }

        // Swap elements
        int temp = arr[left];

        arr[left] = arr[right];

        arr[right] = temp;

        // Move both pointers inward
        reverse(arr, left + 1, right - 1);
    }

    public static void main(String[] args) {

        int[] arr = {10, 20, 30, 40, 50};

        reverse(arr, 0, arr.length - 1);

        System.out.println(Arrays.toString(arr));
    }
}
```

**Output**

```text
[50, 40, 30, 20, 10]
```

### Dry run

| Call | Left | Right | Array after operation |
|---|---:|---:|---|
| 1 | 0 | 4 | `[50, 20, 30, 40, 10]` |
| 2 | 1 | 3 | `[50, 40, 30, 20, 10]` |
| 3 | 2 | 2 | Base case reached |

**Time complexity:** O(n)  
**Auxiliary space complexity:** O(n)

---

## 10. Types of recursion

### A. Direct recursion

A method directly calls itself.

```java
static void fun(int n) {

    if (n <= 0) {
        return;
    }

    fun(n - 1);
}
```

### B. Indirect recursion

Two or more methods call each other recursively.

```java
static void first(int n) {

    if (n <= 0) {
        return;
    }

    System.out.println(n);

    second(n - 1);
}

static void second(int n) {

    if (n <= 0) {
        return;
    }

    System.out.println(n);

    first(n - 1);
}
```

### C. Tail recursion

The recursive call is the final operation of the method.

```java
static void print(int n) {

    if (n <= 0) {
        return;
    }

    System.out.println(n);

    print(n - 1);
}
```

Java does not guarantee tail-call optimization. Tail-recursive methods can still cause a stack overflow.

### D. Head recursion

The recursive call happens before the main processing operation.

```java
static void print(int n) {

    if (n <= 0) {
        return;
    }

    print(n - 1);

    System.out.println(n);
}
```

### E. Tree recursion

A method makes multiple recursive calls.

```java
static int fibonacci(int n) {

    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1)
         + fibonacci(n - 2);
}
```

This example assumes a non-negative input.

---

## 11. Recursion vs iteration

| Recursion | Iteration |
|---|---|
| Uses method calls | Uses loops |
| Requires a termination condition | Requires a termination condition |
| Uses call stack space | Often uses constant auxiliary space |
| Has method-calling overhead | Usually has less overhead |
| Can cause stack overflow | Can cause infinite loops |
| Useful for trees and backtracking | Useful for straightforward repetition |
| Often expresses recursive problems clearly | Often more memory-efficient |

---

## 12. What is StackOverflowError?

A `StackOverflowError` occurs when a thread requires more stack space than is available.

### Example

```java
public class Main {

    static void test() {

        test();
    }

    public static void main(String[] args) {

        test();
    }
}
```

**Error**

```text
Exception in thread "main"
java.lang.StackOverflowError
```

### Common reasons

- Missing base case.
- Incorrect base condition.
- Recursive inputs moving away from the base case.
- Excessively deep recursion.
- Infinite mutual recursion.

---


# 5.8 Practice Programming Questions

## Level 1 — Basic methods

| No. | Programming question |
|---|---|
| 1 | Create a method to print your name |
| 2 | Create a method to add two numbers |
| 3 | Create a method to subtract two numbers |
| 4 | Create a method to multiply two numbers |
| 5 | Create a method to divide two numbers |
| 6 | Find the maximum of two numbers |
| 7 | Find the maximum of three numbers |
| 8 | Find the minimum of three numbers |
| 9 | Check whether a number is even or odd |
| 10 | Check whether a number is positive or negative |
| 11 | Calculate the square of a number |
| 12 | Calculate the cube of a number |
| 13 | Calculate the area of a circle |
| 14 | Calculate simple interest |
| 15 | Convert Celsius to Fahrenheit |

## Level 2 — Parameters and return types

| No. | Programming question |
|---|---|
| 16 | Check whether a number is prime |
| 17 | Find factorial using a method |
| 18 | Check whether a number is a palindrome |
| 19 | Check whether a number is Armstrong |
| 20 | Reverse a number |
| 21 | Calculate the sum of digits |
| 22 | Count digits |
| 23 | Find GCD of two numbers |
| 24 | Find LCM of two numbers |
| 25 | Check leap year |
| 26 | Check perfect number |
| 27 | Find factors of a number |
| 28 | Calculate the power of a number |
| 29 | Convert decimal to binary |
| 30 | Return an array from a method |

## Level 3 — Overloading, objects and varargs

| No. | Programming question |
|---|---|
| 31 | Overload an addition method |
| 32 | Overload an area calculation method |
| 33 | Overload a multiplication method |
| 34 | Create a calculator using static methods |
| 35 | Create a Student class using instance methods |
| 36 | Create a BankAccount class with deposit and withdrawal methods |
| 37 | Find the sum using varargs |
| 38 | Find the maximum using varargs |
| 39 | Calculate average using varargs |
| 40 | Demonstrate primitive pass by value |
| 41 | Demonstrate object reference pass by value |
| 42 | Swap two array elements using a method |
| 43 | Modify an array using a method |
| 44 | Return multiple values using an array |
| 45 | Demonstrate method overloading ambiguity |

## Level 4 — Recursion

| No. | Programming question | Difficulty |
|---|---|---|
| 46 | Print 1 to N | Easy |
| 47 | Print N to 1 | Easy |
| 48 | Find factorial | Easy |
| 49 | Sum of first N natural numbers | Easy |
| 50 | Sum of digits | Easy |
| 51 | Count digits | Easy |
| 52 | Find Fibonacci number | Easy |
| 53 | Calculate power | Easy |
| 54 | Reverse a string | Easy |
| 55 | Reverse an array | Easy |
| 56 | Check palindrome string | Easy |
| 57 | Find GCD recursively | Easy |
| 58 | Find maximum element in an array | Easy |
| 59 | Check whether an array is sorted | Easy |
| 60 | Perform recursive binary search | Easy |
| 61 | Generate all subsequences | Medium |
| 62 | Generate all subsets | Medium |
| 63 | Generate permutations | Medium |
| 64 | Solve Tower of Hanoi | Medium |
| 65 | Implement fast exponentiation | Medium |

---

# 5.9 Important LeetCode Problems

| No. | Problem | Difficulty | Concept |
|---|---|---|---|
| 509 | [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) | Easy | Recursion |
| 344 | [Reverse String](https://leetcode.com/problems/reverse-string/) | Easy | Recursion and two pointers |
| 231 | [Power of Two](https://leetcode.com/problems/power-of-two/) | Easy | Recursion |
| 326 | [Power of Three](https://leetcode.com/problems/power-of-three/) | Easy | Recursion |
| 342 | [Power of Four](https://leetcode.com/problems/power-of-four/) | Easy | Recursion |
| 704 | [Binary Search](https://leetcode.com/problems/binary-search/) | Easy | Recursive search |
| 206 | [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) | Easy | Recursion |
| 21 | [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) | Easy | Recursion |
| 70 | [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) | Easy | Recursion and DP |
| 50 | [Pow(x, n)](https://leetcode.com/problems/powx-n/) | Medium | Divide and conquer |
| 78 | [Subsets](https://leetcode.com/problems/subsets/) | Medium | Backtracking |
| 46 | [Permutations](https://leetcode.com/problems/permutations/) | Medium | Backtracking |
| 39 | [Combination Sum](https://leetcode.com/problems/combination-sum/) | Medium | Backtracking |

Complete the linked list and backtracking questions after learning their respective DSA modules.

---

# 5.10 Frequently Asked Interview Questions

## Q1. What is a method in Java?

A method is a reusable block of code that performs a specific task and executes when invoked.

## Q2. What is a method signature?

The method name and ordered parameter types form the signature for ordinary non-generic methods.

## Q3. Can we declare a method inside another method?

No. Java does not allow direct declaration of a named method inside another method.

## Q4. Can a method return multiple values?

A Java method directly returns one value. Multiple pieces of data can be packaged using an array, object, record, list or map.

## Q5. Can we overload the main method?

Yes.

```java
public class Main {

    public static void main(String[] args) {

        main(100);
    }

    public static void main(int number) {

        System.out.println(number);
    }
}
```

**Output**

```text
100
```

## Q6. Can static methods be overloaded?

Yes. Static methods can be overloaded by changing their parameter lists.

## Q7. Can static methods be overridden?

No. Static methods can be hidden by a subclass.

## Q8. Can private methods be overloaded?

Yes. Private methods can be overloaded within the same class.

## Q9. Can final methods be overloaded?

Yes. The `final` keyword prevents overriding of instance methods. It allows overloading.

## Q10. Can we overload methods using only return types?

No. Return type alone does not distinguish method signatures.

## Q11. Is Java pass by value or pass by reference?

Java is always pass by value, including when passing object references.

## Q12. Can a void method contain a return statement?

Yes.

```java
return;
```

It cannot return a value.

## Q13. What are varargs?

Varargs allow a method to receive a variable number of arguments of a specified type.

## Q14. Can a method contain multiple varargs parameters?

No. Only one varargs parameter is allowed, and it must appear last.

## Q15. What is recursion?

Recursion is a technique in which a method calls itself directly or indirectly.

## Q16. What is a base case?

A base case is a condition that stops recursive calls.

## Q17. What happens when recursion has no terminating condition?

It generally continues until a `StackOverflowError` occurs.

## Q18. What is compile-time polymorphism?

Compile-time polymorphism occurs when the compiler resolves which overloaded method should be invoked.

## Q19. Can a method call another method?

Yes. A method can call another accessible method, subject to static and instance access rules.

## Q20. What is the difference between a method and a constructor?

| Method | Constructor |
|---|---|
| Performs an operation | Initializes an object |
| Has a declared return type | Has no return type |
| Can have any valid method name | Must match the class name |
| Can be called explicitly on its own | Invoked as part of object construction or constructor chaining |
| Can be static | Cannot be static |
| Can be inherited when eligible | Cannot be inherited |
| Can be overloaded | Can be overloaded |

---


# 5.11 Placement Output-Based Questions

## Question 1

```java
static void change(int x) {

    x = x + 10;
}

public static void main(String[] args) {

    int x = 5;

    change(x);

    System.out.println(x);
}
```

**Answer**

```text
5
```

**Reason:** Primitive pass by value.

---

## Question 2

```java
static int test(int x) {

    return x * x;
}

public static void main(String[] args) {

    System.out.println(test(test(2)));
}
```

**Answer**

```text
16
```

**Explanation**

```text
test(2) = 4

test(4) = 16
```

---

## Question 3

```java
static void show(int x) {

    System.out.println("Integer");
}

static void show(double x) {

    System.out.println("Double");
}

public static void main(String[] args) {

    show(10);
    show(10.5);
    show('A');
}
```

**Answer**

```text
Integer
Double
Integer
```

**Reason:** Method overloading and primitive widening.

---

## Question 4

```java
static void fun(int n) {

    if (n == 0) {
        return;
    }

    System.out.print(n + " ");

    fun(n - 1);

    System.out.print(n + " ");
}

public static void main(String[] args) {

    fun(3);
}
```

**Answer**

```text
3 2 1 1 2 3
```

### Dry run

| Phase | Operation | Output |
|---|---|---:|
| Calling | `fun(3)` | 3 |
| Calling | `fun(2)` | 2 |
| Calling | `fun(1)` | 1 |
| Base case | `fun(0)` | — |
| Returning | `fun(1)` | 1 |
| Returning | `fun(2)` | 2 |
| Returning | `fun(3)` | 3 |

---

## Question 5

```java
static void modify(int[] arr) {

    arr[0] = 50;

    arr = new int[]{100, 200};

    arr[0] = 500;
}

public static void main(String[] args) {

    int[] arr = {10, 20};

    modify(arr);

    System.out.println(arr[0]);
}
```

**Answer**

```text
50
```

**Explanation**

1. `arr[0] = 50` modifies the original array.
2. The parameter is reassigned to a new array.
3. `arr[0] = 500` modifies the new array.
4. The caller still references the original array containing 50.

---

# 5.12 Multiple Choice Questions (MCQs)

### 1. Which keyword returns a value from a method?

- A. break
- B. continue
- C. return
- D. exit

**Answer — C. return**

### 2. Which type of polymorphism is method overloading?

- A. Runtime polymorphism
- B. Compile-time polymorphism
- C. Dynamic binding
- D. Inheritance

**Answer — B. Compile-time polymorphism**

### 3. Java uses which argument passing mechanism?

- A. Pass by reference
- B. Pass by value
- C. Both
- D. Pass by name

**Answer — B. Pass by value**

### 4. How many varargs parameters can a method contain?

- A. Zero only
- B. Maximum one
- C. Maximum two
- D. Unlimited

**Answer — B. Maximum one**

### 5. Which component is excluded when distinguishing method overloads?

- A. Method name
- B. Parameter types
- C. Parameter order
- D. Return type

**Answer — D. Return type**

### 6. Which data structure manages recursive method calls?

- A. Queue
- B. Stack
- C. HashMap
- D. Set

**Answer — B. Stack**

### 7. What happens when recursion exceeds available stack memory?

- A. NullPointerException
- B. ArithmeticException
- C. StackOverflowError
- D. IOException

**Answer — C. StackOverflowError**

### 8. Which keyword allows a method to belong to a class?

- A. final
- B. static
- C. private
- D. abstract

**Answer — B. static**

### 9. Which parameter declaration is valid?

- A. `int... a, int b`
- B. `int... a, int... b`
- C. `int a, int... b`
- D. `int.. a`

**Answer — C. `int a, int... b`**

### 10. What is the auxiliary space complexity of ordinary recursive factorial?

- A. O(1)
- B. O(log n)
- C. O(n)
- D. O(n²)

**Answer — C. O(n)**

---

# 5.13 Common Mistakes to Avoid

| Mistake | Solution |
|---|---|
| Calling an instance method directly from static main | Create an object |
| Missing a return statement | Return a compatible value on every normally completing path |
| Returning a value from a void method | Use `return;` or change the return type |
| Changing only return type for overloading | Change the parameter list |
| Confusing parameters and arguments | Understand declaration and calling |
| Expecting primitive variables to change through parameters | Return the updated value |
| Believing Java passes objects by reference | Remember that references are copied |
| Declaring multiple varargs parameters | Use one varargs parameter |
| Placing varargs first | Place varargs last |
| Missing recursion base case | Define a stopping condition |
| Incorrect recursive call | Move toward the base case |
| Using `fun(n--)` in recursion | Use `fun(n - 1)` when decrementing is intended |
| Using `int` for large factorials | Use `long` or `BigInteger` as appropriate |
| Ignoring recursive stack space | Calculate auxiliary space complexity |

---

# 5.14 Module Completion Checklist

## Method fundamentals

- [ ] Understand what methods are.
- [ ] Understand predefined and user-defined methods.
- [ ] Understand method declaration.
- [ ] Understand method calling.
- [ ] Understand method execution flow.
- [ ] Understand stack frames.
- [ ] Understand method signatures.

## Parameters and return types

- [ ] Understand parameters and arguments.
- [ ] Implement all four categories of methods.
- [ ] Understand `void`.
- [ ] Understand return vs print.
- [ ] Return primitive values.
- [ ] Return Strings and arrays.
- [ ] Understand early returns.

## Static and non-static methods

- [ ] Understand class methods.
- [ ] Understand instance methods.
- [ ] Create objects and call methods.
- [ ] Understand static access restrictions.
- [ ] Explain the traditional static main method.

## Method overloading

- [ ] Overload by parameter count.
- [ ] Overload by parameter type.
- [ ] Overload by parameter order.
- [ ] Understand compile-time polymorphism.
- [ ] Understand type promotion.
- [ ] Understand ambiguous method calls.

## Pass by value

- [ ] Understand primitive value copying.
- [ ] Understand reference value copying.
- [ ] Understand array modification.
- [ ] Understand object modification.
- [ ] Understand reference reassignment.
- [ ] Explain Java pass by value in an interview.

## Variable arguments

- [ ] Understand varargs syntax.
- [ ] Understand internal array representation.
- [ ] Use varargs with normal parameters.
- [ ] Understand varargs restrictions.
- [ ] Understand overloading with varargs.

## Recursion

- [ ] Understand base cases.
- [ ] Understand recursive calls.
- [ ] Understand the call stack.
- [ ] Understand calling and returning phases.
- [ ] Implement factorial.
- [ ] Implement Fibonacci.
- [ ] Implement sum of natural numbers.
- [ ] Implement recursive array reversal.
- [ ] Understand types of recursion.
- [ ] Calculate time and space complexity.
- [ ] Understand StackOverflowError.

**Module 5 preparation target**

- 7 core concepts
- 65 programming practice questions
- 13 LeetCode problems
- 20 technical interview questions
- 5 output-based questions
- 10 MCQs

**Next Module — Module 6: Object-Oriented Programming (OOP) in Java.**
