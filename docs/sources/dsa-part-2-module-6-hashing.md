# Module 6 — Hashing

## 6.1 Introduction to Hashing

Hashing is a technique used to store and retrieve data efficiently by mapping keys to positions in a hash table.

### Real-world applications

- Checking duplicate records
- Counting word frequencies
- Caching
- Finding matching values
- Database hash indexes
- Tracking previously visited elements

### Important Java data structures

| Data structure | Purpose |
|---|---|
| HashMap | Stores key-value pairs |
| HashSet | Stores unique elements |
| LinkedHashMap | Maintains predictable iteration order |
| LinkedHashSet | Maintains insertion order |
| TreeMap | Stores keys in sorted order |
| TreeSet | Stores unique elements in sorted order |

### Complexity

| Operation | HashMap average | HashSet average | TreeMap |
|---|---:|---:|---:|
| Insert | O(1) | O(1) | O(log n) |
| Search | O(1) | O(1) | O(log n) |
| Delete | O(1) | O(1) | O(log n) |

Hash-based operations can become slower when many keys collide. The complexities below use expected hash-table performance.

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

---

## 6.3 HashMap and HashSet Implementation

### HashMap example

```java
import java.util.*;

public class Main {

    public static void main(String[] args) {

        HashMap<Integer, String> map = new HashMap<>();

        // Insert elements
        map.put(1, "Java");
        map.put(2, "Python");
        map.put(3, "JavaScript");

        // Retrieve a value
        System.out.println(map.get(1));

        // Update a value
        map.put(2, "Spring Boot");

        // Check key
        System.out.println(map.containsKey(3));

        // Delete an entry
        map.remove(3);

        // Traverse entries
        for (Map.Entry<Integer, String> entry
                : map.entrySet()) {

            System.out.println(
                entry.getKey() + " " + entry.getValue()
            );
        }
    }
}
```

### Important HashMap methods

| Method | Purpose |
|---|---|
| `put()` | Insert or update |
| `get()` | Retrieve a value |
| `remove()` | Remove an entry |
| `containsKey()` | Check key existence |
| `containsValue()` | Check value existence, O(n) |
| `getOrDefault()` | Retrieve value or fallback |
| `putIfAbsent()` | Insert when no non-null mapping exists |
| `keySet()` | Retrieve keys |
| `values()` | Retrieve values |
| `entrySet()` | Retrieve entries |
| `size()` | Number of entries |
| `clear()` | Remove all entries |

### HashSet example

```java
import java.util.*;

public class Main {

    public static void main(String[] args) {

        HashSet<Integer> set = new HashSet<>();

        set.add(10);
        set.add(20);
        set.add(10);

        System.out.println(set.size()); // 2

        System.out.println(set.contains(20)); // true

        set.remove(10);

        System.out.println(set.isEmpty()); // false
    }
}
```

### Internal working of HashMap

1. Calculate the key's hash code.
2. Transform the hash into a bucket index.
3. Search the corresponding bucket.
4. Use equality checks to distinguish keys.
5. Update an existing mapping or insert a new entry.
6. Resize the table when required.

### Hash collision

A collision occurs when different keys map to the same bucket.

Common collision-handling techniques include

- Separate chaining
- Linear probing
- Quadratic probing
- Double hashing
- Tree-based buckets

### Implementing a basic HashMap from scratch

```java
import java.util.*;

class MyHashMap {

    private static class Node {

        int key;
        int value;

        Node(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }

    private final int SIZE = 1000;

    private final List<List<Node>> buckets =
            new ArrayList<>();

    public MyHashMap() {

        for (int i = 0; i < SIZE; i++) {
            buckets.add(new LinkedList<>());
        }
    }

    private int hash(int key) {
        return Math.floorMod(key, SIZE);
    }

    public void put(int key, int value) {

        List<Node> bucket = buckets.get(hash(key));

        for (Node node : bucket) {

            if (node.key == key) {
                node.value = value;
                return;
            }
        }

        bucket.add(new Node(key, value));
    }

    public int get(int key) {

        for (Node node : buckets.get(hash(key))) {

            if (node.key == key) {
                return node.value;
            }
        }

        return -1;
    }

    public void remove(int key) {

        buckets.get(hash(key))
               .removeIf(node -> node.key == key);
    }
}
```

