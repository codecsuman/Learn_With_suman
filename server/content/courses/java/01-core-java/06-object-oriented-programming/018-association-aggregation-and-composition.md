---
{
  "schemaVersion": 1,
  "id": "java-core-java-object-oriented-programming-association-aggregation-and-composition",
  "slug": "association-aggregation-and-composition",
  "title": "18. Association, Aggregation and Composition",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Object-Oriented Programming"
  ],
  "role": "lesson",
  "topicGroup": "Object-Oriented Programming",
  "difficulty": "intermediate"
}
---
## 18. Association, Aggregation and Composition

These concepts describe relationships between objects.

### 18.1 Association

Association represents a relationship between two objects.

Both objects can exist independently.

#### Example

A teacher teaches a student.

```java
class Student {

    String name;

    Student(String name) {

        this.name = name;
    }
}

class Teacher {

    void teach(Student student) {

        System.out.println(
            "Teaching " + student.name
        );
    }
}

public class Main {

    public static void main(String[] args) {

        Teacher teacher = new Teacher();

        Student student = new Student("Suman");

        teacher.teach(student);
    }
}
```

#### Output

```text
Teaching Suman
```

The teacher and student have independent identities.

#### Types of association

| Type | Example |
|---|---|
| One-to-one | Person and passport |
| One-to-many | Department and employees |
| Many-to-one | Students and department |
| Many-to-many | Students and courses |

### 18.2 Aggregation

Aggregation represents a weak whole-part relationship.

The contained object can exist independently of the container.

#### Example

A department contains professors.

```java
class Professor {

    String name;

    Professor(String name) {

        this.name = name;
    }
}

class Department {

    private Professor professor;

    Department(Professor professor) {

        this.professor = professor;
    }

    void display() {

        System.out.println(professor.name);
    }
}

public class Main {

    public static void main(String[] args) {

        Professor professor = new Professor("Rahul");

        Department department =
            new Department(professor);

        department.display();
    }
}
```

#### Output

```text
Rahul
```

The professor is created independently and can continue to exist if the department is removed.

### 18.3 Composition

Composition represents a strong ownership relationship.

The containing object controls the lifecycle of its component.

#### Example

A house contains rooms.

```java
class Room {

    void display() {

        System.out.println("Room inside house");
    }
}

class House {

    private final Room room;

    House() {

        room = new Room();
    }

    void showRoom() {

        room.display();
    }
}

public class Main {

    public static void main(String[] args) {

        House house = new House();

        house.showRoom();
    }
}
```

#### Output

```text
Room inside house
```

The house creates and owns the room. In this design, the room has no independent external reference.

### 18.4 Relationship comparison

| Feature | Association | Aggregation | Composition |
|---|---|---|---|
| Relationship | General connection | Weak ownership | Strong ownership |
| Dependency | Independent | Parts can exist independently | Parts belong to their owner |
| Lifecycle | Independent | Independent | Owner-controlled |
| Example | Teacher and Student | Department and Professor | House and Room |
| Relationship type | Uses or knows | HAS-A | Owns as a part |

### 18.5 IS-A vs HAS-A relationship

| IS-A | HAS-A |
|---|---|
| Inheritance | Aggregation or composition |
| Achieved using `extends` or subtype contracts | Achieved using object references |
| Dog IS-A Animal | Car HAS-A Engine |
| Represents specialization | Represents containment |

```java
class Engine {

    void start() {

        System.out.println("Engine started");
    }
}

class Vehicle {

}

class Car extends Vehicle {

    private final Engine engine = new Engine();

    void startCar() {

        engine.start();
    }
}
```

Here:

- Car IS-A Vehicle.
- Car HAS-A Engine.

**Design principle:** Prefer composition when you mainly need to reuse functionality and there is no genuine IS-A relationship.
