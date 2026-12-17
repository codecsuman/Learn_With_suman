---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-collection-hierarchy-0d9f251fa2",
  "slug": "collection-hierarchy",
  "title": "Collection hierarchy",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1644,
  "sourceEndLine": 1652,
  "sourceHeading": "Collection hierarchy"
}
---
### 9.2 Collection hierarchy

Simplified hierarchy. Stack extends Vector. Map is part of the framework but does not extend Collection. Intermediate interfaces are omitted.
Main interfaces

| Interface | Purpose | Duplicates |
| --- | --- | --- |
| List | Ordered collection | Allowed |
| Set | Unique elements | Not allowed |
| Queue | Elements waiting to be processed | Usually allowed |
| Deque | Insertion/removal at both ends | Allowed |
| Map | Key-value pairs | Keys must be unique |
