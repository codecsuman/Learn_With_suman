---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-common-programming-mistakes",
  "slug": "common-programming-mistakes",
  "title": "22. Common Programming Mistakes",
  "order": 22,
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
## 22. Common Programming Mistakes

### Mistake 1 — Using Assignment Instead of Comparison

#### Incorrect

```java
int a = 10;

if (a = 10) {

    System.out.println("Equal");
}
```

This produces a compilation error because the assignment expression returns an integer, while `if` requires a Boolean condition.

#### Correct

```java
if (a == 10) {

    System.out.println("Equal");
}
```

### Mistake 2 — Semicolon After If

#### Incorrect

```java
int age = 10;

if (age >= 18);

{
    System.out.println("Eligible");
}
```

#### Output

```text
Eligible
```

The semicolon creates an empty `if` body. The following block executes independently.

#### Correct

```java
if (age >= 18) {

    System.out.println("Eligible");
}
```

### Mistake 3 — Semicolon After For Loop

```java
for (int i = 1; i <= 5; i++);

{
    System.out.println("Hello");
}
```

#### Output

```text
Hello
```

The loop executes an empty statement five times, and the following block executes once.

### Mistake 4 — Array Index Out of Bounds

#### Incorrect

```java
int[] arr = {10, 20, 30};

for (int i = 0; i <= arr.length; i++) {

    System.out.println(arr[i]);
}
```

Valid indexes are `0`, `1`, and `2`.

When `i` becomes 3, Java throws `ArrayIndexOutOfBoundsException`.

#### Correct

```java
for (int i = 0; i < arr.length; i++) {

    System.out.println(arr[i]);
}
```

### Mistake 5 — Comparing Strings With ==

#### Incorrect for content comparison

```java
String name = new String("Java");

if (name == "Java") {

    System.out.println("Equal");
}
```

`==` compares object references.

#### Correct

```java
if ("Java".equals(name)) {

    System.out.println("Equal");
}
```

### Mistake 6 — Forgetting Break in Traditional Switch

```java
int x = 1;

switch (x) {

    case 1:
        System.out.println("One");

    case 2:
        System.out.println("Two");
}
```

#### Output

```text
One
Two
```

Use `break` when fall-through is unintended.

### Mistake 7 — Incorrect Loop Update

```java
for (int i = 1; i <= 5; i--) {

    System.out.println(i);
}
```

The variable decreases even though the intended direction is increasing. With Java's `int` arithmetic, this can run for billions of iterations before integer overflow changes the result.
