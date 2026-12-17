---
{
  "schemaVersion": 1,
  "id": "java-core-java-strings-3-string-constant-pool",
  "slug": "3-string-constant-pool",
  "title": "7.3 String Constant Pool",
  "order": 3,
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
## 7.3 String Constant Pool

### What is the String Constant Pool?

The String Constant Pool, also called the String Intern Pool, is a mechanism used by Java to reuse identical strings.

In modern Java implementations, pooled String objects reside in heap memory.

### Example

```java
String s1 = "Java";
String s2 = "Java";
String s3 = new String("Java");
```

### Memory Representation

```mermaid
flowchart TD
    A["s1"] --> D["Pooled String — Java"]
    B["s2"] --> D
    C["s3"] --> E["Separate String object — Java"]
```

```java
System.out.println(s1 == s2);
System.out.println(s1 == s3);
System.out.println(s1.equals(s3));
```

**Output**

```text
true
false
true
```

### intern() Method

The `intern()` method returns the canonical pooled representation of a string.

```java
String s1 = new String("Java");

String s2 = s1.intern();

String s3 = "Java";

System.out.println(s1 == s3);
System.out.println(s2 == s3);
```

**Output**

```text
false
true
```

### Interview Question

**How many String objects are created?**

```java
String s = new String("Java");
```

- If `"Java"` is already pooled, one new String object is created by `new`.
- If the literal also needs to be created, there can be two String objects involved.
