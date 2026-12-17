---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-4-inner-and-nested-classes",
  "slug": "4-inner-and-nested-classes",
  "title": "12.4 Inner and Nested Classes",
  "order": 25,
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
## 12.4 Inner and Nested Classes

### What is a Nested Class?

A class declared inside another class is called a nested class.

### Types

1. Static nested class
2. Member inner class
3. Local class
4. Anonymous class

### A. Static nested class

```java
class Outer {

    static class Nested {

        void display() {
            System.out.println("Static nested class");
        }
    }
}

public class Main {

    public static void main(String[] args) {

        Outer.Nested object = new Outer.Nested();

        object.display();
    }
}
```

A static nested class does not require an enclosing instance.

### B. Member inner class

```java
class Outer {

    private int number = 100;

    class Inner {

        void display() {
            System.out.println(number);
        }
    }
}

public class Main {

    public static void main(String[] args) {

        Outer outer = new Outer();

        Outer.Inner inner = outer.new Inner();

        inner.display();
    }
}
```

**Output**

```text
100
```

The inner class can directly access members of its enclosing instance.

### C. Local class

```java
class Outer {

    void display() {

        class Local {

            void show() {
                System.out.println("Local class");
            }
        }

        Local object = new Local();

        object.show();
    }
}
```

A local class is declared inside a block, such as a method body.
