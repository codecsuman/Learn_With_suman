---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-lfu-cache-lc-460-f43a452618",
  "slug": "lfu-cache-lc-460",
  "title": "LFU Cache — LC 460",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 460,
  "sourceStartLine": 12130,
  "sourceEndLine": 12226,
  "sourceHeading": "LFU Cache — LC 460"
}
---
### 11.19 LFU Cache — LC 460

LFU stands for Least Frequently Used. When multiple keys have the same minimum frequency, remove the least recently used among them.

```java
class LFUCache {

    static class Node {

        int value;
        int freq = 1;

        Node(int value) {
            this.value = value;
        }
    }

    int capacity;
    int minFreq;

    Map<Integer, Node> values = new HashMap<>();

    Map<Integer, LinkedHashSet<Integer>> groups =
        new HashMap<>();

    LFUCache(int capacity) {
        this.capacity = capacity;
    }

    private void touch(int key) {

        Node node = values.get(key);

        int f = node.freq;

        LinkedHashSet<Integer> group = groups.get(f);

        group.remove(key);

        if (group.isEmpty()) {

            groups.remove(f);

            if (minFreq == f) minFreq++;
        }

        node.freq++;

        groups.computeIfAbsent(
            node.freq, x -> new LinkedHashSet<>()
        ).add(key);
    }

    public int get(int key) {

        if (!values.containsKey(key)) return -1;

        touch(key);

        return values.get(key).value;
    }

    public void put(int key, int value) {

        if (capacity == 0) return;

        if (values.containsKey(key)) {

            values.get(key).value = value;

            touch(key);

            return;
        }

        if (values.size() == capacity) {

            LinkedHashSet<Integer> group =
                groups.get(minFreq);

            int old = group.iterator().next();

            group.remove(old);

            if (group.isEmpty())
                groups.remove(minFreq);

            values.remove(old);
        }

        values.put(key, new Node(value));

        groups.computeIfAbsent(
            1, f -> new LinkedHashSet<>()
        ).add(key);

        minFreq = 1;
    }
}
```

Get and put: O(1) average. Space: O(capacity).
