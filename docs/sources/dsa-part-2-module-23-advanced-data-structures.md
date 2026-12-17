# MODULE 23 — Advanced Data Structures

## 23.1 Segment Tree

A segment tree supports efficient range queries and updates.

### Applications

- Range sum
- Range minimum
- Range maximum
- Range GCD
- Dynamic array queries

Consider:

```text
Array = [2,4,1,5]
```

```mermaid
flowchart TD
    A["0–3 | Sum 12"] --> B["0–1 | Sum 6"]
    A --> C["2–3 | Sum 6"]
    B --> D["0 | 2"]
    B --> E["1 | 4"]
    C --> F["2 | 1"]
    C --> G["3 | 5"]
```

### Java implementation

```java
class SegmentTree {

    private final long[] tree;

    private final int n;

    SegmentTree(int[] nums) {

        n = nums.length;

        if (n == 0) {
            throw new IllegalArgumentException();
        }

        tree = new long[4 * n];

        build(nums, 1, 0, n - 1);
    }

    private void build(
        int[] nums,
        int node,
        int start,
        int end
    ) {

        if (start == end) {

            tree[node] = nums[start];

            return;
        }

        int mid = start + (end - start) / 2;

        build(nums, node * 2, start, mid);

        build(nums, node * 2 + 1, mid + 1, end);

        tree[node] =
            tree[node * 2] + tree[node * 2 + 1];
    }

    public long query(int left, int right) {

        return query(1, 0, n - 1, left, right);
    }

    private long query(
        int node,
        int start,
        int end,
        int left,
        int right
    ) {

        // No overlap
        if (right < start || end < left) {

            return 0;
        }

        // Complete overlap
        if (left <= start && end <= right) {

            return tree[node];
        }

        // Partial overlap
        int mid = start + (end - start) / 2;

        return query(
            node * 2, start, mid, left, right
        ) + query(
            node * 2 + 1, mid + 1, end, left, right
        );
    }

    public void update(int index, int value) {

        if (index < 0 || index >= n) {

            throw new IndexOutOfBoundsException();
        }

        update(1, 0, n - 1, index, value);
    }

    private void update(
        int node,
        int start,
        int end,
        int index,
        int value
    ) {

        if (start == end) {

            tree[node] = value;

            return;
        }

        int mid = start + (end - start) / 2;

        if (index <= mid) {

            update(
                node * 2, start, mid, index, value
            );

        } else {

            update(
                node * 2 + 1, mid + 1, end, index, value
            );
        }

        tree[node] =
            tree[node * 2] + tree[node * 2 + 1];
    }
}
```

### Usage

```java
int[] nums = {2, 4, 1, 5};

SegmentTree tree = new SegmentTree(nums);

System.out.println(tree.query(1, 3));

tree.update(2, 10);

System.out.println(tree.query(1, 3));
```

Output:

```text
10
19
```

### Complexity

| Operation | Complexity |
|---|---|
| Build | O(n) |
| Range query | O(log n) |
| Point update | O(log n) |
| Space | O(n) |

---

## 23.2 Lazy Propagation

Lazy propagation improves segment trees when updating an entire range.

Instead of immediately updating every descendant, store pending updates and apply them when necessary.

### Example

Add `5` to every element in range `[2,7]`.

For a fully covered segment:

```java
tree[node] += (long) (end - start + 1) * value;

lazy[node] += value;
```

Before descending, propagate the pending value to the children and clear the parent's pending value.

### Complexity

- Range addition — O(log n)
- Range sum query — O(log n)
- Space — O(n)

---

## 23.3 Fenwick Tree — Binary Indexed Tree

A Fenwick Tree efficiently supports prefix sums and point updates.

### Important formula

```java
int lowbit = i & -i;
```

### Java implementation

```java
class FenwickTree {

    private final long[] tree;

    FenwickTree(int n) {

        tree = new long[n + 1];
    }

    // Add delta to a one-based index
    public void update(int index, long delta) {

        if (index <= 0 || index >= tree.length) {

            throw new IndexOutOfBoundsException();
        }

        while (index < tree.length) {

            tree[index] += delta;

            index += index & -index;
        }
    }

    // Sum of indices 1 through index
    public long prefixSum(int index) {

        long sum = 0;

        while (index > 0) {

            sum += tree[index];

            index -= index & -index;
        }

        return sum;
    }

    public long rangeSum(int left, int right) {

        return prefixSum(right)
             - prefixSum(left - 1);
    }
}
```

### Complexity

| Operation | Complexity |
|---|---|
| Point addition | O(log n) |
| Prefix sum | O(log n) |
| Range sum | O(log n) |
| Space | O(n) |

---

## 23.4 Sparse Table

A Sparse Table efficiently answers static range queries.

Common operations include:

- Range minimum
- Range maximum
- Range GCD

### Construction

```java
table[i][0] = arr[i];
```

For larger segments:

```java
table[i][j] = Math.min(

    table[i][j - 1],

    table[i + (1 << (j - 1))][j - 1]
);
```

### Range minimum query

```java
int length = right - left + 1;

int k = 31 - Integer.numberOfLeadingZeros(length);

int answer = Math.min(

    table[left][k],

    table[right - (1 << k) + 1][k]
);
```

### Complexity

- Preprocessing — O(n log n)
- Minimum query — O(1)
- Space — O(n log n)

Overlapping-block O(1) queries work for idempotent operations such as minimum and maximum. Ordinary sums require a different combination strategy.

