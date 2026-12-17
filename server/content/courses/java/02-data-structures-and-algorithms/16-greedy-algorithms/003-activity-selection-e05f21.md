---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-activity-selection-e05f21978b",
  "slug": "activity-selection",
  "title": "Activity selection",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 13845,
  "sourceEndLine": 13863,
  "sourceHeading": "Activity Selection"
}
---
### 16.3 Activity Selection

Select the maximum number of non-overlapping activities by choosing the activity that finishes earliest.
Arrays.sort(activities,

```java
    Comparator.comparingInt(a -> a[1]));

int count = 0;
int end = Integer.MIN_VALUE;

for (int[] a : activities) {

    if (a[0] >= end) {

        count++;
        end = a[1];
    }
}
```

This assumes activities may touch at endpoints.
Green activities form a maximum non-overlapping selection.
Time: O(n log n).
