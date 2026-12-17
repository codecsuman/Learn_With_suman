---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-2-collection-hierarchy",
  "slug": "2-collection-hierarchy",
  "title": "9.2 Collection Hierarchy",
  "order": 27,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "beginner"
}
---
## 9.2 Collection Hierarchy

### Simplified Collection Hierarchy

```mermaid
flowchart TD
    A["Iterable"] --> B["Collection"]
    B --> C["List"]
    B --> D["Set"]
    B --> E["Queue"]
    C --> F["ArrayList"]
    C --> G["LinkedList"]
    C --> H["Vector"]
    H --> I["Stack"]
    D --> J["HashSet"]
    J --> K["LinkedHashSet"]
    D --> L["SortedSet"]
    L --> M["NavigableSet"]
    M --> N["TreeSet"]
    E --> O["PriorityQueue"]
    E --> P["Deque"]
    P --> Q["ArrayDeque"]
    P --> G
```

### Map Hierarchy

```mermaid
flowchart TD
    A["Map"] --> B["HashMap"]
    A --> C["SortedMap"]
    A --> D["Hashtable"]
    A --> E["ConcurrentMap"]
    B --> F["LinkedHashMap"]
    C --> G["NavigableMap"]
    G --> H["TreeMap"]
    E --> I["ConcurrentHashMap"]
```

**Important:** Map belongs to the Collections Framework but does not extend the Collection interface.

These diagrams show the main relationships used in this module and omit some intermediate and newer interfaces.

### Main Interfaces

| Interface | Purpose |
|---|---|
| List | Ordered collection allowing duplicates |
| Set | Collection of unique elements |
| Queue | Elements processed according to a queue policy |
| Deque | Insertion and removal at both ends |
| Map | Key-value pairs |
| SortedSet | Sorted unique elements |
| SortedMap | Entries sorted by key |

### Common Collection Methods

| Method | Purpose |
|---|---|
| `add()` | Adds an element |
| `addAll()` | Adds multiple elements |
| `remove()` | Removes an element |
| `removeAll()` | Removes matching elements |
| `retainAll()` | Keeps common elements |
| `contains()` | Checks existence |
| `containsAll()` | Checks multiple elements |
| `size()` | Returns element count |
| `isEmpty()` | Checks whether empty |
| `clear()` | Removes all elements |
| `toArray()` | Converts to an array |
| `iterator()` | Returns an iterator |

Some implementations restrict modification operations.
