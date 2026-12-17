---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-overloading-and-overriding-cd875e2cd5",
  "slug": "difference-between-overloading-and-overriding",
  "title": "Difference between overloading and overriding",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17914,
  "sourceEndLine": 17947,
  "sourceHeading": "Difference between overloading and overriding"
}
---
### 8. Difference between overloading and overriding


| Overloading | Overriding |
| --- | --- |
| Same method name, different parameters | Same method signature in a subclass |
| Compile-time polymorphism | Runtime polymorphism |
| Inheritance not required | Inheritance required |
| Return type alone cannot distinguish overloads | Covariant reference return types allowed |
| Static methods can be overloaded | Static methods are hidden, not overridden |


### Overloading:


```java
class Calculator {
    int add(int a, int b) {
        return a + b;
    }

    double add(double a, double b) {
        return a + b;
    }
}
```


### Overriding:


```java
class Animal {
    void sound() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Bark");
    }
}
```

Animal animal = new Dog();

```java
animal.sound();
```


### Output:

Bark
