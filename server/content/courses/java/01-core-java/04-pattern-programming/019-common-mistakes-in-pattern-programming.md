---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-common-mistakes-in-pattern-programming",
  "slug": "common-mistakes-in-pattern-programming",
  "title": "19. Common Mistakes in Pattern Programming",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Pattern Programming"
  ],
  "role": "lesson",
  "topicGroup": "Pattern Programming",
  "difficulty": "intermediate"
}
---
## 19. Common Mistakes in Pattern Programming

### Mistake 1 — Using println inside the inner loop

Incorrect

```java
for (int j = 1; j <= 5; j++) {
    System.out.println("*");
}
```

Output

```text
*
*
*
*
*
```

Correct

```java
for (int j = 1; j <= 5; j++) {
    System.out.print("*");
}

System.out.println();
```

Output

```text
*****
```

### Mistake 2 — Using the wrong loop condition

```java
j <= n
```

Prints a fixed number of elements.

```java
j <= i
```

Prints elements according to the current row.

### Mistake 3 — Forgetting type casting

Incorrect

```java
System.out.print('A' + 1);
```

Output

```text
66
```

Correct

```java
System.out.print((char) ('A' + 1));
```

Output

```text
B
```

### Mistake 4 — Resetting the counter

Incorrect for continuous number patterns

```java
for (int i = 1; i <= n; i++) {
    int num = 1;
}
```

Correct

```java
int num = 1;

for (int i = 1; i <= n; i++) {
    // Use and increment num here
}
```

### Mistake 5 — Incorrect spacing

```java
System.out.print("* ");
```

Occupies two character positions.

```java
System.out.print("*");
```

Occupies one character position.

Always maintain consistent spacing when creating symmetrical patterns.

### Mistake 6 — Duplicating the middle row

For diamond and butterfly patterns with a single middle row, use

```java
for (int i = n - 1; i >= 1; i--)
```

### Mistake 7 — Mixing zero-based and one-based indexing

| Indexing | Main diagonal | Secondary diagonal |
|---|---|---|
| Zero-based | `i == j` | `i + j == n - 1` |
| One-based | `i == j` | `i + j == n + 1` |
