---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-inner-and-nested-classes-d6ef12a7b2",
  "slug": "inner-and-nested-classes",
  "title": "Inner and nested classes",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3835,
  "sourceEndLine": 3900,
  "sourceHeading": "Inner and Nested Classes"
}
---
### 12.4 Inner and Nested Classes

A nested class is a class declared inside another class.
Types

### 1. Non-static member inner class.


### 2. Static nested class.


### 3. Local class.


### 4. Anonymous class.

Non-static inner class

```java
class Outer {

    private int number = 100;

    class Inner {

        void display() {

            System.out.println(number);
        }
    }
}
```


### Creating an object:

Outer outer = new Outer();

Outer.Inner inner = outer.new Inner();


```java
inner.display();
```

A non-static member inner class has an enclosing instance of the outer class.
Static nested class

```java
class Outer {

    static class Nested {

        void display() {

            System.out.println("Static nested class");
        }
    }
}
```

Outer.Nested obj = new Outer.Nested();


```java
obj.display();
```

No outer object is required.
Local class
A class declared inside a method or block.

```java
class Outer {

    void display() {

        class Local {

            void message() {

                System.out.println("Local class");
            }
        }

        Local obj = new Local();

        obj.message();
    }
}
```

Comparison

| Inner class | Static nested class |
| --- | --- |
| Associated with an enclosing instance | No enclosing instance needed |
| Can access outer instance fields directly | Needs an outer instance to access its instance fields |
| Created using outer object | Created using outer class name |
