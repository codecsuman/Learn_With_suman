---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-why-is-the-main-method-static-407b1eed0f",
  "slug": "why-is-the-main-method-static",
  "title": "Why is the main method static?",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17822,
  "sourceEndLine": 17833,
  "sourceHeading": "Why is the main method static?"
}
---
### 4. Why is the main method static?


```java
public static void main(String[] args) {
    System.out.println("Hello Java");
}
```

The conventional Java entry point is static so that it can be invoked without first creating an object of the class.

| Keyword | Meaning |
| --- | --- |
| public | Accessible from outside the class |
| static | Belongs to the class |
| void | Does not return a value |
| main | Conventional entry-point method name |
| String[] args | Receives command-line arguments |

For traditional Java interview questions, explain this standard entry-point signature. Newer Java versions also support additional entry-point forms.
