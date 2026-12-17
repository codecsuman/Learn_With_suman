---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-output-based-interview-questions",
  "slug": "output-based-interview-questions",
  "title": "24. Output-Based Interview Questions",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Control Flow"
  ],
  "role": "lesson",
  "topicGroup": "Control Flow",
  "difficulty": "intermediate"
}
---
## 24. Output-Based Interview Questions

Try solving these questions manually before checking the answers.

### Question 1

```java
int x = 10;

if (x > 5)
    System.out.println("A");
else
    System.out.println("B");

System.out.println("C");
```

**Answer**

```text
A
C
```

### Question 2

```java
for (int i = 1; i <= 5; i += 2) {

    System.out.print(i + " ");
}
```

**Answer**

```text
1 3 5
```

### Question 3

```java
int i = 5;

while (i-- > 0) {

    System.out.print(i + " ");
}
```

**Answer**

```text
4 3 2 1 0
```

The comparison uses the previous value of `i`. The decrement occurs before the loop body executes.

### Question 4

```java
int i = 10;

do {

    System.out.println(i);

    i++;

} while (i < 5);
```

**Answer**

```text
10
```

### Question 5

```java
for (int i = 1; i <= 5; i++) {

    if (i == 2) {
        continue;
    }

    if (i == 4) {
        break;
    }

    System.out.print(i + " ");
}
```

**Answer**

```text
1 3
```

### Question 6

```java
int count = 0;

for (int i = 1; i <= 3; i++) {

    for (int j = 1; j <= 4; j++) {

        count++;
    }
}

System.out.println(count);
```

**Answer**

```text
12
```

### Question 7

```java
int count = 0;

for (int i = 1; i <= 4; i++) {

    for (int j = 1; j <= i; j++) {

        count++;
    }
}

System.out.println(count);
```

**Answer**

```text
10
```

Calculation

\[
1+2+3+4=10
\]

### Question 8

```java
int x = 2;

switch (x) {

    case 1:
        System.out.print("A");

    case 2:
        System.out.print("B");

    case 3:
        System.out.print("C");

    default:
        System.out.print("D");
}
```

**Answer**

```text
BCD
```

### Question 9

```java
int[] arr = {1, 2, 3};

for (int x : arr) {

    x = x + 10;
}

System.out.println(arr[0]);
```

**Answer**

```text
1
```

### Question 10

```java
int i = 1;

while (i <= 10) {

    System.out.print(i + " ");

    i *= 2;
}
```

**Answer**

```text
1 2 4 8
```
