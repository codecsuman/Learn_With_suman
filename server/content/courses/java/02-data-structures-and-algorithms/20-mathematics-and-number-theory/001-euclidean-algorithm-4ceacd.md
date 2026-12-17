---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-euclidean-algorithm-4ceacd887f",
  "slug": "euclidean-algorithm",
  "title": "Euclidean algorithm",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16215,
  "sourceEndLine": 16246,
  "sourceHeading": "Euclidean Algorithm"
}
---
### 20.1 Euclidean Algorithm


### Find the greatest common divisor using the relationship:


```text
\[
gcd(a,b)=gcd(b,a\bmod b)
\]
```


```java
static long gcd(int a, int b) {

    long x = Math.abs((long) a);
    long y = Math.abs((long) b);

    while (y != 0) {

        long temp = y;

        y = x % y;

        x = temp;
    }

    return x;
}
```


### For GCD(48,18):


### 48 % 18 = 12


### 18 % 12 = 6


### 12 % 6  = 0

Answer: 6.

Time: O(log(min(a,b))) for positive inputs.


### LCM for nonzero values:


```java
long lcm = Math.abs((long) a / gcd(a,b) * b);
```

If either number is zero, LCM is zero.
