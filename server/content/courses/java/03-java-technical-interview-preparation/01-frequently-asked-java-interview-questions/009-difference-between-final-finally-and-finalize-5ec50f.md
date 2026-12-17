---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-final-finally-and-finalize-5ec50fc87c",
  "slug": "difference-between-final-finally-and-finalize",
  "title": "Difference between final, finally and finalize",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17948,
  "sourceEndLine": 17963,
  "sourceHeading": "Difference between final, finally and finalize"
}
---
### 9. Difference between final, finally and finalize


| Keyword or method | Purpose |
| --- | --- |
| final | Restricts reassignment, overriding or inheritance |
| finally | Block generally executed after try/catch |
| finalize() | Historical object-finalization method |


### final:


```java
final int MAX = 100;
finally:
try {
    System.out.println(10 / 0);
} catch (ArithmeticException e) {
    System.out.println("Error");
} finally {
    System.out.println("Cleanup");
}
```

finalize() is deprecated for removal and should not be used for resource cleanup. Prefer try-with-resources and AutoCloseable.
