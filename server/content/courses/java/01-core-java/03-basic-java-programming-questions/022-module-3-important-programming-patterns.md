---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-module-3-important-programming-patterns",
  "slug": "module-3-important-programming-patterns",
  "title": "Module 3 – Important Programming Patterns",
  "order": 22,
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
## Module 3 – Important Programming Patterns

Instead of memorising all 20 programs individually, understand these reusable programming patterns.

### Pattern 1 – Divisibility

```java
if (num % i == 0) {

}
```

Used in:

- Even or odd
- Prime number
- Factors
- Perfect number
- GCD
- Leap year

### Pattern 2 – Digit Extraction

```java
while (num > 0) {

    int digit = num % 10;

    num /= 10;
}
```

Used in:

- Armstrong number
- Palindrome number
- Strong number
- Sum of digits
- Count digits
- Reverse number

### Pattern 3 – Accumulation

```java
int sum = 0;

for (int i = 1; i <= n; i++) {

    sum += i;
}
```

Used in:

- Sum of natural numbers
- Sum of digits
- Perfect number
- Armstrong number
- Strong number

### Pattern 4 – Multiplication

```java
long result = 1;

for (int i = 1; i <= n; i++) {

    result *= i;
}
```

Used in:

- Factorial
- Product of digits
- Power calculations

### Pattern 5 – Reverse Construction

```java
reverse = reverse * 10 + digit;
```

Used in:

- Reverse number
- Palindrome number
- Digit manipulation

### Pattern 6 – Boolean Flag

```java
boolean flag = true;

if (condition) {

    flag = false;
}
```

Used in:

- Prime number
- Searching
- Validation
- Sorted array checking
- Condition-based problems

### Pattern 7 – Square Root Optimization

```java
for (int i = 1; i <= num / i; i++) {

}
```

Used in:

- Prime checking
- Finding factors
- Perfect number
- Prime factorization

### Pattern 8 – Repeated Division

```java
while (num > 0) {

    int remainder = num % base;

    num /= base;
}
```

Used in:

- Decimal to binary
- Decimal to octal
- Decimal to hexadecimal
- Digit extraction
