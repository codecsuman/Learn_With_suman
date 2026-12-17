---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-packages-7d09cd17f0",
  "slug": "packages",
  "title": "Packages",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3775,
  "sourceEndLine": 3834,
  "sourceHeading": "Packages"
}
---
### 12.3 Packages

A package groups related classes and interfaces.
Advantages
- Organizes source code.
- Avoids naming conflicts.
- Supports access control.
- Improves maintainability.
Package structure
src/
├── com/
│   └── application/
│       ├── model/
│       │   └── User.java
│       ├── service/
│       │   └── UserService.java
│       └── Main.java
User.java

```java
package com.application.model;

public class User {

    public void display() {

        System.out.println("User information");
    }
}
```

Main.java

```java
package com.application;

import com.application.model.User;

public class Main {

    public static void main(String[] args) {

        User user = new User();

        user.display();
    }
}
```

Common Java packages

| Package | Purpose |
| --- | --- |
| java.lang | String, Object, Math, System |
| java.util | Collections, Scanner, Random |
| java.io | Traditional file input/output |
| java.nio | Buffers and modern I/O |
| java.time | Date and Time API |
| java.net | Networking |
| java.sql | JDBC interfaces |
| java.util.concurrent | Concurrency tools |

Static import

```java
import static java.lang.Math.sqrt;

System.out.println(sqrt(25));
```

Access modifiers and packages

| Modifier | Same class | Same package | Subclass in another package | Unrelated outside package |
| --- | --- | --- | --- | --- |
| private | Yes | No | No | No |
| default | Yes | Yes | No | No |
| protected | Yes | Yes | Yes, with access restrictions | No |
| public | Yes | Yes | Yes | Yes |
