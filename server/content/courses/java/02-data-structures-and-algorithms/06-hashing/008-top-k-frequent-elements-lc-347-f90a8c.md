---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-top-k-frequent-elements-lc-347-f90a8c97c8",
  "slug": "top-k-frequent-elements-lc-347",
  "title": "Top K Frequent Elements — LC 347",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 347,
  "sourceStartLine": 8075,
  "sourceEndLine": 8173,
  "sourceHeading": "Top K Frequent Elements — LC 347"
}
---
### 6.8 Top K Frequent Elements — LC 347

This is a problem you have practiced previously using HashMap, PriorityQueue and a Pair class.
Optimal heap-based approach when k is relatively small

### 1. Count each element&#x27;s frequency.


### 2. Create a min heap based on frequency.


### 3. Add each distinct number.


### 4. Remove the least frequent number when heap size exceeds k.


### 5. Return the remaining elements.


```java
public int[] topKFrequent(int[] nums, int k) {

    Map<Integer, Integer> map = new HashMap<>();

    for (int num : nums) {

        map.put(num, map.getOrDefault(num, 0) + 1);
    }

    // Min heap ordered by frequency
    PriorityQueue<Integer> pq =
        new PriorityQueue<>(
            (a, b) -> Integer.compare(
                map.get(a),
                map.get(b)
            )
        );

    for (int num : map.keySet()) {

        pq.offer(num);

        // Keep only k most frequent elements
        if (pq.size() > k) {

            pq.poll();
        }
    }

    int[] ans = new int[k];

    for (int i = 0; i < k; i++) {

        ans[i] = pq.poll();
    }

    return ans;
}
```

Time: O(n + u log(k+1)) average, where u is distinct element count.

Space: O(u+k).
Bucket sort alternative

```java
public int[] topKFrequent(int[] nums, int k) {

    Map<Integer, Integer> map = new HashMap<>();

    for (int num : nums) {

        map.merge(num, 1, Integer::sum);
    }

    List<List<Integer>> buckets = new ArrayList<>();

    for (int i = 0; i <= nums.length; i++) {

        buckets.add(new ArrayList<>());
    }

    for (int num : map.keySet()) {

        buckets.get(map.get(num)).add(num);
    }

    int[] ans = new int[k];
    int index = 0;

    for (int i = nums.length;
         i >= 0 && index < k; i--) {

        for (int num : buckets.get(i)) {

            if (index == k) break;

            ans[index++] = num;
        }
    }

    return ans;
}
```

Expected time: O(n). Space: O(n).

### Example

Input: [1,1,1,2,2,3], k = 2.
Frequency table1
3
Top 2
2
2
Top 2
3
1
Answer: [1, 2]
