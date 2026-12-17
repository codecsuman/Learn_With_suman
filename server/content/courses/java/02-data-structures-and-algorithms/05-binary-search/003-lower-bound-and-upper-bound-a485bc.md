---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-lower-bound-and-upper-bound-a485bc9bac",
  "slug": "lower-bound-and-upper-bound",
  "title": "Lower bound and upper bound",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 7170,
  "sourceEndLine": 7231,
  "sourceHeading": "Lower Bound and Upper Bound"
}
---
### 5.3 Lower Bound and Upper Bound

Lower bound
First index where the value is greater than or equal to the target.
Upper bound
First index where the value is strictly greater than the target.
Sorted array — target = 401
12
24
34
44
56
68
Lower bound = 2
Upper bound = 5
Number of occurrences = 5 − 2 = 3
Lower bound implementation

```java
static int lowerBound(int[] arr, int target) {

    int l = 0;
    int r = arr.length;

    while (l < r) {

        int mid = l + (r - l) / 2;

        if (arr[mid] < target) {

            l = mid + 1;

        } else {

            r = mid;
        }
    }

    return l;
}
```

Upper bound implementation

```java
static int upperBound(int[] arr, int target) {

    int l = 0;
    int r = arr.length;

    while (l < r) {

        int mid = l + (r - l) / 2;

        if (arr[mid] <= target) {

            l = mid + 1;

        } else {

            r = mid;
        }
    }

    return l;
}
```

Both algorithms return arr.length if no satisfying position is present.

Time: O(log n). Space: O(1).
