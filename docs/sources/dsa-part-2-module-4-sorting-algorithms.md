# Module 4 — Sorting Algorithms

## 4.1 Introduction to Sorting

Sorting means arranging elements in a specific order.

### Ascending order

```text
Input:  [5,3,8,1,2]
Output: [1,2,3,5,8]
```

### Descending order

```text
Input:  [5,3,8,1,2]
Output: [8,5,3,2,1]
```

### Why sorting is important

- Enables binary search on ordered data.
- Helps identify duplicates.
- Simplifies two-pointer problems.
- Supports interval merging.
- Helps solve greedy problems.
- Organizes records for efficient processing.

---

## 4.2 Bubble Sort

### Concept

Compare adjacent elements and swap them when they are in the wrong order.

After every complete pass, the largest remaining element reaches its correct position.

```java
public static void bubbleSort(int[] arr) {

    int n = arr.length;

    for (int i = 0; i < n - 1; i++) {

        boolean swapped = false;

        for (int j = 0; j < n - i - 1; j++) {

            if (arr[j] > arr[j + 1]) {

                int temp = arr[j];

                arr[j] = arr[j + 1];

                arr[j + 1] = temp;

                swapped = true;
            }
        }

        // Stop if the array is already sorted
        if (!swapped) {
            break;
        }
    }
}
```

### Dry run

Input:

```text
[5,3,8,1,2]
```

| Pass | Array |
|---|---|
| Initial | `[5,3,8,1,2]` |
| 1 | `[3,5,1,2,8]` |
| 2 | `[3,1,2,5,8]` |
| 3 | `[1,2,3,5,8]` |
| 4 | Already sorted |

| Property | Complexity |
|---|---|
| Best | O(n) |
| Average | O(n²) |
| Worst | O(n²) |
| Space | O(1) |
| Stable | Yes |
| In-place | Yes |

---

## 4.3 Selection Sort

### Concept

Find the smallest element from the unsorted section and place it at the beginning of that section.

```java
public static void selectionSort(int[] arr) {

    int n = arr.length;

    for (int i = 0; i < n - 1; i++) {

        int minIndex = i;

        // Find the smallest remaining element
        for (int j = i + 1; j < n; j++) {

            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // Place it at the correct position
        int temp = arr[i];

        arr[i] = arr[minIndex];

        arr[minIndex] = temp;
    }
}
```

### Dry run

| Pass | Array |
|---|---|
| Initial | `[64,25,12,22,11]` |
| 1 | `[11,25,12,22,64]` |
| 2 | `[11,12,25,22,64]` |
| 3 | `[11,12,22,25,64]` |
| 4 | `[11,12,22,25,64]` |

| Property | Complexity |
|---|---|
| Best | Θ(n²) |
| Average | Θ(n²) |
| Worst | Θ(n²) |
| Space | O(1) |
| Stable | No |
| In-place | Yes |

**Interview point:** Selection sort performs at most `n - 1` nontrivial swaps.

---

## 4.4 Insertion Sort

### Concept

Maintain a sorted section and insert each new element into its correct position.

It works similarly to arranging playing cards in your hand.

```java
public static void insertionSort(int[] arr) {

    for (int i = 1; i < arr.length; i++) {

        int key = arr[i];

        int j = i - 1;

        // Shift larger elements to the right
        while (j >= 0 && arr[j] > key) {

            arr[j + 1] = arr[j];

            j--;
        }

        // Insert the current element
        arr[j + 1] = key;
    }
}
```

### Dry run

| Key | Array after insertion |
|---:|---|
| Initial | `[5,3,4,1,2]` |
| 3 | `[3,5,4,1,2]` |
| 4 | `[3,4,5,1,2]` |
| 1 | `[1,3,4,5,2]` |
| 2 | `[1,2,3,4,5]` |

