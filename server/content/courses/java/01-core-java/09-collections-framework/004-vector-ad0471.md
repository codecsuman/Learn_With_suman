---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-vector-ad0471484e",
  "slug": "vector",
  "title": "Vector",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1763,
  "sourceEndLine": 1779,
  "sourceHeading": "Vector"
}
---
### 9.5 Vector

Vector is a legacy resizable array implementation with synchronized methods.

```java
Vector<Integer> vector = new Vector<>();

vector.add(10);
vector.add(20);
vector.add(30);

System.out.println(vector);
System.out.println(vector.capacity());
```

ArrayList vs Vector

| ArrayList | Vector |
| --- | --- |
| Not synchronized by default | Individual methods synchronized |
| Modern general-purpose choice | Legacy class |
| Usually lower synchronization overhead | Synchronization overhead |
| Prefer for ordinary lists | Mainly used in older code |

Synchronizing individual methods does not automatically make compound operations thread-safe.
