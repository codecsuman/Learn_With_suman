---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-low-level--solid-principles-4da9048d8e",
  "slug": "solid-principles",
  "title": "SOLID principles",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19879,
  "sourceEndLine": 19885,
  "sourceHeading": "SOLID principles"
}
---
### 1. SOLID principles


| Principle | Explanation | Example |
| --- | --- | --- |
| S — Single Responsibility | A class should have one main reason to change | Separate invoice generation from email sending |
| O — Open/Closed | Extend functionality without unnecessarily modifying existing code | Add new Payment implementations |
| L — Liskov Substitution | Subtypes must preserve their base type&#x27;s contract | Replace an implementation without breaking callers |
| I — Interface Segregation | Avoid forcing clients to depend on unused methods | Separate Printer and Scanner interfaces |
| D — Dependency Inversion | Depend on abstractions rather than concrete details | Service depends on Payment interface |
