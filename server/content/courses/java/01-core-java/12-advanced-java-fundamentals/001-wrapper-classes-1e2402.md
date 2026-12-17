---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-wrapper-classes-1e240282f8",
  "slug": "wrapper-classes",
  "title": "Wrapper classes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3700,
  "sourceEndLine": 3746,
  "sourceHeading": "Wrapper Classes"
}
---
### 12.1 Wrapper Classes

Wrapper classes convert primitive values into objects.
Primitive and wrapper mapping

| Primitive | Wrapper class |
| --- | --- |
| byte | Byte |
| short | Short |
| int | Integer |
| long | Long |
| float | Float |
| double | Double |
| char | Character |
| boolean | Boolean |

Why are wrapper classes required?
Collections and generics work with reference types rather than primitive type arguments.


### Incorrect:


```java
ArrayList<int> list = new ArrayList<>();
```


### Correct:


```java
ArrayList<Integer> list = new ArrayList<>();
```

Important methods

```java
int number = Integer.parseInt("100");

```

Integer object = Integer.valueOf(&quot;100&quot;);


```java
String str = Integer.toString(100);

int max = Integer.MAX_VALUE;

int min = Integer.MIN_VALUE;
```

parseInt vs valueOf

| Integer.parseInt() | Integer.valueOf() |
| --- | --- |
| Returns primitive int | Returns Integer object |
| Can throw NumberFormatException | Can throw NumberFormatException |
| Useful for arithmetic | Useful when an object is needed |

Integer caching
Integer a = 100;
Integer b = 100;

System.out.println(a == b); // true

Integer c = 200;
Integer d = 200;

System.out.println(c == d); // typically false
Java guarantees caching for certain boxed integral constant values, including Integer values from -128 through 127. Implementations may cache additional values.

Always compare wrapper values using equals() when appropriate rather than relying on object identity.
