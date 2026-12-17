---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-11-placement-output-based-questions",
  "slug": "11-placement-output-based-questions",
  "title": "5.11 Placement Output-Based Questions",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Methods"
  ],
  "role": "lesson",
  "topicGroup": "Methods",
  "difficulty": "intermediate"
}
---
## 5.11 Placement Output-Based Questions

### Question 1

```java
static void change(int x) {

    x = x + 10;
}

public static void main(String[] args) {

    int x = 5;

    change(x);

    System.out.println(x);
}
```

**Answer**

```text
5
```

**Reason:** Primitive pass by value.

---

### Question 2

```java
static int test(int x) {

    return x * x;
}

public static void main(String[] args) {

    System.out.println(test(test(2)));
}
```

**Answer**

```text
16
```

**Explanation**

```text
test(2) = 4

test(4) = 16
```

---

### Question 3

```java
static void show(int x) {

    System.out.println("Integer");
}

static void show(double x) {

    System.out.println("Double");
}

public static void main(String[] args) {

    show(10);
    show(10.5);
    show('A');
}
```

**Answer**

```text
Integer
Double
Integer
```

**Reason:** Method overloading and primitive widening.

---

### Question 4

```java
static void fun(int n) {

    if (n == 0) {
        return;
    }

    System.out.print(n + " ");

    fun(n - 1);

    System.out.print(n + " ");
}

public static void main(String[] args) {

    fun(3);
}
```

**Answer**

```text
3 2 1 1 2 3
```

#### Dry run

| Phase | Operation | Output |
|---|---|---:|
| Calling | `fun(3)` | 3 |
| Calling | `fun(2)` | 2 |
| Calling | `fun(1)` | 1 |
| Base case | `fun(0)` | — |
| Returning | `fun(1)` | 1 |
| Returning | `fun(2)` | 2 |
| Returning | `fun(3)` | 3 |

---

### Question 5

```java
static void modify(int[] arr) {

    arr[0] = 50;

    arr = new int[]{100, 200};

    arr[0] = 500;
}

public static void main(String[] args) {

    int[] arr = {10, 20};

    modify(arr);

    System.out.println(arr[0]);
}
```

**Answer**

```text
50
```

**Explanation**

1. `arr[0] = 50` modifies the original array.
2. The parameter is reassigned to a new array.
3. `arr[0] = 500` modifies the new array.
4. The caller still references the original array containing 50.
