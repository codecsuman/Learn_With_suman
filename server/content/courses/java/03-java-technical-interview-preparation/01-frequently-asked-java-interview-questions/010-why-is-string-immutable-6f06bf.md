---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-why-is-string-immutable-6f06bfe622",
  "slug": "why-is-string-immutable",
  "title": "Why is String immutable?",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17964,
  "sourceEndLine": 17984,
  "sourceHeading": "Why is String immutable?"
}
---
### 10. Why is String immutable?

Once a String object is created, its contents cannot be modified.

```java
String s = "Java";
s.concat(" Developer");

System.out.println(s);
```


### Output:

Java

### To use the concatenated value:


```java
s = s.concat(" Developer");
```

s
&quot;Java&quot;
After s = s.concat(&quot; Developer&quot;)s
&quot;Java Developer&quot;
The original &quot;Java&quot; object remains unchanged.

### Advantages of immutability:

- Safe string sharing.
- String constant pool reuse.
- Thread safety of String contents.
- Stable hash codes when used as HashMap keys.
- Predictable behavior when passing strings between methods.
