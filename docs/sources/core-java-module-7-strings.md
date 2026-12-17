# Module 7: Strings in Java

Strings are one of the most important topics for Java development, DSA, competitive programming and placement interviews.

---

## 7.1 String Class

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

---

## 7.6 StringBuffer

StringBuffer is a mutable sequence of characters with synchronized methods.

It is useful when multiple threads share and modify the same character buffer.

```java
public class Main {
    public static void main(String[] args) {

        StringBuffer sb = new StringBuffer("Hello");

        sb.append(" Java");

        System.out.println(sb);

        sb.reverse();

        System.out.println(sb);
    }
}
```

**Output**

```text
Hello Java
avaJ olleH
```

Individual synchronized operations are thread-safe. A sequence of dependent operations may still require additional synchronization.

### String vs StringBuilder vs StringBuffer

| Feature | String | StringBuilder | StringBuffer |
|---|---|---|---|
| Mutable | No | Yes | Yes |
| Thread-safe | Yes, through immutability | No | Yes, individual operations |
| Synchronization | Unnecessary | No | Yes |
| Repeated modification | Less efficient | Usually fastest | Synchronization overhead |
| Introduced | Java 1.0 | Java 5 | Java 1.0 |
| Best use | Fixed text | DSA and local modifications | Shared mutable text |

**Placement tip:** Prefer StringBuilder for most string manipulation problems in DSA.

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

---

## 7.8 Regular Expressions (Regex)

### What is Regex?

A regular expression is a pattern used to search, validate, extract or replace text.

### Real-World Applications

- Email validation
- Mobile number validation
- Password validation
- Searching text
- Removing special characters
- Extracting numbers
- Form validation

### Important Regex Symbols

| Pattern | Meaning |
|---|---|
| `.` | Any character except line terminators by default |
| `[abc]` | a, b or c |
| `[^abc]` | Any character except a, b or c |
| `[a-z]` | Lowercase English letters |
| `[A-Z]` | Uppercase English letters |
| `[0-9]` | Digits |
| `\d` | Digit |
| `\D` | Non-digit |
| `\w` | Word character |
| `\s` | Whitespace |
| `\S` | Non-whitespace |
| `*` | Zero or more |
| `+` | One or more |
| `?` | Zero or one |
| `{n}` | Exactly n occurrences |
| `{n,m}` | Between n and m occurrences |
| `^` | Beginning anchor |
| `$` | Ending anchor |
| `\|` | Literal pipe character |
| `()` | Grouping |

Java String literals require backslashes to be escaped. For example, regex `\d` is written as `"\\d"`.

### Example 1 — Check Only Numbers

```java
String s = "123456";

System.out.println(s.matches("\\d+"));
```

**Output**

```text
true
```

### Example 2 — Validate a 10-Digit Indian Mobile Number Format

```java
String mobile = "9876543210";

boolean valid = mobile.matches("[6-9]\\d{9}");

System.out.println(valid);
```

**Output**

```text
true
```

#### Explanation

- `[6-9]` matches the first digit.
- `\\d` matches a digit.
- `{9}` requires nine additional digits.
- `matches()` checks the entire input.

### Example 3 — Basic Email Format Validation

```java
String email = "suman@gmail.com";

String regex =
    "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$";

System.out.println(email.matches(regex));
```

**Output**

```text
true
```

This is a basic learning example. It cannot verify whether an email address exists or handle every valid email format.

### Example 4 — Remove Special Characters

```java
String s = "Ja@va#123!";

String result = s.replaceAll("[^a-zA-Z0-9]", "");

System.out.println(result);
```

**Output**

```text
Java123
```

### Example 5 — Extract Numbers Using Pattern and Matcher

```java
import java.util.regex.Pattern;
import java.util.regex.Matcher;

public class Main {
    public static void main(String[] args) {

        String text = "Java 21 and Java 17";

        Pattern pattern = Pattern.compile("\\d+");

        Matcher matcher = pattern.matcher(text);

        while (matcher.find()) {
            System.out.println(matcher.group());
        }
    }
}
```

**Output**

```text
21
17
```

| Method | Purpose |
|---|---|
| `compile()` | Compiles a regex pattern |
| `matcher()` | Creates a matcher for input |
| `find()` | Searches for the next match |
| `matches()` | Checks the entire input region |
| `group()` | Returns matched text |

---

## 7.9 String Formatting

String formatting helps display data in a structured format.

### 1. String.format()

```java
String name = "Suman";
int age = 22;

String result = String.format(
    "My name is %s and I am %d years old.",
    name, age
);

System.out.println(result);
```

**Output**

```text
My name is Suman and I am 22 years old.
```

### 2. System.out.printf()

```java
double price = 125.6789;

System.out.printf("Price = %.2f", price);
```

**Output** (with a decimal-point locale)

```text
Price = 125.68
```

### Formatting Specifiers

| Specifier | Purpose |
|---|---|
| `%s` | String |
| `%d` | Decimal integer |
| `%f` | Floating-point number |
| `%.2f` | Two decimal places |
| `%c` | Character |
| `%b` | Boolean |
| `%x` | Hexadecimal |
| `%o` | Octal |
| `%n` | Platform-specific newline |
| `%05d` | Integer padded with zeros |
| `%-10s` | Left-aligned text |
| `%%` | Percentage symbol |

### 3. formatted() Method — Java 15+

```java
String result = "Welcome %s".formatted("Suman");

System.out.println(result);
```

**Output**

```text
Welcome Suman
```

### 4. Table Formatting

```java
System.out.printf("%-12s %5s%n", "Name", "Marks");
System.out.printf("%-12s %5d%n", "Suman", 90);
System.out.printf("%-12s %5d%n", "Rahul", 85);
```

**Output**

```text
Name         Marks
Suman           90
Rahul           85
```

---

## Module 7 — Practice Programming Questions

| No. | Question | Difficulty |
|---|---|---|
| 1 | Reverse a String | Easy |
| 2 | Check palindrome String | Easy |
| 3 | Count vowels and consonants | Easy |
| 4 | Count words in a sentence | Easy |
| 5 | Count character frequency | Easy |
| 6 | Remove duplicate characters | Easy |
| 7 | Remove whitespace | Easy |
| 8 | Find duplicate characters | Easy |
| 9 | Find first non-repeating character | Easy |
| 10 | Check whether two Strings are anagrams | Easy |
| 11 | Reverse individual words | Easy |
| 12 | Find longest word | Easy |
| 13 | String compression | Medium |
| 14 | Check String rotation | Medium |
| 15 | Generate all substrings | Medium |
| 16 | Generate all permutations | Medium |
| 17 | Longest common prefix | Easy |
| 18 | Longest substring without repeating characters | Medium |
| 19 | Longest palindromic substring | Medium |
| 20 | Minimum window substring | Hard |

### Important LeetCode Questions

| Number | Problem |
|---|---|
| 344 | Reverse String |
| 125 | Valid Palindrome |
| 242 | Valid Anagram |
| 387 | First Unique Character in a String |
| 14 | Longest Common Prefix |
| 151 | Reverse Words in a String |
| 205 | Isomorphic Strings |
| 49 | Group Anagrams |
| 3 | Longest Substring Without Repeating Characters |
| 5 | Longest Palindromic Substring |
| 443 | String Compression |
| 76 | Minimum Window Substring |
