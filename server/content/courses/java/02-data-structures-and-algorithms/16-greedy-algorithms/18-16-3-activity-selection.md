---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-16-3-activity-selection",
  "slug": "16-3-activity-selection",
  "title": "16.3 Activity Selection",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Greedy Algorithms",
  "difficulty": "beginner"
}
---
## 16.3 Activity Selection

Select the maximum number of non-overlapping activities.

### Approach

1. Sort activities by finishing time.
2. Select the earliest finishing activity.
3. Select the next compatible activity.
4. Continue until all activities are considered.

```java
static int maxActivities(int[][] activities) {

    Arrays.sort(
        activities,
        Comparator.comparingInt(a -> a[1])
    );

    int count = 0;

    int lastEnd = Integer.MIN_VALUE;

    for (int[] activity : activities) {

        if (activity[0] >= lastEnd) {

            count++;

            lastEnd = activity[1];
        }
    }

    return count;
}
```

Time O(n log n).