This educational implementation uses fixed-size buckets and reserves `-1` as the missing-value result. A production implementation also needs resizing and more complete handling of stored values.

### Implementing a basic HashSet using the custom map

```java
class MyHashSet {

    private final MyHashMap map = new MyHashMap();

    public void add(int key) {
        map.put(key, 1);
    }

    public void remove(int key) {
        map.remove(key);
    }

    public boolean contains(int key) {
        return map.get(key) == 1;
    }
}
```

---

## 6.4 Contains Duplicate — LC 217

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/contains-duplicate/)

### Problem statement

Return `true` if any number appears more than once.

```text
Input: [1,2,3,1]
Output: true
```

### Approach comparison

| Approach | Time | Space |
|---|---|---|
| Nested loops | O(n²) | O(1) |
| Sorting | O(n log n) | Sorting overhead |
| HashSet | O(n) | O(n) |

### Java solution

```java
import java.util.*;

class Solution {

    public boolean containsDuplicate(int[] nums) {

        HashSet<Integer> set = new HashSet<>();

        for (int num : nums) {

            // add() returns false for duplicates
            if (!set.add(num)) {
                return true;
            }
        }

        return false;
    }
}
```

### Dry run

| Number | Set | Result |
|---:|---|---|
| 1 | {1} | Continue |
| 2 | {1,2} | Continue |
| 3 | {1,2,3} | Continue |
| 1 | {1,2,3} | Duplicate found |

### Complexity

- Time — O(n)
- Space — O(n)

---

## 6.5 Two Sum — LC 1

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/two-sum/)

### Problem statement

Find the indices of two distinct elements whose sum equals the target.

```text
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
```

### Mathematical logic

\[
a+b=target
\]

Therefore,

\[
b=target-a
\]

The required second number is called the complement.

### Java solution

```java
import java.util.*;

class Solution {

    public int[] twoSum(int[] nums, int target) {

        HashMap<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {

            // Required second number
            int complement = target - nums[i];

            // Check previously visited numbers
            if (map.containsKey(complement)) {

                return new int[]{
                    map.get(complement), i
                };
            }

            // Store number and its index
            map.put(nums[i], i);
        }

        return new int[]{-1, -1};
    }
}
```

### Dry run

| Index | Number | Complement | HashMap before check | Action |
|---:|---:|---:|---|---|
| 0 | 2 | 7 | {} | Store 2 |
| 1 | 7 | 2 | {2=0} | Return [0,1] |

### Why check before inserting?

An element cannot be used twice in the same pair. Checking previous elements first guarantees distinct indices.

### Complexity

- Time — O(n)
- Space — O(n)

---

## 6.6 Intersection of Two Arrays — LC 349

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/intersection-of-two-arrays/)

### Problem statement

Return unique elements that appear in both arrays.

```text
Input: nums1 = [1,2,2,1]
       nums2 = [2,2]

Output: [2]
```

### Java solution

```java
import java.util.*;

class Solution {

    public int[] intersection(int[] nums1, int[] nums2) {

        HashSet<Integer> set = new HashSet<>();
        HashSet<Integer> result = new HashSet<>();

        // Store first array
        for (int num : nums1) {
            set.add(num);
        }

        // Find common elements
        for (int num : nums2) {

            if (set.contains(num)) {
                result.add(num);
            }
        }

        int[] answer = new int[result.size()];

        int index = 0;

        for (int num : result) {
            answer[index++] = num;
        }

        return answer;
    }
}
```

### Complexity

- Time — O(n+m)
- Space — O(n), excluding the output array.

---

## 6.7 Happy Number — LC 202

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/happy-number/)

