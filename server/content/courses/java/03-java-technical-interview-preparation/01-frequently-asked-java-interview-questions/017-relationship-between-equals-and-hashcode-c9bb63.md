---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-relationship-between-equals-and-hashcode-c9bb6352c1",
  "slug": "relationship-between-equals-and-hashcode",
  "title": "Relationship between equals() and hashCode()",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18091,
  "sourceEndLine": 18116,
  "sourceHeading": "Relationship between equals() and hashCode()"
}
---
### 17. Relationship between equals() and hashCode()


### The Java contract requires:

- If two objects are equal according to equals(), their hash codes must be equal.
- Two objects with the same hash code are not necessarily equal.

```java
class Employee {
    private final int id;

    Employee(int id) {
        this.id = id;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (!(obj instanceof Employee)) return false;

        Employee other = (Employee) obj;
        return this.id == other.id;
    }

    @Override
    public int hashCode() {
        return Integer.hashCode(id);
    }
}
```

Always override both methods consistently when defining logical equality.
