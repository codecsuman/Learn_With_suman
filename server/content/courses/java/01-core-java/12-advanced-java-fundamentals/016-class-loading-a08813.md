---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-class-loading-a0881363df",
  "slug": "class-loading",
  "title": "Class loading",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4528,
  "sourceEndLine": 4580,
  "sourceHeading": "Class Loading"
}
---
### 12.16 Class Loading

Class loading is the JVM mechanism for loading class definitions and preparing them for execution.
Class loader hierarchy
Bootstrap Class Loader
Core classes, including java.base classes
↑ Parent delegation
Platform Class Loader
Platform classes
↑ Parent delegation
Application Class Loader
Application classes and dependencies
Class loading phases
1
Loading
Find class binary data and create the runtime class representation.
2
Linking
Verification, preparation and resolution.
3
Initialization
Execute class initialization logic for static fields and blocks.
Linking stages

| Stage | Description |
| --- | --- |
| Verification | Check class file and bytecode validity |
| Preparation | Create static fields and assign default values, with applicable constant initialization rules |
| Resolution | Resolve symbolic references into runtime references |

Resolution may occur lazily.
Initialization example

```java
class Test {

    static int number = 100;

    static {

        System.out.println("Static block executed");
    }
}

public class Main {

    public static void main(String[] args) {

        System.out.println(Test.number);
    }
}
```


### Output:

Static block executed
100
ClassNotFoundException vs NoClassDefFoundError

| ClassNotFoundException | NoClassDefFoundError |
| --- | --- |
| Checked exception | Error |
| Requested class cannot be found by a loading operation | JVM cannot obtain a required class definition, or related initialization failure |
| Common with Class.forName() | Common with missing runtime dependencies |
