---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-dbms-normalization-dfd53a225d",
  "slug": "normalization",
  "title": "Normalization",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19378,
  "sourceEndLine": 19396,
  "sourceHeading": "Normalization"
}
---
### 3. Normalization

Normalization organizes tables to reduce unwanted duplication and data modification anomalies.

| Normal form | Main requirement |
| --- | --- |
| 1NF | Atomic attribute values |
| 2NF | 1NF and no partial dependency on a candidate key |
| 3NF | Removes problematic transitive dependencies |
| BCNF | Every determinant of a nontrivial functional dependency is a super key |
| 4NF | Removes problematic multivalued dependencies |
| 5NF | Addresses certain join dependencies |


### Example:



### Before normalization:


| Student ID | Student name | Course | Teacher |
| --- | --- | --- | --- |
| 1 | Rahul | Java | Amit |
| 2 | Priya | Java | Amit |
| 3 | Suman | SQL | Riya |

After normalization, separate Students, Courses and Enrollments tables, assuming each course has one teacher.

This avoids storing the same course information repeatedly.
