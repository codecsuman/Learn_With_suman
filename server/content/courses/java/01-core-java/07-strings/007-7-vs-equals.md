---
{
  "schemaVersion": 1,
  "id": "java-core-java-strings-7-vs-equals",
  "slug": "7-vs-equals",
  "title": "7.7 == vs equals()",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Strings"
  ],
  "role": "lesson",
  "topicGroup": "Strings",
  "difficulty": "intermediate"
}
---
## 7.7 == vs equals()

### The == Operator

For objects, `==` checks whether two references point to the same object.

### The equals() Method

For Strings, `equals()` compares their character contents.

```java
public class Main {
    public static void main(String[] args) {

        String a = "Java";
        String b = "Java";
        String c = new String("Java");

        System.out.println(a == b);
        System.out.println(a == c);

        System.out.println(a.equals(b));
        System.out.println(a.equals(c));
    }
}
```

**Output**

```text
true
false
true
true
```

### Comparison

| Feature | `==` | `equals()` |
|---|---|---|
| Type | Operator | Method |
| Primitive comparison | Compares values | Not directly applicable |
| Object comparison | Reference identity | Depends on implementation |
| String comparison | Reference identity | Character content |
| Can be overridden | No | Yes |

### Null-Safe Comparison

```java
String name = null;

System.out.println("Java".equals(name));
```

**Output**

```text
false
```

Another approach:

```java
import java.util.Objects;

Objects.equals(name, "Java");
```

### Important Interview Question

```java
String a = "Java";
String b = "Ja" + "va";

System.out.println(a == b);
```

**Output**

```text
true
```

The compiler evaluates this constant expression and uses the pooled string.

```java
String a = "Java";
String part = "Ja";

String b = part + "va";

System.out.println(a == b);
System.out.println(a.equals(b));
```

**Output**

```text
false
true
```

Here, concatenation happens at runtime because `part` is a non-final variable.
