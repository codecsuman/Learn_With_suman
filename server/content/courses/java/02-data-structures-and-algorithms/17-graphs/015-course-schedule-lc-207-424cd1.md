---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-course-schedule-lc-207-424cd1d932",
  "slug": "course-schedule-lc-207",
  "title": "Course Schedule — LC 207",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 207,
  "sourceStartLine": 14473,
  "sourceEndLine": 14477,
  "sourceHeading": "Course Schedule — LC 207"
}
---
### 17.13 Course Schedule — LC 207


### Build edges from prerequisite to dependent course:


```java
adj.get(prerequisite).add(course);
```

Run Kahn&#x27;s algorithm.

```java
return topoSort(adj).size() == numCourses;
```
