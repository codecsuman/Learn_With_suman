---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-pow-x-n-lc-50-cd065c395d",
  "slug": "pow-x-n-lc-50",
  "title": "Pow(x, n) — LC 50",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 50,
  "sourceStartLine": 16437,
  "sourceEndLine": 16467,
  "sourceHeading": "Pow(x, n) — LC 50"
}
---
### 20.9 Pow(x, n) — LC 50

Binary exponentiation repeatedly squares the base.

```java
public double myPow(double x, int n) {

    long power = n;

    if (power < 0) {

        x = 1 / x;

        power = -power;
    }

    double ans = 1;

    while (power > 0) {

        if ((power & 1) == 1)

            ans *= x;

        x *= x;

        power >>= 1;
    }

    return ans;
}
```

The long conversion safely handles Integer.MIN_VALUE as an exponent.

Time: O(log |n|). Space: O(1).
