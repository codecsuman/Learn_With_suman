---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-mathematics-and-num-modular-arithmetic-4e2e1e7fcd",
  "slug": "modular-arithmetic",
  "title": "Modular arithmetic",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16330,
  "sourceEndLine": 16340,
  "sourceHeading": "Modular Arithmetic"
}
---
### 20.4 Modular Arithmetic


### Important identities:


```text
\[
(a+b)\bmod m=((a\bmod m)+(b\bmod m))\bmod m
\]
```


```text
\[
(ab)\bmod m=((a\bmod m)(b\bmod m))\bmod m
\]
```

For a positive modulus, Java&#x27;s Math.floorMod(a,m) gives a nonnegative remainder.

Use long intermediates to help avoid overflow. For very large long operands, modular multiplication requires additional precautions.
