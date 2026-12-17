---
{
  "schemaVersion": 1,
  "id": "java-core-java-strings-4-string-methods",
  "slug": "4-string-methods",
  "title": "7.4 String Methods",
  "order": 4,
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
## 7.4 String Methods

### Important String Methods

| Method | Purpose | Example | Result |
|---|---|---|---|
| `length()` | Returns length | `"Java".length()` | 4 |
| `charAt()` | Returns character | `"Java".charAt(1)` | a |
| `toUpperCase()` | Converts to uppercase | `"java".toUpperCase()` | JAVA |
| `toLowerCase()` | Converts to lowercase | `"JAVA".toLowerCase()` | java |
| `trim()` | Removes basic surrounding whitespace | `" Java ".trim()` | Java |
| `strip()` | Removes surrounding Java whitespace | `" Java ".strip()` | Java |
| `equals()` | Compares content | `"Java".equals("Java")` | true |
| `equalsIgnoreCase()` | Ignores case | `"Java".equalsIgnoreCase("JAVA")` | true |
| `contains()` | Checks substring | `"Java".contains("av")` | true |
| `indexOf()` | First matching index | `"Java".indexOf("a")` | 1 |
| `lastIndexOf()` | Last matching index | `"Java".lastIndexOf("a")` | 3 |
| `startsWith()` | Checks starting text | `"Java".startsWith("Ja")` | true |
| `endsWith()` | Checks ending text | `"Java".endsWith("va")` | true |
| `substring()` | Extracts a portion | `"Java".substring(1,3)` | av |
| `replace()` | Replaces literal content | `"Java".replace('a','o')` | Jovo |
| `concat()` | Joins strings | `"Ja".concat("va")` | Java |
| `isEmpty()` | Checks zero length | `"".isEmpty()` | true |
| `isBlank()` | Checks empty or whitespace | `"  ".isBlank()` | true |
| `repeat()` | Repeats content | `"Hi".repeat(3)` | HiHiHi |
| `compareTo()` | Lexicographical comparison | `"A".compareTo("B")` | -1 |
| `toCharArray()` | Converts to character array | `"Java".toCharArray()` | `[J,a,v,a]` |
| `split()` | Splits using regex | `"A,B".split(",")` | `[A,B]` |

### 1. substring()

```java
String s = "Programming";

System.out.println(s.substring(0, 7));
System.out.println(s.substring(3));
```

**Output**

```text
Program
gramming
```

```java
substring(startIndex, endIndex);
```

- Starting index is included.
- Ending index is excluded.

### 2. split()

```java
String sentence = "Java is easy";

String[] words = sentence.split(" ");

for (String word : words) {
    System.out.println(word);
}
```

**Output**

```text
Java
is
easy
```

### 3. toCharArray()

```java
String s = "Java";

char[] arr = s.toCharArray();

for (char ch : arr) {
    System.out.println(ch);
}
```

**Output**

```text
J
a
v
a
```

### 4. compareTo()

```java
System.out.println("Apple".compareTo("Banana"));
System.out.println("Java".compareTo("Java"));
System.out.println("Z".compareTo("A"));
```

**Output**

```text
-1
0
25
```

| Return value | Meaning |
|---|---|
| Negative | First string comes before second |
| Zero | Both strings are equal |
| Positive | First string comes after second |

### 5. String Conversion

```java
// String to integer
int number = Integer.parseInt("123");

// Integer to String
String text = String.valueOf(123);

// String to double
double price = Double.parseDouble("99.50");

// Character to String
String letter = String.valueOf('A');
```
