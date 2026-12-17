---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-comparable-and-comparator-089e95ab4e",
  "slug": "difference-between-comparable-and-comparator",
  "title": "Difference between Comparable and Comparator",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18068,
  "sourceEndLine": 18090,
  "sourceHeading": "Difference between Comparable and Comparator"
}
---
### 16. Difference between Comparable and Comparator


| Comparable | Comparator |
| --- | --- |
| Defines natural ordering | Defines custom ordering |
| compareTo() | compare() |
| Implemented by the object class | Usually defined separately |
| One natural ordering | Multiple custom orderings |


```java
class Student implements Comparable<Student> {
    int marks;

    Student(int marks) {
        this.marks = marks;
    }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(this.marks, other.marks);
    }
}
```


### Custom sorting:


```java
students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
              .reversed()
);
```
