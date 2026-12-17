---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-additional-important-placement-patterns",
  "slug": "additional-important-placement-patterns",
  "title": "16. Additional Important Placement Patterns",
  "order": 16,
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
## 16. Additional Important Placement Patterns

These patterns are useful for improving conditional logic and matrix-based problem-solving.

### 16.1 X Pattern

#### Output

```text
*   *
 * *
  *
 * *
*   *
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= n; j++) {

        if (i == j || i + j == n + 1) {
            System.out.print("*");
        } else {
            System.out.print(" ");
        }
    }

    System.out.println();
}
```

#### Important formulas

```java
i == j
```

Represents the main diagonal.

```java
i + j == n + 1
```

Represents the secondary diagonal when using one-based indexing.

---

### 16.2 Plus Pattern

#### Output

```text
  *
  *
*****
  *
  *
```

#### Java code

```java
int n = 5;

int mid = n / 2 + 1;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= n; j++) {

        if (i == mid || j == mid) {
            System.out.print("*");
        } else {
            System.out.print(" ");
        }
    }

    System.out.println();
}
```

Use an odd value of `n` for a symmetrical centre.

---

### 16.3 Hollow Right-Angled Triangle

#### Output

```text
*
**
* *
*  *
*****
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= i; j++) {

        if (j == 1 || j == i || i == n) {
            System.out.print("*");
        } else {
            System.out.print(" ");
        }
    }

    System.out.println();
}
```

---

### 16.4 Right-Aligned Triangle

#### Output

```text
    *
   **
  ***
 ****
*****
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    // Print spaces
    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    // Print stars
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }

    System.out.println();
}
```

---

### 16.5 Hollow Pyramid

#### Output

```text
    *
   * *
  *   *
 *     *
*********
```

#### Java code

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    for (int j = 1; j <= 2 * i - 1; j++) {

        if (j == 1 || j == 2 * i - 1 || i == n) {
            System.out.print("*");
        } else {
            System.out.print(" ");
        }
    }

    System.out.println();
}
```

---

### 16.6 Hourglass Pattern

#### Output

```text
*********
 *******
  *****
   ***
    *
   ***
  *****
 *******
*********
```

#### Java code

```java
int n = 5;

// Upper half
for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    for (int j = 1; j <= 2 * i - 1; j++) {
        System.out.print("*");
    }

    System.out.println();
}

// Lower half
for (int i = 2; i <= n; i++) {

    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    for (int j = 1; j <= 2 * i - 1; j++) {
        System.out.print("*");
    }

    System.out.println();
}
```