| Property | Complexity |
|---|---|
| Best | O(n) |
| Average | O(n²) |
| Worst | O(n²) |
| Space | O(1) |
| Stable | Yes |
| In-place | Yes |

Insertion sort is particularly useful for small or nearly sorted arrays.

---

## 4.5 Merge Sort

### Concept — Divide and conquer

Merge sort works through three steps.

1. Divide the array into two halves.
2. Recursively sort both halves.
3. Merge the sorted halves.

### Example

```text
Original: [8,3,5,4]

Divide into:
[8,3] and [5,4]

Divide again:
[8] [3] [5] [4]

Merge:
[3,8] and [4,5]

Final:
[3,4,5,8]
```

### Java implementation

```java
public static void mergeSort(int[] arr) {

    int[] temp = new int[arr.length];

    divide(arr, temp, 0, arr.length - 1);
}

private static void divide(
        int[] arr, int[] temp, int left, int right) {

    // Base case
    if (left >= right) {
        return;
    }

    int mid = left + (right - left) / 2;

    // Sort left half
    divide(arr, temp, left, mid);

    // Sort right half
    divide(arr, temp, mid + 1, right);

    // Merge both halves
    mergeHalves(arr, temp, left, mid, right);
}

private static void mergeHalves(
        int[] arr, int[] temp,
        int left, int mid, int right) {

    int i = left;
    int j = mid + 1;
    int k = left;

    // Compare both sorted halves
    while (i <= mid && j <= right) {

        if (arr[i] <= arr[j]) {

            temp[k++] = arr[i++];

        } else {

            temp[k++] = arr[j++];
        }
    }

    // Copy leftover left elements
    while (i <= mid) {
        temp[k++] = arr[i++];
    }

    // Copy leftover right elements
    while (j <= right) {
        temp[k++] = arr[j++];
    }

    // Copy sorted data back
    for (int p = left; p <= right; p++) {
        arr[p] = temp[p];
    }
}
```

### Complexity calculation

At each recursion level, merging processes O(n) elements in total.

The recursion tree has O(log n) levels.

\[
T(n)=2T(n/2)+O(n)
\]

\[
T(n)=O(n\log n)
\]

| Property | Complexity |
|---|---|
| Best | O(n log n) |
| Average | O(n log n) |
| Worst | O(n log n) |
| Space | O(n) |
| Stable | Yes |
| In-place | No |

---

## 4.6 Quick Sort

### Concept

Quick sort selects a pivot and partitions elements around it.

- Smaller or equal elements move to the left.
- Larger elements move to the right.
- Both remaining sections are recursively sorted.

### Java implementation — Lomuto partition

```java
public static void quickSort(
        int[] arr, int low, int high) {

    if (low < high) {

        int pivotIndex = partition(arr, low, high);

        quickSort(arr, low, pivotIndex - 1);

        quickSort(arr, pivotIndex + 1, high);
    }
}

private static int partition(
        int[] arr, int low, int high) {

    // Select the last element as pivot
    int pivot = arr[high];

    int i = low - 1;

    for (int j = low; j < high; j++) {

        if (arr[j] <= pivot) {

            i++;

            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }

    // Put pivot at its final position
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;

    return i + 1;
}
```

### Calling the method

```java
int[] arr = {10, 7, 8, 9, 1, 5};

quickSort(arr, 0, arr.length - 1);

System.out.println(Arrays.toString(arr));
```

Output:

```text
[1, 5, 7, 8, 9, 10]
```

### Complexity

| Property | Complexity |
|---|---|
| Best | O(n log n) |
| Average | O(n log n) |
| Worst | O(n²) |
| Average stack space | O(log n) |
| Worst stack space | O(n) |
| Stable | No |
| In-place partition | Yes |

**Important interview point:** Choosing the last element as pivot can create highly unbalanced partitions for sorted arrays. Randomized pivot selection helps reduce this risk.

---

## 4.7 Heap Sort

### Concept

Heap sort uses a binary heap.

