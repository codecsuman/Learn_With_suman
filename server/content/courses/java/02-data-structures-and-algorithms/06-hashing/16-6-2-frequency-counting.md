---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-2-frequency-counting",
  "slug": "6-2-frequency-counting",
  "title": "6.2 Frequency Counting",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "beginner"
}
---
## 6.2 Frequency Counting

Frequency counting determines how many times each element appears.

### Example

```text
Input: [1,2,2,3,3,3,4]

Output:
1 → 1
2 → 2
3 → 3
4 → 1
```

### Approach 1 — Frequency array

Use this approach when the range of possible values is small and known.

```java
public class Main {

    public static void main(String[] args) {

        int[] nums = {1, 2, 2, 3, 3, 3, 4};

        int[] frequency = new int[5];

        for (int num : nums) {
            frequency[num]++;
        }

        for (int i = 0; i < frequency.length; i++) {

            if (frequency[i] > 0) {

                System.out.println(
                    i + " -> " + frequency[i]
                );
            }
        }
    }
}
```

### Approach 2 — HashMap

Useful for negative numbers, large values and unknown ranges.

```java
import java.util.HashMap;

public class Main {

    public static void main(String[] args) {

        int[] nums = {1, 2, 2, 3, 3, 3, 4};

        HashMap<Integer, Integer> map = new HashMap<>();

        for (int num : nums) {

            map.put(num, map.getOrDefault(num, 0) + 1);
        }

        System.out.println(map);
    }
}
```

### Understanding `getOrDefault()`

```java
map.put(num, map.getOrDefault(num, 0) + 1);
```

Equivalent code using an `if-else` statement,

```java
if (map.containsKey(num)) {

    int oldFrequency = map.get(num);

    map.put(num, oldFrequency + 1);

} else {

    map.put(num, 1);
}
```

### Dry run

| Number | HashMap contents |
|---:|---|
| 1 | {1=1} |
| 2 | {1=1, 2=1} |
| 2 | {1=1, 2=2} |
| 3 | {1=1, 2=2, 3=1} |
| 3 | {1=1, 2=2, 3=2} |
| 3 | {1=1, 2=2, 3=3} |
| 4 | {1=1, 2=2, 3=3, 4=1} |

### Complexity

- Time — O(n)
- Space — O(k), where k is the number of distinct elements.
