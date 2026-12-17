---
{
  "schemaVersion": 1,
  "id": "java-core-java-modern-java-features-lambda-expressions-28f5f13f41",
  "slug": "lambda-expressions",
  "title": "Lambda expressions",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2408,
  "sourceEndLine": 2466,
  "sourceHeading": "Lambda Expressions"
}
---
### 10.1 Lambda Expressions

A lambda expression provides a concise way of implementing a functional interface without writing a separate named or anonymous class.
Traditional approach
Runnable task = new Runnable() {


```java
    @Override
    public void run() {

        System.out.println("Hello Java");
    }
};
```

Lambda approach
Runnable task = () -&gt; System.out.println(&quot;Hello Java&quot;);


```java
task.run();
```


### Syntax

(parameters) -&gt; expression

### Or:

(parameters) -&gt; {

```java
    // Statements
    return result;
}
```

Different lambda expressions
() -&gt; System.out.println(&quot;Hello&quot;);

x -&gt; x * x;

(a, b) -&gt; a + b;

(a, b) -&gt; {

```java
    int sum = a + b;
    return sum;
};
```

Complete example

```java
@FunctionalInterface
interface Calculator {

    int calculate(int a, int b);
}

public class Main {

    public static void main(String[] args) {

        Calculator addition = (a, b) -> a + b;

        Calculator multiplication = (a, b) -> a * b;

        System.out.println(addition.calculate(10, 5));

        System.out.println(
            multiplication.calculate(10, 5)
        );
    }
}
```


### Output:

15
50
Lambda expressions can capture local variables only when those variables are final or effectively final.
