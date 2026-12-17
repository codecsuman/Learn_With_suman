---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-10-bucket-sort",
  "slug": "4-10-bucket-sort",
  "title": "4.10 Bucket Sort",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sorting Algorithms",
  "difficulty": "beginner"
}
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
