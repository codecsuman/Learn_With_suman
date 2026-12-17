---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-autoboxing-and-unboxing-2ab4e45827",
  "slug": "autoboxing-and-unboxing",
  "title": "Autoboxing and unboxing",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3747,
  "sourceEndLine": 3774,
  "sourceHeading": "Autoboxing and Unboxing"
}
---
### 12.2 Autoboxing and Unboxing

Autoboxing
Automatic conversion of a primitive into its wrapper type.

```java
int number = 100;

```

Integer object = number;

### Conceptually:

Integer object = Integer.valueOf(number);
Unboxing
Automatic conversion of a wrapper object into its primitive value.
Integer object = 100;


```java
int number = object;
```


### Conceptually:


```java
int number = object.intValue();
```

Primitiveint 100
Autoboxing→

←
Unboxing
ObjectInteger 100
Important interview trap
Integer number = null;


```java
int value = number;
```

This throws NullPointerException because Java attempts to unbox a null reference.
Performance consideration
Repeated boxing and unboxing may introduce allocations or processing overhead. For intensive numerical calculations, primitive arrays and primitive streams are often preferable.
