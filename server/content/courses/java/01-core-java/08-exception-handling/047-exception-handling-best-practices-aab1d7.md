---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-exception-handling-best-practices-aab1d7cf73",
  "slug": "exception-handling-best-practices",
  "title": "Exception Handling Best Practices",
  "order": 47,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1122,
  "sourceEndLine": 1187,
  "sourceHeading": "Exception Handling Best Practices"
}
---
### 9. Exception Handling Best Practices

These are important for professional Java development and technical interviews.

### 1. Catch specific exceptions


### Bad:


```java
catch (Exception e) {

    System.out.println("Error");
}
```


### Better:


```java
catch (NumberFormatException e) {

    System.out.println("Please enter a valid number");
}
```


### 2. Never silently ignore exceptions


### Bad:


```java
catch (Exception e) {

}
```


### Better:


```java
catch (IOException e) {

    System.out.println("File operation failed: " + e.getMessage());
}
```

In production applications, use a proper logging framework.

### 3. Do not use exceptions for normal control flow


### Bad:


```java
try {

    int result = a / b;

} catch (ArithmeticException e) {

    System.out.println("Invalid divisor");
}
```


### For a predictable invalid divisor, checking beforehand is usually better:


```java
if (b != 0) {

    System.out.println(a / b);

} else {

    System.out.println("Invalid divisor");
}
```


### 4. Preserve the original exception


```java
catch (IOException e) {

    throw new RuntimeException("Unable to process file", e);
}
```


### 5. Use meaningful exception messages


### Bad:


```java
throw new IllegalArgumentException("Error");
```


### Better:


```java
throw new IllegalArgumentException(
    "Quantity must be greater than zero"
);
```


### 6. Avoid returning from finally

finally {
    return 10;  // Avoid
}

### 7. Use try-with-resources

Prefer automatic resource management for files, streams and JDBC resources.

### 8. Do not catch Throwable unnecessarily


```java
catch (Throwable e) {

}
```

This also catches serious JVM errors that applications generally should not attempt to recover from.
