# Module 8: Exception Handling

## 8.1 Introduction to Exception Handling

### What is an Exception?

An exception is an event that occurs during program execution and interrupts the normal flow of instructions.

### Example Without Exception Handling

```java
public class Main {
    public static void main(String[] args) {

        int a = 10;
        int b = 0;

        System.out.println(a / b);

        System.out.println("Program completed");
    }
}
```

**Output**

```text
Exception in thread "main"
java.lang.ArithmeticException: / by zero
```

The remaining statement does not execute because the exception is unhandled.

### Example With Exception Handling

```java
public class Main {
    public static void main(String[] args) {

        try {
            int a = 10;
            int b = 0;

            System.out.println(a / b);

        } catch (ArithmeticException e) {

            System.out.println("Cannot divide by zero");
        }

        System.out.println("Program completed");
    }
}
```

**Output**

```text
Cannot divide by zero
Program completed
```

### Benefits of Exception Handling

- Maintains normal execution where recovery is possible.
- Separates error-handling logic.
- Provides meaningful error messages.
- Helps debug problems.
- Supports resource cleanup.
- Improves application reliability.

---

## 8.2 Exception Hierarchy

```mermaid
flowchart TD
    A["Object"] --> B["Throwable"]
    B --> C["Error"]
    B --> D["Exception"]
    C --> E["OutOfMemoryError"]
    C --> F["StackOverflowError"]
    D --> G["RuntimeException"]
    D --> H["IOException"]
    D --> I["SQLException"]
    G --> J["ArithmeticException"]
    G --> K["NullPointerException"]
    G --> L["IndexOutOfBoundsException"]
    G --> M["NumberFormatException via IllegalArgumentException"]
```

### Important Classes

| Class | Description |
|---|---|
| Throwable | Parent class of Java exceptions and errors |
| Error | Serious runtime or JVM-level problems |
| Exception | Conditions applications may handle |
| RuntimeException | Parent of many unchecked exceptions |
| IOException | Input/output failures |
| SQLException | Database-related failures |

---

## 8.3 Checked and Unchecked Exceptions

### 1. Checked Exceptions

Checked exceptions are subject to compile-time handling requirements.

Java requires the programmer to catch them or declare them using `throws`.

Examples:

- IOException
- FileNotFoundException
- SQLException
- ClassNotFoundException
- InterruptedException

### Example

```java
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {

        try (FileReader file = new FileReader("data.txt")) {

            System.out.println("File opened");

        } catch (IOException e) {

            System.out.println("Unable to open or read file");
        }
    }
}
```

### 2. Unchecked Exceptions

Unchecked exceptions do not have mandatory compile-time handling requirements.

Examples:

- ArithmeticException
- NullPointerException
- ArrayIndexOutOfBoundsException
- NumberFormatException
- ClassCastException
- IllegalArgumentException

### Example

```java
int[] arr = {10, 20, 30};

System.out.println(arr[5]);
```

**Output**

```text
ArrayIndexOutOfBoundsException
```

### Checked vs Unchecked Exceptions

| Feature | Checked | Unchecked |
|---|---|---|
| Compiler requires handling or declaration | Yes | No |
| Occurs during execution | Yes | Yes |
| Common causes | External failures | Invalid operations or programming mistakes |
| Examples | IOException, SQLException | NullPointerException, ArithmeticException |
| Mandatory `throws` if propagated | Yes | No |

**Important:** Both types occur during runtime. The difference concerns compiler enforcement.

---

## 8.4 Common Java Exceptions

### 1. ArithmeticException

```java
int a = 10;
int b = 0;

System.out.println(a / b);
```

Occurs during invalid integer arithmetic such as division by zero.

### 2. NullPointerException

```java
String name = null;

System.out.println(name.length());
```

Occurs when attempting to use a null reference where an object is required.

### 3. ArrayIndexOutOfBoundsException

```java
int[] arr = {1, 2, 3};

System.out.println(arr[4]);
```

### 4. NumberFormatException

```java
int number = Integer.parseInt("ABC");
```

### 5. StringIndexOutOfBoundsException

```java
String s = "Java";

System.out.println(s.charAt(10));
```

### 6. ClassCastException

```java
Object obj = "Java";

Integer number = (Integer) obj;
```

### 7. IllegalArgumentException

```java
int age = -5;

if (age < 0) {
    throw new IllegalArgumentException("Invalid age");
}
```

---

## 8.5 Try, Catch and Finally

### Syntax

```java
try {
    // Risky code
} catch (Exception e) {
    // Handle exception
} finally {
    // Cleanup code
}
```

### try Block

Contains operations that might throw an exception.

### catch Block

Handles a matching exception thrown inside the try block.

### finally Block

Normally executes whether an exception occurs or the try block completes successfully.

### Complete Example