### Problem statement

Repeatedly replace a positive number with the sum of the squares of its digits.

If the result eventually becomes `1`, it is a happy number.

### Example

```text
Input: 19

1² + 9² = 82
8² + 2² = 68
6² + 8² = 100
1² + 0² + 0² = 1

Output: true
```

### Approach

Use a HashSet to detect repeated values and prevent an infinite cycle.

### Java solution

```java
import java.util.*;

class Solution {

    public boolean isHappy(int n) {

        HashSet<Integer> seen = new HashSet<>();

        while (n != 1 && !seen.contains(n)) {

            seen.add(n);

            n = getSquareSum(n);
        }

        return n == 1;
    }

    private int getSquareSum(int n) {

        int sum = 0;

        while (n > 0) {

            int digit = n % 10;

            sum += digit * digit;

            n /= 10;
        }

        return sum;
    }
}
```

### Important operations

| Operation | Purpose |
|---|---|
| `n % 10` | Extract last digit |
| `digit * digit` | Calculate square |
| `n /= 10` | Remove last digit |
| `seen.contains(n)` | Detect a cycle |

### Complexity

- Time — O(log n) for digit processing and the bounded subsequent sequence.
- Space — O(1) for Java's fixed-width positive integers.

An alternative solution uses Floyd's cycle detection algorithm.

---

## 6.8 Group Anagrams — LC 49

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/group-anagrams/)

### Problem statement

Group strings containing the same characters with the same frequencies.

```text
Input: ["eat","tea","tan","ate","nat","bat"]

Output:
[
  ["eat","tea","ate"],
  ["tan","nat"],
  ["bat"]
]
```

### Approach

Anagrams produce identical strings after sorting their characters.

| Word | Sorted key |
|---|---|
| eat | aet |
| tea | aet |
| ate | aet |
| tan | ant |
| nat | ant |
| bat | abt |

### Java solution

```java
import java.util.*;

class Solution {

    public List<List<String>> groupAnagrams(
            String[] strs) {

        Map<String, List<String>> map = new HashMap<>();

        for (String word : strs) {

            // Convert string into characters
            char[] chars = word.toCharArray();

            // Generate a common key
            Arrays.sort(chars);

            String key = new String(chars);

            // Create a group if it does not exist
            map.putIfAbsent(key, new ArrayList<>());

            // Add original word to its group
            map.get(key).add(word);
        }

        return new ArrayList<>(map.values());
    }
}
```

### Complexity

For `n` strings of maximum length `k`,

- Time — O(n × k log k)
- Space — O(n × k)

### Further optimization

For lowercase English letters, use a frequency array of size `26` and generate an unambiguous frequency key.

This reduces expected time complexity to O(n × k) for non-empty strings.

---

## 6.9 Top K Frequent Elements — LC 347

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/top-k-frequent-elements/)

### Problem statement

Return the `k` most frequently occurring elements.

```text
Input: nums = [1,1,1,2,2,3]
k = 2

Output: [1,2]
```

### Approach comparison

| Approach | Time |
|---|---|
| Frequency map + sorting | O(n log n) |
| Frequency map + min heap | O(n log(k+1)) |
| Frequency map + bucket sort | O(n) |

### Optimal Java solution using bucket sort

```java
import java.util.*;

class Solution {

    public int[] topKFrequent(int[] nums, int k) {

        Map<Integer, Integer> map = new HashMap<>();

        // Step 1: Count frequencies
        for (int num : nums) {

            map.put(num, map.getOrDefault(num, 0) + 1);
        }

        // Step 2: Create frequency buckets
        List<List<Integer>> buckets = new ArrayList<>();

        for (int i = 0; i <= nums.length; i++) {
            buckets.add(new ArrayList<>());
        }

        // Step 3: Group numbers by frequency
        for (int num : map.keySet()) {

            int frequency = map.get(num);

            buckets.get(frequency).add(num);
        }

        int[] result = new int[k];
        int index = 0;

        // Step 4: Traverse highest frequencies first
        for (int i = nums.length; i >= 1; i--) {

            for (int num : buckets.get(i)) {

                result[index++] = num;

                if (index == k) {
                    return result;
                }
            }
        }

        return result;
    }
}
```

