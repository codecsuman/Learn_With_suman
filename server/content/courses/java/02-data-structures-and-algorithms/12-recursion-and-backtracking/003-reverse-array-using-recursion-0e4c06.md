---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-reverse-array-using-recursion-0e4c063362",
  "slug": "reverse-array-using-recursion",
  "title": "Reverse array using recursion",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 12268,
  "sourceEndLine": 12313,
  "sourceHeading": "Recursion Fundamentals"
}
---
### 12.1 Recursion Fundamentals

Recursion occurs when a method calls itself to solve a smaller version of a problem.


### Every correct recursive algorithm requires:

- A base case.
- Progress toward the base case.
- A recursive transition.
Factorial

```java
static long factorial(int n) {

    if (n < 0 || n > 20)
        throw new IllegalArgumentException();

    if (n <= 1) return 1;

    return n * factorial(n - 1);
}
```


### For 5:

factorial(5)
= 5 × factorial(4)
= 5 × 4 × factorial(3)
= 5 × 4 × 3 × factorial(2)
= 5 × 4 × 3 × 2 × 1
= 120
Time: O(n). Space: O(n).
Fibonacci using recursion

```java
static int fib(int n) {

    if (n <= 1) return n;

    return fib(n - 1) + fib(n - 2);
}
```

For nonnegative n, the naive recursive Fibonacci algorithm has exponential running time and O(n) stack space. Dynamic programming reduces its runtime to O(n).
Reverse array using recursion

```java
static void reverse(int[] a, int l, int r) {

    if (l >= r) return;

    int temp = a[l];

    a[l] = a[r];
    a[r] = temp;

    reverse(a, l + 1, r - 1);
}
```

Time: O(n). Recursive space: O(n).
