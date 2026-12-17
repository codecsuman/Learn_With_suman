---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-hashmap-and-hashset-implementation-0a0c348349",
  "slug": "hashmap-and-hashset-implementation",
  "title": "HashMap and HashSet implementation",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 7831,
  "sourceEndLine": 7947,
  "sourceHeading": "HashMap and HashSet Implementation"
}
---
### 6.2 HashMap and HashSet Implementation

The Java Collections module covered the internal implementation in detail.

For DSA, you should also understand how to implement a basic hash table yourself.
Simple HashMap with separate chaining

```java
class MyHashMap {

    static class Node {

        int key;
        int value;

        Node next;

        Node(int key, int value, Node next) {

            this.key = key;
            this.value = value;
            this.next = next;
        }
    }

    private final Node[] table = new Node[1009];

    private int hash(int key) {

        return Math.floorMod(key, table.length);
    }

    public void put(int key, int value) {

        int index = hash(key);

        Node current = table[index];

        while (current != null) {

            if (current.key == key) {

                current.value = value;
                return;
            }

            current = current.next;
        }

        table[index] = new Node(
            key, value, table[index]
        );
    }

    public Integer get(int key) {

        Node current = table[hash(key)];

        while (current != null) {

            if (current.key == key) {

                return current.value;
            }

            current = current.next;
        }

        return null;
    }

    public void remove(int key) {

        int index = hash(key);

        Node current = table[index];
        Node previous = null;

        while (current != null) {

            if (current.key == key) {

                if (previous == null) {

                    table[index] = current.next;

                } else {

                    previous.next = current.next;
                }

                return;
            }

            previous = current;
            current = current.next;
        }
    }
}
```

Basic HashSet using the custom HashMap

```java
class MyHashSet {

    private final MyHashMap map = new MyHashMap();

    public void add(int key) {

        map.put(key, 1);
    }

    public boolean contains(int key) {

        return map.get(key) != null;
    }

    public void remove(int key) {

        map.remove(key);
    }
}
```

These are educational fixed-capacity implementations. A general-purpose hash table needs resizing and load-factor management to maintain expected constant-time operations as it grows.
