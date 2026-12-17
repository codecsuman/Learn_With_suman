---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-left-shift-and-right-shift-e946dd88c1",
  "slug": "left-shift-and-right-shift",
  "title": "Left shift and right shift",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16026,
  "sourceEndLine": 16036,
  "sourceHeading": "Left Shift and Right Shift"
}
---
### 19.2 Left Shift and Right Shift


```java
int n = 5;

System.out.println(n << 1);  // 10
System.out.println(n >> 1);  // 2
System.out.println(n >>> 1); // 2
```


| Operator | Meaning |
| --- | --- |
| &lt;&lt; | Shift bits left, fill right with zeros |
| &gt;&gt; | Arithmetic right shift, preserves sign |
| &gt;&gt;&gt; | Logical right shift, fills left with zeros |

Left shift can multiply by powers of two when overflow is not a concern. Arithmetic right shift corresponds to floor division by powers of two for signed integers.
