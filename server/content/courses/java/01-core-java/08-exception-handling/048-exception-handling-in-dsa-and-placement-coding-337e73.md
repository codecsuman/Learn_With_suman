---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-exception-handling-in-dsa-and-placement-codin-337e73db4b",
  "slug": "exception-handling-in-dsa-and-placement-coding",
  "title": "Exception Handling in DSA and Placement Coding",
  "order": 48,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1188,
  "sourceEndLine": 1249,
  "sourceHeading": "Exception Handling in DSA and Placement Coding"
}
---
### 10. Exception Handling in DSA and Placement Coding

You will not usually need complex exception handling in LeetCode problems because inputs follow the problem&#x27;s constraints. However, understanding exceptions helps you recognize bugs and solve edge cases.

| Exception | Common DSA mistake |
| --- | --- |
| ArrayIndexOutOfBoundsException | Using i &lt;= arr.length |
| NullPointerException | Accessing head.next when head is null |
| StackOverflowError | Recursion without a proper base case |
| ArithmeticException | Integer division by zero |
| StringIndexOutOfBoundsException | Invalid charAt() index |
| NumberFormatException | Converting an invalid numeric string |
| NegativeArraySizeException | Creating an array using an invalid calculated size |
| EmptyStackException | Calling pop() on an empty Stack |
| NoSuchElementException | Calling certain queue or iterator methods when empty |

Example 1: Array traversal

### Incorrect:


```java
for (int i = 0; i <= arr.length; i++) {

    System.out.println(arr[i]);
}
```


### Correct:


```java
for (int i = 0; i < arr.length; i++) {

    System.out.println(arr[i]);
}
```

Example 2: Linked list traversal

### Incorrect:


```java
while (head.next != null) {

    head = head.next;
}
```

This can throw NullPointerException if head is initially null.


### Safer:


```java
while (head != null && head.next != null) {

    head = head.next;
}
```

Example 3: Recursion

### Incorrect:


```java
static int factorial(int n) {

    return n * factorial(n - 1);
}
```

This has no base case and can cause StackOverflowError.


### Correct:


```java
static int factorial(int n) {

    if (n < 0) {

        throw new IllegalArgumentException(
            "Number cannot be negative"
        );
    }

    if (n == 0 || n == 1) {

        return 1;
    }

    return n * factorial(n - 1);
}
```

This fixes the missing base case and rejects negative input. The int return type still limits correct factorial results to 0–12.
