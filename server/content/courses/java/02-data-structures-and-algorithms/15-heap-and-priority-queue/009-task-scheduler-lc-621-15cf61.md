---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-task-scheduler-lc-621-15cf61c57e",
  "slug": "task-scheduler-lc-621",
  "title": "Task Scheduler — LC 621",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 621,
  "sourceStartLine": 13694,
  "sourceEndLine": 13721,
  "sourceHeading": "Task Scheduler — LC 621"
}
---
### 15.7 Task Scheduler — LC 621


### For task frequencies, let:

- f = maximum task frequency.
- c = number of tasks having frequency f.
- n = cooldown.

### Minimum schedule length:


```text
\[
\max(totalTasks,(f-1)(n+1)+c)
\]
```


```java
public int leastInterval(char[] tasks, int n) {

    int[] count = new int[26];

    int max = 0;

    for (char task : tasks) {

        max = Math.max(max, ++count[task - 'A']);
    }

    int c = 0;

    for (int f : count)
        if (f == max) c++;

    return Math.max(tasks.length, (max - 1) * (n + 1) + c);
}
```

Time: O(n) in task count, with a fixed alphabet. Space: O(1).
