---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-permutations-and-combinations-f8eb92833c",
  "slug": "permutations-and-combinations",
  "title": "Permutations and combinations",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16366,
  "sourceEndLine": 16395,
  "sourceHeading": "Permutations and Combinations"
}
---
### 20.6 Permutations and Combinations


### The number of ordered selections:


```text
\[
{}^nP_r=\frac{n!}{(n-r)!}
\]
```


### The number of unordered selections:


```text
\[
{}^nC_r=\frac{n!}{r!(n-r)!}
\]
```

Safe combination calculation using BigInteger
static java.math.BigInteger nCr(int n, int r) {

    if (r &lt; 0 || r &gt; n)

```java
        return java.math.BigInteger.ZERO;

    r = Math.min(r, n-r);

```

    java.math.BigInteger ans =
        java.math.BigInteger.ONE;


```java
    for (int i = 1; i <= r; i++) {

        ans = ans.multiply(
            java.math.BigInteger.valueOf(n-r+i)
        ).divide(java.math.BigInteger.valueOf(i));
    }

    return ans;
}
```

Use an appropriate modulus and modular inverses when the problem requests combinations modulo a prime.