In a max heap, every parent is greater than or equal to its children.

### Array representation

For an element at index `i`:

| Relationship | Formula |
|---|---|
| Left child | `2 * i + 1` |
| Right child | `2 * i + 2` |
| Parent for i > 0 | `(i - 1) / 2` |

### Java implementation

```java
public static void heapSort(int[] arr) {

    int n = arr.length;

    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--) {

        heapify(arr, n, i);
    }

    // Extract maximum elements
    for (int i = n - 1; i > 0; i--) {

        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;

        heapify(arr, i, 0);
    }
}

private static void heapify(int[] arr, int n, int root) {

    while (root < n / 2) {

        int largest = root;

        int left = 2 * root + 1;
        int right = 2 * root + 2;

        if (left < n && arr[left] > arr[largest]) {
            largest = left;
        }

        if (right < n && arr[right] > arr[largest]) {
            largest = right;
        }

        if (largest == root) {
            break;
        }

        int temp = arr[root];

        arr[root] = arr[largest];

        arr[largest] = temp;

        root = largest;
    }
}
```

### Complexity

- Building the heap — O(n)
- Extracting elements — O(n log n)
- Overall worst case — O(n log n)
- Auxiliary space — O(1) with iterative heapify
- Stable — No
- In-place — Yes

---

## 4.8 Counting Sort

### Concept

Counting sort records the frequency of every possible value within a limited integer range.

```text
Input: [4,2,2,8,3,3,1]
```

### Frequency table

| Number | Frequency |
|---:|---:|
| 1 | 1 |
| 2 | 2 |
| 3 | 2 |
| 4 | 1 |
| 8 | 1 |

### Stable Java implementation

```java
public static void countingSort(int[] arr) {

    if (arr.length == 0) return;

    int min = arr[0];
    int max = arr[0];

    for (int num : arr) {

        min = Math.min(min, num);

        max = Math.max(max, num);
    }

    long range = (long) max - min + 1;

    if (range > Integer.MAX_VALUE) {
        throw new IllegalArgumentException("Range too large");
    }

    int[] count = new int[(int) range];

    int[] output = new int[arr.length];

    // Count frequencies
    for (int num : arr) {

        count[num - min]++;
    }

    // Convert to cumulative frequencies
    for (int i = 1; i < count.length; i++) {

        count[i] += count[i - 1];
    }

    // Traverse backwards to preserve stability
    for (int i = arr.length - 1; i >= 0; i--) {

        int index = arr[i] - min;

        output[--count[index]] = arr[i];
    }

    System.arraycopy(output, 0, arr, 0, arr.length);
}
```

Let `k` represent the integer range.

| Property | Complexity |
|---|---|
| Time | O(n + k) |
| Space | O(n + k) |
| Stable | Yes |
| In-place | No |

Counting sort is suitable when the range is small enough to fit comfortably in memory.

---

## 4.9 Radix Sort

### Concept

Radix sort processes numbers digit by digit using a stable sorting algorithm.

Consider:

```text
[170,45,75,90,802,24,2,66]
```

### Sorting stages

| Stage | Array |
|---|---|
| Original | `[170,45,75,90,802,24,2,66]` |
| Units | `[170,90,802,2,24,45,75,66]` |
| Tens | `[802,2,24,45,66,170,75,90]` |
| Hundreds | `[2,24,45,66,75,90,170,802]` |

### Java implementation for nonnegative integers

