---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-sieve-of-eratosthenes-f6a9dfcce6",
  "slug": "sieve-of-eratosthenes",
  "title": "Sieve of Eratosthenes",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16247,
  "sourceEndLine": 16304,
  "sourceHeading": "Sieve of Eratosthenes"
}
---
### 20.2 Sieve of Eratosthenes

Find all primes up to n by marking multiples of each prime.

```java
static boolean[] sieve(int n) {

    boolean[] prime = new boolean[n+1];

    Arrays.fill(prime, true);

    prime[0] = false;

    if (n >= 1) prime[1] = false;

    for (int p = 2; (long) p*p <= n; p++) {

        if (prime[p]) {

            for (long j = (long)p*p; j <= n; j += p) {

                prime[(int) j] = false;
            }
        }
    }

    return prime;
}
```

Prime sieve — numbers 1 to 30
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
Remove 1; it is not prime.ResetNext prime
Time: O(n log log n). Space: O(n).