```java
public class Main {
    public static void main(String[] args) {

        try {

            System.out.println("Try block started");

            int a = 10;
            int b = 0;

            System.out.println(a / b);

        } catch (ArithmeticException e) {

            System.out.println("Division by zero");

        } finally {

            System.out.println("Finally block executed");
        }

        System.out.println("Program completed");
    }
}
```

**Output**

```text
Try block started
Division by zero
Finally block executed
Program completed
```

### Execution Flow

```mermaid
flowchart TD
    A["Start"] --> B["Try block"]
    B --> C{"Exception occurs?"}
    C -->|No| D["Finally block"]
    C -->|Yes| E{"Matching catch?"}
    E -->|Yes| F["Catch block"]
    F --> D
    D --> G["Continue execution"]
    E -->|No| H["Finally block"]
    H --> I["Propagate exception"]
```

### When May finally Not Execute?

- The JVM is forcibly terminated.
- `System.exit()` successfully terminates the JVM.
- The process crashes.
- Execution never leaves the try block.

### Important Interview Example

```java
public class Main {

    static int test() {

        try {
            return 10;
        } finally {
            System.out.println("Finally executed");
        }
    }

    public static void main(String[] args) {

        System.out.println(test());
    }
}
```

**Output**

```text
Finally executed
10
```

Avoid returning from a finally block because it can override earlier return values and suppress exceptions.

---

## 8.6 Throw and Throws

### throw Keyword

The `throw` keyword explicitly throws an exception object.

```java
public class Main {

    static void checkAge(int age) {

        if (age < 18) {

            throw new IllegalArgumentException(
                "Age must be at least 18"
            );
        }

        System.out.println("Eligible");
    }

    public static void main(String[] args) {

        checkAge(15);
    }
}
```

**Output**

```text
java.lang.IllegalArgumentException: Age must be at least 18
```

### throws Keyword

The `throws` keyword declares exceptions that a method may propagate to its caller.

```java
import java.io.*;

public class Main {

    static void readFile() throws IOException {

        try (FileReader file = new FileReader("data.txt")) {
            System.out.println(file.read());
        }
    }

    public static void main(String[] args) {

        try {

            readFile();

        } catch (IOException e) {

            System.out.println("File operation failed");
        }
    }
}
```

### throw vs throws

| Feature | throw | throws |
|---|---|---|
| Purpose | Explicitly throws an exception | Declares possible exceptions |
| Location | Inside method or block | Method declaration |
| Followed by | Exception object | Exception class names |
| Multiple exceptions | One object per execution | Multiple types allowed |
| Example | `throw new IOException()` | `throws IOException` |

---

## 8.7 Multiple Catch Blocks

A single try block can have multiple catch blocks to handle different exceptions.

```java
public class Main {
    public static void main(String[] args) {

        try {

            int[] arr = {10, 20, 30};

            int index = Integer.parseInt("5");

            System.out.println(arr[index]);

        } catch (NumberFormatException e) {

            System.out.println("Invalid number");

        } catch (ArrayIndexOutOfBoundsException e) {

            System.out.println("Invalid array index");

        } catch (Exception e) {

            System.out.println("Unexpected exception");
        }
    }
}
```

**Output**

```text
Invalid array index
```

### Important Rules

- Only the first matching catch block executes for a thrown exception.
- Specific exception types must appear before their parent types.
- A general `Exception` catch should appear last when used.

### Multi-Catch — Java 7+

```java
try {

    int[] arr = {10, 20};

    System.out.println(arr[5]);

} catch (ArithmeticException |
         ArrayIndexOutOfBoundsException e) {

    System.out.println("Invalid operation");
}
```

Multi-catch alternatives cannot have a parent-child relationship.

---

## 8.8 Custom Exceptions

### What is a Custom Exception?

A custom exception is a user-defined exception created for an application-specific condition.

### Real-World Examples

- InsufficientBalanceException
- InvalidAgeException
- UserNotFoundException
- InvalidPasswordException
- ProductOutOfStockException
- DuplicateEmailException

### Example — Bank Account Withdrawal

```java
// Create a custom checked exception
class InsufficientBalanceException extends Exception {

    public InsufficientBalanceException(String message) {

        super(message);
    }
}

class BankAccount {

    private int balance = 5000;

    public void withdraw(int amount)
            throws InsufficientBalanceException {

        // Validate withdrawal amount
        if (amount <= 0) {

            throw new IllegalArgumentException(
                "Amount must be positive"
            );
        }

        // Check available balance
        if (amount > balance) {

            throw new InsufficientBalanceException(
                "Insufficient account balance"
            );
        }

        // Deduct money
        balance -= amount;

        System.out.println("Withdrawal successful");
        System.out.println("Remaining balance = " + balance);
    }
}

public class Main {

    public static void main(String[] args) {

        BankAccount account = new BankAccount();

        try {

            account.withdraw(7000);

        } catch (InsufficientBalanceException e) {

            System.out.println(e.getMessage());
        }
    }
}
```

