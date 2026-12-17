---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-how-does-hashset-prevent-duplicates-4c7ccd384f",
  "slug": "how-does-hashset-prevent-duplicates",
  "title": "How does HashSet prevent duplicates?",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18045,
  "sourceEndLine": 18056,
  "sourceHeading": "How does HashSet prevent duplicates?"
}
---
### 14. How does HashSet prevent duplicates?

HashSet uses a HashMap internally in standard Java implementations.

```java
HashSet<Integer> set = new HashSet<>();

set.add(10);
set.add(20);
set.add(10);

System.out.println(set.size());
```


### Output:

2
It uses hashCode() and equals() to identify duplicate objects.
