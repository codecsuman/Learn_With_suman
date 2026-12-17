# MODULE 15 — Heap and Priority Queue

## 15.1 Heap

A binary heap is a complete binary tree satisfying a heap-order property.

### Min heap

The parent is less than or equal to its children.

```mermaid
flowchart TD
    A["5"] --> B["10"]
    A --> C["15"]
    B --> D["20"]
    B --> E["25"]
    C --> F["30"]
```

### Max heap

The parent is greater than or equal to its children.

```mermaid
flowchart TD
    A["50"] --> B["30"]
    A --> C["40"]
    B --> D["10"]
    B --> E["20"]
```

### Array representation

For a zero-based index `i`:

```java
int parent = (i - 1) / 2; // i > 0

int left = 2 * i + 1;

int right = 2 * i + 2;
```

---

## 15.2 Java PriorityQueue

### Min heap

```java
PriorityQueue<Integer> minHeap =
    new PriorityQueue<>();

minHeap.offer(30);
minHeap.offer(10);
minHeap.offer(20);

System.out.println(minHeap.peek());
```

Output: `10`

### Max heap

```java
PriorityQueue<Integer> maxHeap =
    new PriorityQueue<>(Comparator.reverseOrder());

maxHeap.offer(30);
maxHeap.offer(10);
maxHeap.offer(20);

System.out.println(maxHeap.peek());
```

Output: `30`

### Complexity

| Operation | Complexity |
|---|---|
| Insert | O(log n) |
| Remove root | O(log n) |
| Peek | O(1) |
| Search arbitrary value | O(n) |
| Build heap using bottom-up heapify | O(n) |

---

## 15.3 Heapify and Heap Sort

Heapify restores the heap property after an element is changed.

```java
static void heapify(int[] arr, int n, int i) {

    int largest = i;

    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) {

        largest = left;
    }

    if (right < n && arr[right] > arr[largest]) {

        largest = right;
    }

    if (largest != i) {

        int temp = arr[i];

        arr[i] = arr[largest];

        arr[largest] = temp;

        heapify(arr, n, largest);
    }
}

static void heapSort(int[] arr) {

    int n = arr.length;

    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--) {

        heapify(arr, n, i);
    }

    // Move largest element to the end
    for (int i = n - 1; i > 0; i--) {

        int temp = arr[0];

        arr[0] = arr[i];

        arr[i] = temp;

        heapify(arr, i, 0);
    }
}
```

Time O(n log n).

The recursive implementation uses O(log n) stack space. Iterative heapify can reduce auxiliary space to O(1).

---

## 15.4 Kth Largest Element — LC 215

Maintain a min heap containing the largest `k` elements encountered so far.

```java
class Solution {

    public int findKthLargest(int[] nums, int k) {

        PriorityQueue<Integer> heap =
            new PriorityQueue<>();

        for (int num : nums) {

            heap.offer(num);

            if (heap.size() > k) {

                heap.poll();
            }
        }

        return heap.peek();
    }
}
```

```text
Input: [3,2,1,5,6,4], k = 2
Output: 5
```

Time O(n log(k+1)), space O(k).

---

## 15.5 Heap Practice Problems

| Problem | Approach |
|---|---|
| LC 347 — Top K Frequent Elements | Frequency map and min heap |
| LC 973 — K Closest Points | Max heap of size k using squared distance |
| LC 1046 — Last Stone Weight | Repeatedly remove two largest stones |
| LC 621 — Task Scheduler | Maximum frequency formula or heap simulation |
| LC 295 — Median from Data Stream | Max heap for lower half and min heap for upper half |
| LC 23 — Merge k Sorted Lists | Min heap of current list heads |
| LC 480 — Sliding Window Median | Two heaps with delayed deletion or two ordered multisets |

### Important heap identification

- Kth largest → Min heap of size k
- Kth smallest → Max heap of size k
- Repeated minimum → Min heap
- Repeated maximum → Max heap
- Running median → Two heaps
