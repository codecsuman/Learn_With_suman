---
{
  "schemaVersion": 1,
  "id": "java-core-java-strings-5-stringbuilder",
  "slug": "5-stringbuilder",
  "title": "7.5 StringBuilder",
  "order": 5,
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
## 7.5 StringBuilder

### What is StringBuilder?

StringBuilder is a mutable sequence of characters.

We can modify its contents without creating a separate String object for every modification.

### Why do we need StringBuilder?

Consider the following code.

```java
String s = "";

for (int i = 0; i < 1000; i++) {
    s = s + "A";
}
```

Repeated String concatenation inside a loop can create many intermediate objects and repeatedly copy characters.

### Better Approach

```java
StringBuilder sb = new StringBuilder();

for (int i = 0; i < 1000; i++) {
    sb.append("A");
}

System.out.println(sb.length());
```

**Output**

```text
1000
```

### Important StringBuilder Methods

| Method | Purpose |
|---|---|
| `append()` | Adds content at the end |
| `insert()` | Inserts content at an index |
| `delete()` | Deletes a range |
| `deleteCharAt()` | Deletes a character |
| `reverse()` | Reverses contents |
| `replace()` | Replaces a range |
| `setCharAt()` | Updates a character |
| `length()` | Returns current length |
| `capacity()` | Returns current storage capacity |
| `toString()` | Converts to String |

### Complete Example

```java
public class Main {
    public static void main(String[] args) {

        StringBuilder sb = new StringBuilder("Java");

        sb.append(" Programming");
        System.out.println(sb);

        sb.insert(4, " Language");
        System.out.println(sb);

        sb.delete(4, 13);
        System.out.println(sb);

        sb.replace(0, 4, "Python");
        System.out.println(sb);

        sb.reverse();
        System.out.println(sb);
    }
}
```

**Output**

```text
Java Programming
Java Language Programming
Java Programming
Python Programming
gnimmargorP nohtyP
```

### StringBuilder Capacity

```java
StringBuilder sb = new StringBuilder();

System.out.println(sb.length());
System.out.println(sb.capacity());
```

**Output**

```text
0
16
```

The default initial capacity is 16 characters.

### DSA Example — Reverse a String

```java
class Main {
    public static void main(String[] args) {

        String s = "Hello";

        StringBuilder sb = new StringBuilder(s);

        String result = sb.reverse().toString();

        System.out.println(result);
    }
}
```

**Output**

```text
olleH
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)
