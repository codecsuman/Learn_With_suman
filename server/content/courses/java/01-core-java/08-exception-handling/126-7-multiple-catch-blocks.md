---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-7-multiple-catch-blocks",
  "slug": "7-multiple-catch-blocks",
  "title": "8.7 Multiple Catch Blocks",
  "order": 126,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Exception Handling"
  ],
  "role": "lesson",
  "topicGroup": "Exception Handling",
  "difficulty": "intermediate"
}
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
