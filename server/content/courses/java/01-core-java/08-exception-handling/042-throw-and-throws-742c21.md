---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-throw-and-throws-742c214eab",
  "slug": "throw-and-throws",
  "title": "Throw and Throws",
  "order": 42,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 198,
  "sourceEndLine": 339,
  "sourceHeading": "Throw and Throws"
}
---
### 4. Throw and Throws

Both keywords are used in exception handling, but they perform different operations.

### 4.1 Throw keyword

The throw keyword is used to explicitly throw an exception object.

### Syntax


```java
throw new ExceptionType("Error message");
```

Example: Age validation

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

        try {

            checkAge(15);

        } catch (IllegalArgumentException e) {

            System.out.println(e.getMessage());
        }
    }
}
```


### Output:

Age must be at least 18
Step-by-step explanation
checkAge(15);
Calls the method and passes 15 as an argument.
if (age &lt; 18)
Checks whether the age is below 18. The condition is true.

```java
throw new IllegalArgumentException("Age must be at least 18");
```

- new creates an exception object.
- IllegalArgumentException specifies the exception type.
- The string contains the error message.
- throw interrupts normal execution and throws the object.
catch (IllegalArgumentException e)
Handles the exception thrown by the method.
e.getMessage()
Retrieves the message stored inside the exception object.
Where is throw useful?
- Validating user registration.
- Checking invalid bank withdrawals.
- Validating passwords.
- Checking invalid method arguments.
- Enforcing application business rules.

### 4.2 Throws keyword

The throws keyword declares that a method may throw one or more exception types.

It does not actually throw or handle the exception.

### Syntax

returnType methodName() throws ExceptionType {


```java
    // Method body
}
```


### Example


```java
import java.io.FileReader;
import java.io.IOException;

public class Main {

    static void readFile() throws IOException {

        try (FileReader file = new FileReader("data.txt")) {

            System.out.println("File opened");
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


### How it works


### 1. main() calls readFile().


### 2. readFile() attempts to open the file.


### 3. If an IOException occurs, it can propagate to the calling method.


### 4. The catch block inside main() handles it.

Declaring multiple exceptions

```java
void processData() throws IOException, SQLException {

    // File and database operations
}
```

Multiple exceptions can be declared using commas.

### 4.3 Using throw and throws together


```java
public class Main {

    static void validateMarks(int marks) throws Exception {

        if (marks < 0 || marks > 100) {

            throw new Exception("Invalid marks");
        }

        System.out.println("Valid marks");
    }

    public static void main(String[] args) {

        try {

            validateMarks(120);

        } catch (Exception e) {

            System.out.println(e.getMessage());
        }
    }
}
```


### Output:

Invalid marks

### Here:

- throw actually throws the exception.
- throws declares the checked exception in the method signature.
- catch handles the exception.
Using a specific exception type is preferable to the generic Exception class in real applications.

### 4.4 Throw vs Throws


| Feature | throw | throws |
| --- | --- | --- |
| Purpose | Explicitly throws an exception | Declares possible exceptions |
| Location | Inside a method or block | Method or constructor declaration |
| Followed by | Exception object | Exception class names |
| Number | One exception object per statement | Multiple exception types allowed |
| Handles an exception | No | No |
| Checked exceptions | Can throw them | Can declare them |
| Unchecked exceptions | Can throw them | Can optionally declare them |
