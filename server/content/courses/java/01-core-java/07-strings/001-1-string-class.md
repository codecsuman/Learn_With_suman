---
{
  "schemaVersion": 1,
  "id": "java-core-java-strings-1-string-class",
  "slug": "1-string-class",
  "title": "7.1 String Class",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Strings"
  ],
  "role": "lesson",
  "topicGroup": "Strings",
  "difficulty": "beginner"
}
---
## 7.1 String Class

Strings are one of the most important topics for Java development, DSA, competitive programming and placement interviews.

### What is a String?

A String is an object that represents a sequence of characters.

Examples:

```java
String name = "Suman";
String language = "Java";
String message = "Hello World";
```

The `String` class belongs to the `java.lang` package, which Java imports automatically.

### Characteristics of String

- String is a non-primitive data type.
- String is a class.
- String objects are immutable.
- The String class is final.
- String supports Unicode characters.
- String implements `Serializable`, `Comparable<String>` and `CharSequence`, among other interfaces.

### Different ways to create a String

#### Method 1 — Using String Literal

```java
String s = "Java";
```

Java checks the String Constant Pool for an existing matching string and reuses it when available.

#### Method 2 — Using the new Keyword

```java
String s = new String("Java");
```

This creates a new String object even if an equivalent pooled string already exists.

#### Method 3 — Using Character Array

```java
char[] arr = {'J', 'a', 'v', 'a'};

String s = new String(arr);

System.out.println(s);
```

**Output**

```text
Java
```

#### Method 4 — Using String.valueOf()

```java
int number = 12345;

String s = String.valueOf(number);

System.out.println(s);
```

**Output**

```text
12345
```

### String Indexing

```java
String str = "JAVA";
```

| Character | J | A | V | A |
|---|---|---|---|---|
| Index | 0 | 1 | 2 | 3 |

```java
System.out.println(str.charAt(0));
System.out.println(str.charAt(2));
```

**Output**

```text
J
V
```

String indexing starts from zero. Java indexes UTF-16 code units, so some characters, such as certain emojis, occupy two positions.
