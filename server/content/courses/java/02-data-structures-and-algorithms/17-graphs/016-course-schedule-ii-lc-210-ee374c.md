---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-course-schedule-ii-lc-210-ee374cbd44",
  "slug": "course-schedule-ii-lc-210",
  "title": "Course Schedule II — LC 210",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 210,
  "sourceStartLine": 14478,
  "sourceEndLine": 14486,
  "sourceHeading": "Course Schedule II — LC 210"
}
---
### 17.14 Course Schedule II — LC 210

The same algorithm returns the actual topological order.

If the returned order has fewer than numCourses elements, return an empty array.


### Convert the valid list:


```java
return order.stream().mapToInt(Integer::intValue).toArray();
```

Both Course Schedule problems take O(V+E) time and O(V+E) total graph storage.
Shortest Path Algorithms
