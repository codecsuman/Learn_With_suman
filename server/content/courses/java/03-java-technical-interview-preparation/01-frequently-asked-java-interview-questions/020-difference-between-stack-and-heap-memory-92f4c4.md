---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-stack-and-heap-memory-92f4c441cf",
  "slug": "difference-between-stack-and-heap-memory",
  "title": "Difference between stack and heap memory",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18145,
  "sourceEndLine": 18158,
  "sourceHeading": "Difference between stack and heap memory"
}
---
### 20. Difference between stack and heap memory

Stack
Separate for each threadcalculate()
main()
Student reference
Heap
Shared object memoryStudent object
Array object
String object

| Stack | Heap |
| --- | --- |
| Method call frames | Objects and arrays |
| Thread-specific | Shared across threads |
| Frames released when methods return | Managed by garbage collector |
| StackOverflowError | May cause OutOfMemoryError |
