---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-can-an-overriding-method-throw-a-broader-chec-6894927e6b",
  "slug": "can-an-overriding-method-throw-a-broader-checked-exception-than-the-parent-",
  "title": "Can an overriding method throw a broader checked exception than the parent method?",
  "order": 118,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "reference",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1467,
  "sourceEndLine": 1470,
  "sourceHeading": "Can an overriding method throw a broader checked exception than the parent method?"
}
---
### 39. Can an overriding method throw a broader checked exception than the parent method?


No. It may declare the same checked exception, a narrower checked exception or no checked exception. Unchecked exceptions are not subject to that restriction.