```java
public static void radixSort(int[] arr) {

    if (arr.length == 0) return;

    int max = 0;

    for (int num : arr) {

        if (num < 0) {
            throw new IllegalArgumentException(
                "Only nonnegative integers supported"
            );
        }

        max = Math.max(max, num);
    }

    for (long exp = 1; max / exp > 0; exp *= 10) {

        sortByDigit(arr, exp);
    }
}

private static void sortByDigit(int[] arr, long exp) {

    int[] output = new int[arr.length];

    int[] count = new int[10];

    // Count current digits
    for (int num : arr) {

        int digit = (int) ((num / exp) % 10);

        count[digit]++;
    }

    // Calculate cumulative frequencies
    for (int i = 1; i < 10; i++) {

        count[i] += count[i - 1];
    }

    // Stable placement
    for (int i = arr.length - 1; i >= 0; i--) {

        int digit = (int) ((arr[i] / exp) % 10);

        output[--count[digit]] = arr[i];
    }

    System.arraycopy(output, 0, arr, 0, arr.length);
}
```

Let `d` be the number of digits and `b` the digit base.

**Time:** O(d × (n + b))

**Space:** O(n + b)

**Stable:** Yes, using stable digit sorting.

---

## 4.10 Bucket Sort

### Concept

Bucket sort distributes elements into multiple buckets. Each bucket is sorted separately, and the results are combined.

It works especially well with approximately uniformly distributed values.

### Java implementation

This example accepts values in the range `[0,1)`.

```java
public static void bucketSort(double[] arr) {

    int n = arr.length;

    if (n == 0) return;

    List<List<Double>> buckets = new ArrayList<>();

    // Create buckets
    for (int i = 0; i < n; i++) {

        buckets.add(new ArrayList<>());
    }

    // Distribute elements
    for (double num : arr) {

        if (!(num >= 0 && num < 1)) {

            throw new IllegalArgumentException(
                "Values must be in [0, 1)"
            );
        }

        int index = (int) (num * n);

        buckets.get(index).add(num);
    }

    int index = 0;

    // Sort and combine buckets
    for (List<Double> bucket : buckets) {

        Collections.sort(bucket);

        for (double num : bucket) {

            arr[index++] = num;
        }
    }
}
```

| Property | Complexity |
|---|---|
| Expected time with uniform distribution | O(n) |
| Worst time with this Java bucket sorter | O(n log n) |
| Space | O(n) |
| Stable with stable bucket sorting | Yes |

A textbook implementation using insertion sort inside each bucket can have an O(n²) worst case.

---

## 4.11 Cyclic Sort

### Concept

Cyclic sort places elements directly into their correct positions when the input follows a known integer range.

For a permutation of numbers `1` to `n`:

\[
CorrectIndex=Value-1
\]

Example:

```text
Input: [3,1,5,4,2]
Output: [1,2,3,4,5]
```

### Java implementation

```java
public static void cyclicSort(int[] arr) {

    int i = 0;

    while (i < arr.length) {

        int correct = arr[i] - 1;

        if (arr[i] != arr[correct]) {

            // Place the number at its correct index
            int temp = arr[i];

            arr[i] = arr[correct];

            arr[correct] = temp;

        } else {

            i++;
        }
    }
}
```

### Dry run

| Step | Array |
|---|---|
| Initial | `[3,1,5,4,2]` |
| Place 3 | `[5,1,3,4,2]` |
| Place 5 | `[2,1,3,4,5]` |
| Place 2 | `[1,2,3,4,5]` |

**Time:** O(n)

**Space:** O(1)

This implementation assumes the array is a permutation of `1` through `n`.

### Related interview problems

- Missing Number — LC 268
- Find All Numbers Disappeared in an Array — LC 448
- Find All Duplicates in an Array — LC 442
- Set Mismatch — LC 645
- First Missing Positive — LC 41

---

## 4.12 Stable vs Unstable Sorting

### Stable sorting

A stable sorting algorithm preserves the original relative order of records having equal sorting keys.

Consider student records.

| Student | Marks |
|---|---:|
| A | 80 |
| B | 70 |
| C | 80 |
| D | 60 |

After stable sorting by marks:

| Student | Marks |
|---|---:|
| D | 60 |
| B | 70 |
| A | 80 |
| C | 80 |

Student A remains before student C.

### Unstable sorting

