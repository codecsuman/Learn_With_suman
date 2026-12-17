---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-annotations-f8b1528030",
  "slug": "annotations",
  "title": "Annotations",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3991,
  "sourceEndLine": 4049,
  "sourceHeading": "Annotations"
}
---
### 12.7 Annotations

Annotations provide metadata about classes, methods, fields and other program elements.
Built-in annotations

| Annotation | Purpose |
| --- | --- |
| @Override | Indicates method overriding |
| @Deprecated | Marks discouraged APIs |
| @SuppressWarnings | Suppresses specified compiler warnings |
| @FunctionalInterface | Validates functional interface structure |
| @SafeVarargs | Declares safe handling of generic varargs where permitted |


### Example


```java
class Parent {

    void display() {
    }
}

class Child extends Parent {

    @Override
    void display() {

        System.out.println("Child method");
    }
}
```

Custom annotation

```java
import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface LogExecution {

    String value() default "Task executed";
}
```


### Usage:


```java
class Service {

    @LogExecution("Payment processed")
    public void payment() {

        System.out.println("Processing payment");
    }
}
```

The annotation itself does not automatically perform logging. A framework, annotation processor or reflective mechanism must interpret it.
Retention policies

| Policy | Availability |
| --- | --- |
| SOURCE | Source code only |
| CLASS | Stored in class file, not necessarily accessible at runtime |
| RUNTIME | Accessible through runtime reflection |

Spring Boot connection

### Annotations you&#x27;ll encounter in Java backend development include:


```java
@RestController
@Service
@Repository
@Component
@Autowired
@GetMapping
@PostMapping
@Entity
```

These are framework annotations, not built-in Core Java annotations.
