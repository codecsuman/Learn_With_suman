---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-16-class-loading",
  "slug": "16-class-loading",
  "title": "12.16 Class Loading",
  "order": 37,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "intermediate"
}
---
## 12.16 Class Loading

### What is Class Loading?

Class loading is the process through which the JVM obtains a class definition and creates its runtime representation.

### Class loading lifecycle

```mermaid
flowchart TD
    A["Java source file"] --> B["Java compiler"]
    B --> C["Class bytecode"]
    C --> D["Loading"]
    D --> E["Linking"]
    E --> F["Verification"]
    F --> G["Preparation"]
    G --> H["Resolution"]
    H --> I["Initialization"]
    I --> J["Execution"]
```

Resolution may also occur lazily when symbolic references are used.

### Phase 1 — Loading

The class loader locates the class definition and makes it available to the JVM.

### Phase 2 — Linking

#### Verification

Checks the validity and safety of the bytecode structure.

#### Preparation

Allocates storage for static fields and assigns default values as part of preparation.

#### Resolution

Converts symbolic references into runtime references.

### Phase 3 — Initialization

Executes class initialization logic, including static initialization blocks and applicable static field initializers.

### Example

```java
class Student {

    static int number = 10;

    static {
        System.out.println("Static block executed");
    }

    Student() {
        System.out.println("Constructor executed");
    }
}

public class Main {

    public static void main(String[] args) {

        Student first = new Student();

        Student second = new Student();
    }
}
```

**Output**

```text
Static block executed
Constructor executed
Constructor executed
```

The static initialization block runs once for this loaded class, while the constructor executes for each object.

### Types of class loaders

| Class loader | Responsibility |
|---|---|
| Bootstrap Class Loader | Loads core classes |
| Platform Class Loader | Loads platform classes |
| Application Class Loader | Loads application classes |
| Custom Class Loader | Supports application-specific loading |

### Parent delegation model

```mermaid
flowchart TD
    A["Application class loader"] -->|Delegates| B["Platform class loader"]
    B -->|Delegates| C["Bootstrap class loader"]
    C -->|If unavailable| D["Platform attempts loading"]
    D -->|If unavailable| E["Application attempts loading"]
```

This illustrates the common parent-first delegation approach.