An unstable sorting algorithm may change the relative order of equal-key records.

| Student | Marks |
|---|---:|
| D | 60 |
| B | 70 |
| C | 80 |
| A | 80 |

Both orderings are numerically sorted, but only the first preserves the original order of equal marks.

### Classification

| Stable algorithms | Usually unstable algorithms |
|---|---|
| Bubble sort | Selection sort |
| Insertion sort | Quick sort |
| Merge sort | Heap sort |
| Stable counting sort | Cyclic placement |
| Stable radix sort | |

Stability depends on implementation details.

---

## 4.13 In-Place vs Out-of-Place Sorting

### In-place sorting

An in-place algorithm rearranges elements using a small amount of additional storage.

Examples:

- Bubble sort
- Selection sort
- Insertion sort
- Iterative heap sort
- Cyclic sort

Quick sort also uses in-place partitioning, although its recursion consumes stack memory.

### Out-of-place sorting

An out-of-place sorting algorithm uses additional storage that grows with the input or key range.

Examples:

- Standard array merge sort
- Stable counting sort
- Standard radix sort
- Bucket sort

### Comparison

| Feature | In-place | Out-of-place |
|---|---|---|
| Additional memory | Usually small | Generally grows with input |
| Temporary arrays | Often unnecessary | Common |
| Suitable for limited memory | Often | Depends on memory |
| Example | Heap sort | Merge sort |

---

# Complete Sorting Complexity Comparison

| Algorithm | Best | Average | Worst | Auxiliary space | Stable |
|---|---|---|---|---|---|
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) average, O(n) worst | No |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting | O(n+k) | O(n+k) | O(n+k) | O(n+k) | Yes |
| Radix | O(d(n+b)) | O(d(n+b)) | O(d(n+b)) | O(n+b) | Yes |
| Bucket* | O(n) | O(n) expected | O(n log n) | O(n) | Yes |
| Cyclic | O(n) | O(n) | O(n) | O(1) | No |

*Bucket sort complexities refer to the implementation shown above. Cyclic sort requires restricted input values.*

---

# Module 4 — Important Interview Questions

### 1. Which sorting algorithm is useful for nearly sorted arrays?

Insertion sort, because it performs relatively few shifts when elements are already close to their correct positions.

### 2. Why is merge sort O(n log n)?

There are approximately `log n` levels of division, and each level performs O(n) merging work.

### 3. Why can quick sort become O(n²)?

Repeatedly choosing a pivot that produces extremely unbalanced partitions leads to quadratic work.

### 4. What is the difference between merge sort and quick sort?

| Feature | Merge sort | Quick sort |
|---|---|---|
| Technique | Divide and merge | Partition |
| Worst time | O(n log n) | O(n²) |
| Typical extra space | O(n) | O(log n) average stack |
| Stable | Yes | Usually no |
| Linked list suitability | Good | Usually less convenient |

### 5. Why does counting sort sometimes outperform comparison sorting?

Counting sort uses integer frequencies. For a small key range, its O(n+k) complexity can be lower than O(n log n).

### 6. Can comparison-based sorting be faster than O(n log n)?

General comparison-based sorting has a worst-case lower bound of Ω(n log n). Restricted inputs and non-comparison-based algorithms can achieve linear time under suitable assumptions.

### 7. What is the difference between stable and in-place sorting?

Stability concerns the relative order of equal elements. In-place sorting concerns additional memory usage.

### 8. Why is building a heap O(n)?

Most nodes are near the bottom of the heap and require little or no movement during bottom-up heap construction.

### 9. Why does radix sort require stable digit sorting?

Stability preserves the ordering established by previously processed digits.

### 10. Which sorting algorithms should I implement without looking at the solution?

Prioritize:

1. Bubble sort
2. Selection sort
3. Insertion sort
4. Merge sort
5. Quick sort
6. Heap sort
7. Counting sort
8. Cyclic sort
