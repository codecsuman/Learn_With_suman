---
{
  "schemaVersion": 1,
  "id": "java-core-java-strings-2-string-immutability",
  "slug": "2-string-immutability",
  "title": "7.2 String Immutability",
  "order": 2,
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
## 7.2 String Immutability

### What is Immutability?

Immutability means that once an object is created, its contents cannot be changed.

### Example

```java
public class Main {
    public static void main(String[] args) {

        String s = "Java";

        s.concat(" Programming");

        System.out.println(s);
    }
}
```

**Output**

```text
Java
```

### Why?

```java
s.concat(" Programming");
```

The `concat()` method returns a String containing `"Java Programming"`. We did not store that returned value.

### Correct Approach

```java
String s = "Java";

s = s.concat(" Programming");

System.out.println(s);
```

**Output**

```text
Java Programming
```

### Memory Understanding

```mermaid
flowchart TD
    A["Before reassignment"] --> B["s"]
    B --> C["Java"]
    D["After reassignment"] --> E["s"]
    E --> F["Java Programming"]
    D --> G["Original object remains unchanged"]
    G --> C
```

### Why is String Immutable in Java?

| Reason | Explanation |
|---|---|
| Security | Prevents changes to strings used in sensitive operations |
| Thread safety | Multiple threads can safely share immutable strings |
| String pool | Identical strings can safely share an object |
| Hashing | Hash values remain stable |
| Reliability | Methods cannot unexpectedly modify a supplied String |

### Important Interview Example

```java
String a = "Hello";
String b = a;

a = a + " World";

System.out.println(a);
System.out.println(b);
```

**Output**

```text
Hello World
Hello
```

Both variables originally referred to the same object. Reassigning `a` leaves `b` unchanged.
