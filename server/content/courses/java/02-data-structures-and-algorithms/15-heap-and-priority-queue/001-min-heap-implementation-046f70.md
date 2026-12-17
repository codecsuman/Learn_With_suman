---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-min-heap-implementation-046f7048a4",
  "slug": "min-heap-implementation",
  "title": "Min heap implementation",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 13520,
  "sourceEndLine": 13612,
  "sourceHeading": "Min Heap and Max Heap"
}
---
### 15.1 Min Heap and Max Heap

A binary heap is a complete binary tree that obeys a heap-order property.
Min heap
Parent ≤ children.
Max heap
Parent ≥ children.
Array index formulas

### For a node at index i:

int parent = (i - 1) / 2;  // when i &gt; 0

```java
int left = 2 * i + 1;
int right = 2 * i + 2;
```

Heap implementation
The following implementation supports either min heap or max heap.

```java
class Heap {

    List<Integer> a = new ArrayList<>();

    boolean minHeap;

    Heap(boolean minHeap) {
        this.minHeap = minHeap;
    }

    boolean higher(int x, int y) {

        return minHeap ? x < y : x > y;
    }

    void offer(int x) {

        a.add(x);

        int i = a.size() - 1;

        while (i > 0) {

            int p = (i - 1) / 2;

            if (!higher(a.get(i), a.get(p)))
                break;

            Collections.swap(a, i, p);

            i = p;
        }
    }

    int peek() {

        if (a.isEmpty()) throw new NoSuchElementException();

        return a.get(0);
    }

    int poll() {

        int ans = peek();

        int last = a.remove(a.size() - 1);

        if (!a.isEmpty()) {

            a.set(0, last);

            heapify(0);
        }

        return ans;
    }

    void heapify(int i) {

        while (true) {

            int best = i;

            int l = 2 * i + 1;
            int r = 2 * i + 2;

            if (l < a.size() && higher(a.get(l), a.get(best)))
                best = l;

            if (r < a.size() && higher(a.get(r), a.get(best)))
                best = r;

            if (best == i) break;

            Collections.swap(a, i, best);

            i = best;
        }
    }
}
```
