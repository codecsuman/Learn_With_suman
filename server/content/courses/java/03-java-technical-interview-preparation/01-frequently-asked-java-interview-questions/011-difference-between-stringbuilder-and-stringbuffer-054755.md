---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-stringbuilder-and-stringbu-054755f453",
  "slug": "difference-between-stringbuilder-and-stringbuffer",
  "title": "Difference between StringBuilder and StringBuffer",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17985,
  "sourceEndLine": 17998,
  "sourceHeading": "Difference between StringBuilder and StringBuffer"
}
---
### 11. Difference between StringBuilder and StringBuffer


| Feature | StringBuilder | StringBuffer |
| --- | --- | --- |
| Mutable | Yes | Yes |
| Synchronization | No | Yes, individual operations |
| Performance | Usually faster in single-threaded code | Synchronization overhead |
| Recommended usage | Local string manipulation | When synchronized buffer operations are needed |

StringBuilder sb = new StringBuilder(&quot;Java&quot;);


```java
sb.append(" Developer");
sb.reverse();

System.out.println(sb);
```


### Output:

repoleveD avaJ
