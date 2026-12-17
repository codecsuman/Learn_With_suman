---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-bucket-sort-c569e1c594",
  "slug": "bucket-sort",
  "title": "Bucket sort",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 6971,
  "sourceEndLine": 7011,
  "sourceHeading": "Bucket Sort"
}
---
### 4.9 Bucket Sort

Bucket sort distributes values into buckets, sorts each bucket, then combines them.


### For decimal values in the range [0, 1):


```java
static void bucketSort(double[] arr) {

    int n = arr.length;

    if (n == 0) return;

    List<List<Double>> buckets = new ArrayList<>();

    for (int i = 0; i < n; i++) {

        buckets.add(new ArrayList<>());
    }

    for (double value : arr) {

        int index = (int) (value * n);

        buckets.get(index).add(value);
    }

    int k = 0;

    for (List<Double> bucket : buckets) {

        Collections.sort(bucket);

        for (double value : bucket) {

            arr[k++] = value;
        }
    }
}
```

Expected time: O(n) under appropriate uniform distribution assumptions.

Worst-case time for this version using O(k log k) worst-case bucket sorting: O(n log n).

Space: O(n).
