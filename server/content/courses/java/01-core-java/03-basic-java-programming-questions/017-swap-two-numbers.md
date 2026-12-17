---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-swap-two-numbers",
  "slug": "swap-two-numbers",
  "title": "16. Swap Two Numbers",
  "order": 17,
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
## 16. Swap Two Numbers

### 16.1 Problem Statement

Exchange the values of two variables.

**Before swapping**

```text
a = 10
b = 20
```

**After swapping**

```text
a = 20
b = 10
```

### 16.2 Approach 1 – Using Temporary Variable

```java
public class Main {

    public static void main(String[] args) {

        int a = 10;
        int b = 20;

        System.out.println("Before swapping");

        System.out.println("a = " + a);
        System.out.println("b = " + b);

        // Store original value of a
        int temp = a;

        // Assign b to a
        a = b;

        // Assign original a to b
        b = temp;

        System.out.println("After swapping");

        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }
}
```

#### Dry Run

| Statement | a | b | temp |
|---|---|---|---|
| Initial | 10 | 20 | — |
| temp = a | 10 | 20 | 10 |
| a = b | 20 | 20 | 10 |
| b = temp | 20 | 10 | 10 |

### 16.3 Approach 2 – Without Temporary Variable

```java
int a = 10;
int b = 20;

a = a + b;

b = a - b;

a = a - b;
```

#### Dry Run

| Statement | a | b |
|---|---|---|
| Initial | 10 | 20 |
| a = a + b | 30 | 20 |
| b = a - b | 30 | 10 |
| a = a - b | 20 | 10 |

The intermediate addition can overflow. Java integer wraparound still preserves this swap for ordinary `int` arithmetic, but the temporary-variable approach is clearer.

### 16.4 Approach 3 – XOR Operator

```java
int a = 10;
int b = 20;

a = a ^ b;

b = a ^ b;

a = a ^ b;
```

Important XOR properties:

```text
a ^ a = 0

a ^ 0 = a

a ^ b = b ^ a
```

#### Dry Run

| Statement | a | b |
|---|---|---|
| Initial | 10 | 20 |
| a = a ^ b | 30 | 20 |
| b = a ^ b | 30 | 10 |
| a = a ^ b | 20 | 10 |

### 16.5 Complexity

All three approaches use:

- Time Complexity – **O(1)**
- Space Complexity – **O(1)**

**Recommended approach:** Use the temporary variable in normal development because it is readable and easy to maintain.
