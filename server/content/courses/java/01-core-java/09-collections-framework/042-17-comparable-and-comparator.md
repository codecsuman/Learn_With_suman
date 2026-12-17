---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-17-comparable-and-comparator",
  "slug": "17-comparable-and-comparator",
  "title": "9.17 Comparable and Comparator",
  "order": 42,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "intermediate"
}
---
## 9.17 Comparable and Comparator

These interfaces are used to define object ordering.

### Comparable

Comparable defines the natural ordering of a class.

It belongs to `java.lang`.

```java
int compareTo(T object);
```

### Example — Sort Students by Marks

```java
import java.util.*;

class Student implements Comparable<Student> {

    String name;
    int marks;

    Student(String name, int marks) {

        this.name = name;
        this.marks = marks;
    }

    @Override
    public int compareTo(Student other) {

        return Integer.compare(this.marks, other.marks);
    }

    @Override
    public String toString() {

        return name + " " + marks;
    }
}

public class Main {

    public static void main(String[] args) {

        List<Student> students = new ArrayList<>();

        students.add(new Student("Suman", 90));
        students.add(new Student("Rahul", 70));
        students.add(new Student("Priya", 85));

        Collections.sort(students);

        for (Student student : students) {

            System.out.println(student);
        }
    }
}
```

**Output**

```text
Rahul 70
Priya 85
Suman 90
```

### Understanding compareTo()

```java
return Integer.compare(this.marks, other.marks);
```

| Comparison | Return |
|---|---|
| First marks smaller | Negative |
| Both equal | Zero |
| First marks greater | Positive |

Prefer `Integer.compare()` over subtraction because subtraction can overflow.

### Comparator

Comparator defines external or custom ordering.

It belongs to `java.util`.

```java
int compare(T first, T second);
```

Using the same Student class:

#### Sort by Name

```java
students.sort(
    Comparator.comparing((Student s) -> s.name)
);
```

#### Sort by Marks

```java
students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
);
```

#### Sort by Descending Marks

```java
students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
              .reversed()
);
```

#### Sort by Marks and Then Name

```java
students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
              .thenComparing(s -> s.name)
);
```

### Comparable vs Comparator

| Feature | Comparable | Comparator |
|---|---|---|
| Package | java.lang | java.util |
| Method | compareTo() | compare() |
| Parameters | One | Two |
| Ordering | Natural ordering | Custom ordering |
| Changes model class | Usually required | No |
| Multiple sorting strategies | One natural order | Multiple |
| Lambda support | Not normally used as a sorting strategy | Yes |
