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
  "sourceHeading": "Top K Frequent Elements — LC 347",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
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


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return k most frequent values; assume 1<=k<=number of distinct values.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort all distinct values by frequency: O(d log d) after counting.

**Chosen approach and correctness:** Count occurrences, then maintain a min-heap of at most k candidates ordered by frequency. Removing the least frequent when the heap grows discards a value that cannot improve the chosen top k.

## Complete Java solution

Save as `Main.java`, then run `javac Main.java` and `java Main`. For LeetCode, copy the named method/class into its supplied skeleton; the judge supplies ListNode/TreeNode/Node where relevant. Remove the console fixture and unused helpers there.

```java
import java.util.*;

public class Main {

static class ListNode {
    int val; ListNode next;
    ListNode(int value) { val = value; }
    ListNode(int value, ListNode next) { val = value; this.next = next; }
}
static ListNode list(int... values) {
    ListNode dummy = new ListNode(0), tail = dummy;
    for (int value : values) { tail.next = new ListNode(value); tail = tail.next; }
    return dummy.next;
}
static String show(ListNode node) {
    List<Integer> values = new ArrayList<>();
    for (; node != null; node = node.next) values.add(node.val);
    return values.toString();
}
static class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int value) { val = value; }
}
static class Node {
    int val; Node next, random;
    Node(int value) { val = value; }
}

static int[] topKFrequent(int[] a,int k){Map<Integer,Integer> count=new HashMap<>();for(int x:a)count.merge(x,1,Integer::sum);if(k<1||k>count.size())throw new IllegalArgumentException();PriorityQueue<Integer> heap=new PriorityQueue<>((x,y)->{int c=Integer.compare(count.get(x),count.get(y));return c!=0?c:Integer.compare(y,x);});for(int x:count.keySet()){heap.add(x);if(heap.size()>k)heap.remove();}int[] out=new int[k];for(int i=0;i<k;i++)out[i]=heap.remove();Arrays.sort(out);return out;}
public static void main(String[] args) {
System.out.println(Arrays.toString(topKFrequent(new int[]{4,4,4,2,2,9},2)));
}
}
```

## Expected output

```text
[2, 4]
```

## Code explanation and dry run

Counts4:3,2:2,9:1. Retain frequencies3 and2; return values2,4.

Count occurrences, then maintain a min-heap of at most k candidates ordered by frequency. Removing the least frequent when the heap grows discards a value that cannot improve the chosen top k.

## Time and space complexity

Expected O(n+d log k+k log k) time including deterministic output sorting; O(d+k) space for d distinct values.

## Edge cases and common mistakes

Result order is not part of LC correctness. Equal-frequency cutoff ties use the smaller value here; LC guarantees a unique set.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
