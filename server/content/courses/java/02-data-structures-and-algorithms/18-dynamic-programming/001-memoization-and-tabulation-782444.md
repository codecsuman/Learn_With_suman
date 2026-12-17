---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-memoization-and-tabulation-782444617a",
  "slug": "memoization-and-tabulation",
  "title": "Memoization and tabulation",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "1D Dynamic Programming",
  "sourceStartLine": 14927,
  "sourceEndLine": 14986,
  "sourceHeading": "Memoization and Tabulation"
}
---
### 18.2 Memoization and Tabulation

Naive Fibonacci recursion

```java
int fib(int n) {

    if (n <= 1) return n;

    return fib(n - 1) + fib(n - 2);
}
```

The same subproblems are solved repeatedly.
Repeated highlighted subproblems can be calculated once and reused.
Memoization — Top-down

```java
int fib(int n, int[] memo) {

    if (n <= 1) return n;

    if (memo[n] != -1) return memo[n];

    return memo[n] =
        fib(n - 1, memo) + fib(n - 2, memo);
}
```

Initialize memo with -1.
Tabulation — Bottom-up

```java
int fib(int n) {

    if (n <= 1) return n;

    int[] dp = new int[n + 1];

    dp[1] = 1;

    for (int i = 2; i <= n; i++) {

        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}
```

Space optimization
If a state only depends on a few earlier states, store only those values.

```java
public int fib(int n) {

    int a = 0;
    int b = 1;

    for (int i = 0; i < n; i++) {

        int next = a + b;

        a = b;
        b = next;
    }

    return a;
}
```

This is the space-optimized implementation for Fibonacci Number — LC 509 under its bounded input constraints.

| Approach | Time | Space |
| --- | --- | --- |
| Naive recursion | Exponential | O(n) |
| Memoization | O(n) | O(n) |
| Tabulation | O(n) | O(n) |
| Space optimized | O(n) | O(1) |
