---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-binary-to-decimal-conversion",
  "slug": "binary-to-decimal-conversion",
  "title": "18. Binary to Decimal Conversion",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Programming Questions"
  ],
  "role": "lesson",
  "topicGroup": "Basic Java Programming Questions",
  "difficulty": "intermediate"
}
---
## 18. Binary to Decimal Conversion

### 18.1 Concept

Every position in a binary number represents a power of 2.

Consider the binary number `1101`.

| Binary Digit | Position | Calculation | Value |
|---|---|---|---|
| 1 | 3 | 1 × 2³ | 8 |
| 1 | 2 | 1 × 2² | 4 |
| 0 | 1 | 0 × 2¹ | 0 |
| 1 | 0 | 1 × 2⁰ | 1 |

\[
8+4+0+1=13
\]

Therefore,

```text
Binary 1101 = Decimal 13
```

### 18.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter binary number: ");

        // Read binary digits as a string
        String binary = sc.next();

        long decimal = 0;

        for (int i = 0; i < binary.length(); i++) {

            // Read current character
            char ch = binary.charAt(i);

            // Validate binary digit
            if (ch != '0' && ch != '1') {

                System.out.println("Invalid binary number");

                sc.close();
                return;
            }

            // Convert character to integer
            int digit = ch - '0';

            // Check for overflow
            if (decimal > (Long.MAX_VALUE - digit) / 2) {

                System.out.println("Number is too large");

                sc.close();
                return;
            }

            // Update decimal value
            decimal = decimal * 2 + digit;
        }

        System.out.println("Decimal = " + decimal);

        sc.close();
    }
}
```

### 18.3 Important Code Explanation

```java
char ch = binary.charAt(i);
```

Returns the character at the current index.

```java
int digit = ch - '0';
```

Converts a numeric character into an integer.

```text
'1' - '0' = 1
'0' - '0' = 0
```

#### Main Formula

```java
decimal = decimal * 2 + digit;
```

Whenever we append another binary digit, the previous value shifts one binary position to the left.

Multiplication by 2 performs this shift mathematically.

### 18.4 Dry Run

Consider `binary = "1101"`.

| i | Digit | Previous Decimal | Calculation | New Decimal |
|---|---|---|---|---|
| 0 | 1 | 0 | 0 × 2 + 1 | 1 |
| 1 | 1 | 1 | 1 × 2 + 1 | 3 |
| 2 | 0 | 3 | 3 × 2 + 0 | 6 |
| 3 | 1 | 6 | 6 × 2 + 1 | 13 |

**Output**

```text
Decimal = 13
```

### 18.5 Built-in Method

```java
String binary = "1101";

int decimal = Integer.parseInt(binary, 2);

System.out.println(decimal);
```

Here, `2` represents the base of the input number.

### 18.6 Complexity

For `d` binary digits:

- Time Complexity – **O(d)**
- Auxiliary Space – **O(1)** excluding the input string.
