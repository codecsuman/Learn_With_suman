---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-comparable-and-comparator-0d470cbe00",
  "slug": "comparable-and-comparator",
  "title": "Comparable and Comparator",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2111,
  "sourceEndLine": 2151,
  "sourceHeading": "Comparable and Comparator"
}
---
### 9.17 Comparable and Comparator

Both are used to define ordering between objects.
Comparable
Comparable defines the natural ordering inside a class using compareTo().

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
Collections.sort(students);
```

Comparator
Comparator defines external or alternative sorting logic.
students.sort((a, b) -&gt;
    Integer.compare(b.marks, a.marks)
);
Sorts students by marks in descending order.
Meaning of comparison results

| Result | Meaning |
| --- | --- |
| Negative | First object comes before second |
| Zero | Equal in ordering |
| Positive | First object comes after second |

Sort by multiple fields

```java
students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
              .reversed()
);
```

Avoid comparator subtraction such as a.marks - b.marks when values can overflow. Prefer Integer.compare().

| Comparable | Comparator |
| --- | --- |
| compareTo() | compare() |
| Interface implemented by class | Separate comparison logic |
| Natural ordering | Custom ordering |
| java.lang | java.util |
