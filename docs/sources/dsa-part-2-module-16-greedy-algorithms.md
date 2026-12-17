# MODULE 16 — Greedy Algorithms

## 16.1 Introduction

Greedy algorithms make a locally optimal choice at each step.

A greedy solution requires a correctness argument showing that these choices lead to a globally optimal result.

### Important concepts

- Greedy choice property
- Optimal substructure
- Sorting
- Exchange argument
- Interval scheduling
- Maintaining the best available choice

---

## 16.2 Assign Cookies — LC 455

```java
class Solution {

    public int findContentChildren(int[] g, int[] s) {

        Arrays.sort(g);

        Arrays.sort(s);

        int child = 0;

        int cookie = 0;

        while (child < g.length && cookie < s.length) {

            if (s[cookie] >= g[child]) {

                child++;
            }

            cookie++;
        }

        return child;
    }
}
```

Give the smallest sufficient cookie to the least demanding remaining child.

Time O(n log n + m log m).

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

---

## 16.4 Fractional Knapsack

Items can be divided into fractions.

Calculate:

\[
ratio=\frac{value}{weight}
\]

Sort items by decreasing ratio.

| Item | Weight | Value | Ratio |
|---|---:|---:|---:|
| A | 10 | 60 | 6 |
| B | 20 | 100 | 5 |
| C | 30 | 120 | 4 |

Capacity = 50.

Take:

- Entire A → 60
- Entire B → 100
- 20 units of C → 80

Maximum value = **240**.

For 0/1 Knapsack, this greedy approach can fail because items cannot be divided.

---

## 16.5 Jump Game — LC 55

```java
public boolean canJump(int[] nums) {

    int farthest = 0;

    for (int i = 0; i < nums.length; i++) {

        if (i > farthest) {

            return false;
        }

        farthest = Math.max(farthest, i + nums[i]);

        if (farthest >= nums.length - 1) {

            return true;
        }
    }

    return true;
}
```

Time O(n), space O(1).

---

## 16.6 Greedy Practice Problems

| Problem | Greedy decision |
|---|---|
| LC 860 — Lemonade Change | Prefer giving one 10 and one 5 for a 20 when possible |
| Job Sequencing | Sort by profit and assign latest available eligible slot |
| LC 45 — Jump Game II | Expand the farthest reachable range per jump |
| LC 134 — Gas Station | Reset candidate start when running balance becomes negative |
| LC 435 — Non-overlapping Intervals | Keep intervals with earliest ending |
| LC 56 — Merge Intervals | Sort by start and merge overlaps |
| LC 57 — Insert Interval | Add earlier intervals, merge overlaps, add remaining |
| Minimum Platforms | Sort arrival and departure times and track concurrent trains |
| LC 135 — Candy | Left-to-right and right-to-left passes |
| Huffman Coding | Merge the two lowest-frequency nodes repeatedly |

### Huffman Coding

Used for lossless compression.

Learn:

- Character frequency calculation
- Min heap
- Binary tree construction
- Prefix-free encoding
- Variable-length codes

Time O(k log k) for a heap-based tree construction with `k` distinct symbols.
