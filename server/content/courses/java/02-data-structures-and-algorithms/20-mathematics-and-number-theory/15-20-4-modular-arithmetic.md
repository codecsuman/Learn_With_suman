---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-number-theory-20-4-modular-arithmetic",
  "slug": "20-4-modular-arithmetic",
  "title": "20.4 Modular Arithmetic",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Mathematics and Number Theory",
  "difficulty": "intermediate"
}
---
## 20.4 Modular Arithmetic

Important formulas for positive modulus `m`:

\[
(a+b)\bmod m=((a\bmod m)+(b\bmod m))\bmod m
\]

\[
(a\times b)\bmod m=((a\bmod m)(b\bmod m))\bmod m
\]

In Java, normalize potentially negative remainders with:

```java
long answer = Math.floorMod(value, mod);
```
