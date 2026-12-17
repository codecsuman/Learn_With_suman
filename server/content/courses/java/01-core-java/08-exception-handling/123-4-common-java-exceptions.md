---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-4-common-java-exceptions",
  "slug": "4-common-java-exceptions",
  "title": "8.4 Common Java Exceptions",
  "order": 123,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Exception Handling"
  ],
  "role": "lesson",
  "topicGroup": "Exception Handling",
  "difficulty": "beginner"
}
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
