---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-is-java-pass-by-value-or-pass-by-reference-69734dc71e",
  "slug": "is-java-pass-by-value-or-pass-by-reference",
  "title": "Is Java pass by value or pass by reference?",
  "order": 25,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18235,
  "sourceEndLine": 18277,
  "sourceHeading": "Is Java pass by value or pass by reference?"
}
---
### 25. Is Java pass by value or pass by reference?

Java is always pass by value.

For primitive variables, the primitive value is copied. For objects, the reference value is copied.

```java
class Main {

    static void change(int number) {
        number = 100;
    }

    public static void main(String[] args) {
        int number = 10;

        change(number);

        System.out.println(number);
    }
}
```


### Output:

10

### Object example:


```java
class Student {
    int marks = 50;
}

class Main {

    static void change(Student s) {
        s.marks = 100;
    }

    public static void main(String[] args) {

        Student student = new Student();

        change(student);

        System.out.println(student.marks);
    }
}
```


### Output:

100
The method receives a copy of the reference, but both references point to the same object.