### Dry run

Frequency map,

```text
1 → 3
2 → 2
3 → 1
```

Frequency buckets,

| Bucket index | Elements |
|---:|---|
| 1 | [3] |
| 2 | [2] |
| 3 | [1] |
| 4 | [] |
| 5 | [] |
| 6 | [] |

Traverse from the highest frequency and collect two elements.

**Output:** `[1,2]`

### Complexity

- Time — O(n)
- Space — O(n)

---

## 6.10 Longest Consecutive Sequence — LC 128

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/longest-consecutive-sequence/)

### Problem statement

Find the length of the longest sequence of consecutive integers in an unsorted array.

```text
Input: [100,4,200,1,3,2]
Output: 4
```

The longest sequence is `[1,2,3,4]`.

### Key observation

Start counting only when the previous number does not exist.

```java
!set.contains(num - 1)
```

This prevents recounting the same sequence many times.

### Java solution

```java
import java.util.*;

class Solution {

    public int longestConsecutive(int[] nums) {

        HashSet<Integer> set = new HashSet<>();

        for (int num : nums) {
            set.add(num);
        }

        int longest = 0;

        for (int num : set) {

            // Check whether this starts a sequence
            if (num == Integer.MIN_VALUE ||
                !set.contains(num - 1)) {

                int current = num;
                int count = 1;

                while (current != Integer.MAX_VALUE &&
                       set.contains(current + 1)) {

                    current++;
                    count++;
                }

                longest = Math.max(longest, count);
            }
        }

        return longest;
    }
}
```

### Dry run

| Number | Previous exists? | Action |
|---:|---|---|
| 100 | No | Length 1 |
| 4 | Yes | Skip |
| 200 | No | Length 1 |
| 1 | No | Count 1,2,3,4 |
| 3 | Yes | Skip |
| 2 | Yes | Skip |

### Why is the nested loop O(n)?

Each unique number belongs to one consecutive sequence, and each sequence is expanded once from its starting element.

### Complexity

- Time — O(n)
- Space — O(n)

---

## 6.11 Subarray Sum Equals K — LC 560

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/subarray-sum-equals-k/)

### Problem statement

Find the total number of contiguous subarrays whose sum equals `k`.

```text
Input: nums = [1,1,1], k = 2
Output: 2
```

### Approach comparison

| Approach | Time | Space |
|---|---|---|
| Generate and sum every subarray | O(n³) | O(1) |
| Nested loops with running sum | O(n²) | O(1) |
| Prefix sum + HashMap | O(n) | O(n) |

### Mathematical logic

Suppose the current prefix sum is `sum`.

We need a previously encountered prefix sum such that

\[
sum-previousSum=k
\]

Rearranging,

\[
previousSum=sum-k
\]

### Java solution

```java
import java.util.*;

class Solution {

    public int subarraySum(int[] nums, int k) {

        HashMap<Integer, Integer> map = new HashMap<>();

        // Empty prefix has sum zero
        map.put(0, 1);

        int sum = 0;
        int count = 0;

        for (int num : nums) {

            // Calculate current prefix sum
            sum += num;

            // Required previous prefix sum
            int required = sum - k;

            // Add all matching previous prefixes
            count += map.getOrDefault(required, 0);

            // Store current prefix frequency
            map.put(sum, map.getOrDefault(sum, 0) + 1);
        }

        return count;
    }
}
```

### Dry run

```text
nums = [1,1,1]
k = 2
```

| Number | Prefix sum | Required | Count | HashMap after update |
|---:|---:|---:|---:|---|
| Initial | 0 | — | 0 | {0=1} |
| 1 | 1 | -1 | 0 | {0=1,1=1} |
| 1 | 2 | 0 | 1 | {0=1,1=1,2=1} |
| 1 | 3 | 1 | 2 | {0=1,1=1,2=1,3=1} |

