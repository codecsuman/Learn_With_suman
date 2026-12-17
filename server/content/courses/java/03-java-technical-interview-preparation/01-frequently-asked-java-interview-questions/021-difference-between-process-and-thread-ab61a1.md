---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-process-and-thread-ab61a17a2b",
  "slug": "difference-between-process-and-thread",
  "title": "Difference between process and thread",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18159,
  "sourceEndLine": 18165,
  "sourceHeading": "Difference between process and thread"
}
---
### 21. Difference between process and thread


| Process | Thread |
| --- | --- |
| Independent running program | Execution unit within a process |
| Separate address space | Shares process memory |
| Generally higher creation overhead | Generally lower creation overhead |
| Inter-process communication needed | Can communicate through shared memory |

A Java application is a process that may contain multiple threads.
