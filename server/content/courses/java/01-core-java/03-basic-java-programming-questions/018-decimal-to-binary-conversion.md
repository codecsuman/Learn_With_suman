---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-decimal-to-binary-conversion",
  "slug": "decimal-to-binary-conversion",
  "title": "17. Decimal to Binary Conversion",
  "order": 18,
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
## 17. Decimal to Binary Conversion

### 17.1 Concept

The decimal number system uses base 10.

```text
0 1 2 3 4 5 6 7 8 9
```

The binary number system uses base 2.

```text
0 1
```

### 17.2 Decimal and Binary Table

| Decimal | Binary |
|---|---|
| 0 | 0 |
| 1 | 1 |
| 2 | 10 |
| 3 | 11 |
| 4 | 100 |
| 5 | 101 |
| 6 | 110 |
| 7 | 111 |
| 8 | 1000 |
| 9 | 1001 |
| 10 | 1010 |
| 15 | 1111 |
| 16 | 10000 |

### 17.3 Conversion Logic

Convert decimal 13 into binary.

| Number | Divide by 2 | Remainder |
|---|---|---|
| 13 | 6 | 1 |
| 6 | 3 | 0 |
| 3 | 1 | 1 |
| 1 | 0 | 1 |

Read the remainders from bottom to top.

```text
1101
```

### 17.4 Java Program

This program converts non-negative decimal integers.

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter decimal number: ");
        int num = sc.nextInt();

        if (num < 0) {

            System.out.println("Enter a non-negative number");

            sc.close();
            return;
        }

        // Store binary digits
        StringBuilder binary = new StringBuilder();

        do {

            // Find remainder
            int remainder = num % 2;

            // Add remainder to StringBuilder
            binary.append(remainder);

            // Divide number by 2
            num /= 2;

        } while (num > 0);

        // Reverse collected remainders
        binary.reverse();

        System.out.println("Binary = " + binary);

        sc.close();
    }
}
```

### 17.5 Code Explanation

```java
StringBuilder binary = new StringBuilder();
```

Creates a mutable sequence of characters.

```java
binary.append(remainder);
```

Adds the remainder at the end.

```java
binary.reverse();
```

Reverses the collected binary digits into the correct order.

### 17.6 Dry Run

Consider `num = 13`.

| num | Remainder | Stored Digits | Updated num |
|---|---|---|---|
| 13 | 1 | 1 | 6 |
| 6 | 0 | 10 | 3 |
| 3 | 1 | 101 | 1 |
| 1 | 1 | 1011 | 0 |

After reversing,

```text
1011 → 1101
```

### 17.7 Built-in Method

```java
int num = 13;

String binary = Integer.toBinaryString(num);

System.out.println(binary);
```

**Output**

```text
1101
```

For negative integers, this built-in method returns the two's-complement binary representation.

### 17.8 Complexity

- Time Complexity – **O(log₂ n)** for positive input.
- Space Complexity – **O(log₂ n)** including the binary representation.

### 17.9 Practice Questions

- Decimal to octal.
- Decimal to hexadecimal.
- Decimal to binary using recursion.
- Count set bits in a number.
- LeetCode 191 – Number of 1 Bits.