---

## 23.5 AVL Tree

An AVL tree is a self-balancing Binary Search Tree.

### Balance factor

\[
BF=Height(left)-Height(right)
\]

Valid values:

```text
-1, 0, 1
```

When the balance factor becomes invalid, rotations restore balance.

### Rotation types

| Imbalance | Required rotation |
|---|---|
| LL | Right rotation |
| RR | Left rotation |
| LR | Left rotation followed by right rotation |
| RL | Right rotation followed by left rotation |

### Example

Before rotation:

```mermaid
flowchart TD
    A["30"] --> B["20"]
    B --> C["10"]
```

After right rotation:

```mermaid
flowchart TD
    A["20"] --> B["10"]
    A --> C["30"]
```

Search, insertion and deletion take O(log n).

---

## 23.6 Red-Black Tree

A Red-Black Tree is a self-balancing BST that uses coloring rules.

### Properties

1. Every node is red or black.
2. The root is black.
3. Null leaves are black.
4. A red node cannot have a red child.
5. Every path from a node to its descendant null leaves has the same number of black nodes.

### Java applications

- `TreeMap`
- `TreeSet`

### AVL versus Red-Black Tree

| Feature | AVL | Red-Black |
|---|---|---|
| Balance | Stricter | Less strict |
| Search | O(log n) | O(log n) |
| Insert | O(log n) | O(log n) |
| Delete | O(log n) | O(log n) |
| Balancing information | Height or balance factor | Color |

---

## 23.7 B-Tree and B+ Tree

Multiway balanced search trees are commonly used for storage and database indexing.

### B-Tree

- Multiple keys per node
- Multiple children
- Records or record references may appear in internal nodes
- All leaves are at the same depth
- High branching factor reduces tree height

### B+ Tree

- Internal nodes guide searching.
- Data entries are stored in leaves.
- Leaf nodes are typically linked.
- Sequential and range access are efficient.

| Feature | B-Tree | B+ Tree |
|---|---|---|
| Data entries | Internal and leaf nodes | Leaf nodes |
| Linked leaves | Optional | Typically present |
| Range queries | Supported | Particularly efficient |
| Common use | Storage indexing | Database indexes |

---

## 23.8 Ordered Sets and Maps

### TreeSet

```java
TreeSet<Integer> set = new TreeSet<>();

set.add(10);
set.add(30);
set.add(20);

System.out.println(set);
```

Output:

```text
[10, 20, 30]
```

### Important methods

```java
set.first();

set.last();

set.floor(25);

set.ceiling(25);

set.lower(20);

set.higher(20);
```

| Method | Result |
|---|---:|
| first() | 10 |
| last() | 30 |
| floor(25) | 20 |
| ceiling(25) | 30 |
| lower(20) | 10 |
| higher(20) | 30 |

### TreeMap

```java
TreeMap<Integer, String> map = new TreeMap<>();

map.put(3, "Java");

map.put(1, "Python");

map.put(2, "JavaScript");

System.out.println(map);
```

Output:

```text
{1=Python, 2=JavaScript, 3=Java}
```

Learn:

- `firstKey()`
- `lastKey()`
- `floorKey()`
- `ceilingKey()`
- `lowerKey()`
- `higherKey()`
- `subMap()`
- `headMap()`
- `tailMap()`

---

## 23.9 Range Query Data Structures

This is an important interview comparison.

| Data structure | Build | Query | Point update |
|---|---|---|---|
| Normal array | O(n) | O(n) range sum | O(1) |
| Prefix sum | O(n) | O(1) | O(n) worst case |
| Segment tree | O(n) | O(log n) | O(log n) |
| Fenwick tree | O(n) with linear construction | O(log n) | O(log n) |
| Sparse table | O(n log n) | O(1) for RMQ | Requires rebuilding or repair |
| Lazy segment tree | O(n) | O(log n) | O(log n) |

### Which one should you choose?

- Static range sum → Prefix Sum
- Static range minimum → Sparse Table
- Dynamic range sum → Fenwick Tree
- Dynamic range minimum → Segment Tree
- Range updates and range queries → Lazy Segment Tree

---

## 23.10 Rolling Hash

Rolling Hash allows efficient calculation of hashes for consecutive substrings.

### Applications

- Pattern searching
- Rabin-Karp algorithm
- Duplicate substring detection
- Substring comparison

### Polynomial hash

```java
long hash = 0;

long base = 31;

long mod = 1_000_000_007L;

for (char ch : s.toCharArray()) {

    hash = (hash * base + (ch - 'a' + 1)) % mod;
}
```

### Prefix hash construction

```java
int n = s.length();

long[] prefix = new long[n + 1];

long[] power = new long[n + 1];

long base = 31;

long mod = 1_000_000_007L;

power[0] = 1;

for (int i = 0; i < n; i++) {

    prefix[i + 1] = (

        prefix[i] * base
        + (s.charAt(i) - 'a' + 1)

    ) % mod;

    power[i + 1] = (power[i] * base) % mod;
}
```

### Substring hash

For inclusive indices `left` and `right`:

```java
int length = right - left + 1;

long hash = (

    prefix[right + 1]
    - prefix[left] * power[length] % mod
    + mod

) % mod;
```

- Preprocessing — O(n)
- Substring hash — O(1)
- Space — O(n)

**Important:** Different strings can have the same hash. Verify matching substrings when exact correctness is required.
