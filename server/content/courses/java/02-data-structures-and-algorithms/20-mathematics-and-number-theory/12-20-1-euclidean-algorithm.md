---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-number-theory-20-1-euclidean-algorithm",
  "slug": "20-1-euclidean-algorithm",
  "title": "20.1 Euclidean Algorithm",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Mathematics and Number Theory",
  "difficulty": "beginner"
}
---
## 20.1 Euclidean Algorithm

Used to find the Greatest Common Divisor.

\[
GCD(a,b)=GCD(b,a\bmod b)
\]

```java
static long gcd(long a, long b) {

    while (b != 0) {

        long temp = b;

        b = a % b;

        a = temp;
    }

    return Math.abs(a);
}
```

### Dry run

```text
GCD(48,18)
GCD(18,12)
GCD(12,6)
GCD(6,0)

Answer = 6
```

Time O(log min(a,b)) for positive inputs.

### LCM

```java
long lcm = (a == 0 || b == 0)
           ? 0
           : Math.abs((a / gcd(a, b)) * b);
```

Use appropriate numeric bounds to avoid overflow.