**Output**

```text
Insufficient account balance
```

### Dry Run

| Step | Operation | Result |
|---|---|---|
| 1 | Account created | Balance = 5000 |
| 2 | Withdrawal requested | Amount = 7000 |
| 3 | Check amount > balance | true |
| 4 | Throw custom exception | Exception created |
| 5 | Catch exception | Message displayed |
| 6 | Check remaining balance | 5000 |

### Custom Unchecked Exception

```java
class InvalidAgeException extends RuntimeException {

    public InvalidAgeException(String message) {
        super(message);
    }
}
```

| Parent Class | Exception Type |
|---|---|
| `Exception` directly | Checked |
| `RuntimeException` | Unchecked |

---

## 8.9 Exception Propagation

### What is Exception Propagation?

When a method does not handle an exception, Java passes it back through the calling methods until it finds a matching exception handler.

### Example

```java
public class Main {

    static void methodC() {

        int a = 10;
        int b = 0;

        System.out.println(a / b);
    }

    static void methodB() {

        methodC();
    }

    static void methodA() {

        methodB();
    }

    public static void main(String[] args) {

        try {

            methodA();

        } catch (ArithmeticException e) {

            System.out.println("Exception handled in main");
        }
    }
}
```

**Output**

```text
Exception handled in main
```

### Execution Flow

```mermaid
flowchart TD
    A["main"] --> B["methodA"]
    B --> C["methodB"]
    C --> D["methodC"]
    D --> E["ArithmeticException"]
    E --> F["Leave methodC"]
    F --> G["Leave methodB"]
    G --> H["Leave methodA"]
    H --> I["Handled in main"]
```

The process of leaving method calls during exception propagation is called **stack unwinding**.

Checked exceptions also propagate, provided the required declarations or handling are present.

---

## 8.10 Try-With-Resources

### What is Try-With-Resources?

Introduced in Java 7, try-with-resources automatically closes resources after their use.

Examples of resources:

- FileReader
- BufferedReader
- FileInputStream
- Database connections
- PreparedStatement
- InputStream
- Scanner

Resources must implement `AutoCloseable` or a subtype such as `Closeable`.

### Traditional Approach

```java
FileReader file = new FileReader("data.txt");

try {

    System.out.println(file.read());

} finally {

    file.close();
}
```

The enclosing method must handle or declare `IOException`.

### Try-With-Resources Approach

```java
import java.io.*;

public class Main {
    public static void main(String[] args) {

        try (
            BufferedReader reader =
                new BufferedReader(
                    new FileReader("data.txt")
                )
        ) {

            String line;

            while ((line = reader.readLine()) != null) {

                System.out.println(line);
            }

        } catch (IOException e) {

            System.out.println(e.getMessage());
        }
    }
}
```

### Advantages

- Automatic resource management.
- Reduces resource leaks.
- Less manual cleanup code.
- Resources close even when an exception occurs.
- Multiple resources close in reverse declaration order.
- Cleanup exceptions can be preserved as suppressed exceptions.

---

## 8.11 Important Exception Methods

| Method | Purpose |
|---|---|
| `getMessage()` | Returns exception message |
| `printStackTrace()` | Prints exception and call stack |
| `toString()` | Returns exception type and message |
| `getCause()` | Returns underlying cause |
| `getStackTrace()` | Returns stack trace elements |
| `getSuppressed()` | Returns suppressed exceptions |

```java
try {

    int a = 10;
    int b = 0;

    System.out.println(a / b);

} catch (ArithmeticException e) {

    System.out.println(e.getMessage());

    System.out.println(e.toString());

    e.printStackTrace();
}
```

---

## 8.12 final vs finally vs finalize()

| Feature | final | finally | finalize() |
|---|---|---|---|
| Type | Keyword | Block keyword | Method |
| Purpose | Restricts reassignment, overriding or inheritance | Cleanup during control flow | Historical object finalization |
| Used with | Variables, methods, classes | Exception handling | Object lifecycle |
| Recommended | Yes | Yes, when appropriate | No, deprecated for removal |

Use try-with-resources for resource cleanup.

### Module 8 — Practice Programs

1. Handle division by zero.
2. Handle invalid array index.
3. Handle invalid integer input.
4. Handle null String access.
5. Create a custom age exception.
6. Create a banking withdrawal exception.
7. Create an ATM simulation.
8. Handle file-reading exceptions.
9. Implement multiple catch blocks.
10. Demonstrate nested try-catch.
11. Demonstrate exception propagation.
12. Create a student marks validation exception.
13. Create a product stock exception.
14. Create a custom login exception.
15. Read files using try-with-resources.