### Why use `map.put(0, 1)`?

It represents the empty prefix before the array begins. This allows the algorithm to count valid subarrays starting at index `0`.

### Complexity

- Time — O(n)
- Space — O(n)

**Important:** This approach also works with negative numbers and zero.

---

## 6.12 Largest Subarray With Zero Sum

**Difficulty:** Medium

### Problem statement

Find the maximum length of a contiguous subarray whose sum equals zero.

```text
Input: [15,-2,2,-8,1,7,10,23]
Output: 5
```

### Explanation

```text
[-2,2,-8,1,7]

Sum = 0
Length = 5
```

### Key observation

If the same prefix sum occurs at two different indices, the subarray between them has a sum of zero.

### Java solution

```java
import java.util.*;

class Solution {

    public int maxLen(int[] nums) {

        Map<Long, Integer> map = new HashMap<>();

        // Prefix sum before index zero
        map.put(0L, -1);

        long sum = 0;
        int maxLength = 0;

        for (int i = 0; i < nums.length; i++) {

            sum += nums[i];

            if (map.containsKey(sum)) {

                int length = i - map.get(sum);

                maxLength = Math.max(maxLength, length);

            } else {

                // Store only the earliest occurrence
                map.put(sum, i);
            }
        }

        return maxLength;
    }
}
```

### Dry run

| Index | Number | Prefix sum | Maximum length |
|---:|---:|---:|---:|
| 0 | 15 | 15 | 0 |
| 1 | -2 | 13 | 0 |
| 2 | 2 | 15 | 2 |
| 3 | -8 | 7 | 2 |
| 4 | 1 | 8 | 2 |
| 5 | 7 | 15 | 5 |
| 6 | 10 | 25 | 5 |
| 7 | 23 | 48 | 5 |

### Why store the earliest index?

The earliest occurrence produces the longest possible distance when the prefix sum appears again.

### Complexity

- Time — O(n)
- Space — O(n)

---

## 6.13 Subarray XOR Equal to K

**Difficulty:** Medium

### Problem statement

Count the contiguous subarrays whose bitwise XOR equals `k`.

```text
Input: nums = [4,2,2,6,4]
k = 6

Output: 4
```

### Important XOR properties

```text
a ^ a = 0
a ^ 0 = a
a ^ b = b ^ a
```

### Mathematical logic

If the current prefix XOR is `xor`, the required previous prefix XOR is

\[
required=xor\oplus k
\]

### Java solution

```java
import java.util.*;

class Solution {

    public long subarrayXor(int[] nums, int k) {

        Map<Integer, Integer> map = new HashMap<>();

        map.put(0, 1);

        int xor = 0;
        long count = 0;

        for (int num : nums) {

            // Current prefix XOR
            xor ^= num;

            // Required previous XOR
            int required = xor ^ k;

            count += map.getOrDefault(required, 0);

            map.put(xor, map.getOrDefault(xor, 0) + 1);
        }

        return count;
    }
}
```

### Dry run

| Number | Prefix XOR | Required XOR | Total count |
|---:|---:|---:|---:|
| 4 | 4 | 2 | 0 |
| 2 | 6 | 0 | 1 |
| 2 | 4 | 2 | 1 |
| 6 | 2 | 4 | 3 |
| 4 | 6 | 0 | 4 |

### Complexity

- Time — O(n)
- Space — O(n)

### Important hashing patterns to remember

| Problem type | What to store |
|---|---|
| Duplicate detection | HashSet |
| Frequency counting | Value → Frequency |
| Two Sum | Value → Index |
| Group Anagrams | Character signature → Words |
| Count subarrays with sum K | Prefix sum → Frequency |
| Longest zero-sum subarray | Prefix sum → Earliest index |
| Count subarrays with XOR K | Prefix XOR → Frequency |
| Longest consecutive sequence | Unique elements |
