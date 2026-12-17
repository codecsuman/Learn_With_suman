---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-3-packages",
  "slug": "3-packages",
  "title": "12.3 Packages",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "beginner"
}
---
## 12.3 Packages

### What is a Package?

A package groups related classes, interfaces and other Java types under a namespace.

### Benefits

- Organizes code
- Prevents naming conflicts
- Supports access control
- Improves maintainability
- Encourages modular structure

### Types of packages

#### Built-in packages

| Package | Purpose |
|---|---|
| java.lang | Core Java classes |
| java.util | Collections and utilities |
| java.io | Input and output |
| java.nio | Buffers, channels and file operations |
| java.time | Date and time |
| java.net | Networking |
| java.sql | Database connectivity |
| java.util.concurrent | Concurrency utilities |

#### User-defined packages

**File structure**

```text
src/
└── com/
    └── example/
        ├── model/
        │   └── Student.java
        └── Main.java
```

**Student.java**

```java
package com.example.model;

public class Student {

    public void display() {
        System.out.println("Student details");
    }
}
```

**Main.java**

```java
package com.example;

import com.example.model.Student;

public class Main {

    public static void main(String[] args) {

        Student student = new Student();

        student.display();
    }
}
```

### Compile and execute

```bash
javac -d out src/com/example/model/Student.java src/com/example/Main.java
```

```bash
java -cp out com.example.Main
```
