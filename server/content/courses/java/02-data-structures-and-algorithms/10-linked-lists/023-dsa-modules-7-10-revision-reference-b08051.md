---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-dsa-modules-7-10-revision-reference-b080511dca",
  "slug": "dsa-modules-7-10-revision-reference",
  "title": "DSA modules 7-10 revision reference",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "reference",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 11160,
  "sourceEndLine": 11293,
  "sourceHeading": "DSA modules 7-10 revision reference"
}
---
Combined Modules 7–10 — Important DSA Patterns

| Pattern | Key idea | Must-practice problems |
| --- | --- | --- |
| Opposite-direction pointers | Move inward based on comparison | Two Sum II, 3Sum |
| Read-write pointers | Separate scanning from writing | Move Zeroes, Remove Element |
| Fixed sliding window | Add incoming, remove outgoing | Maximum Average Subarray |
| Variable sliding window | Expand and shrink by condition | Minimum Size Subarray Sum |
| Frequency-based window | Maintain character counts | Minimum Window Substring |
| Monotonic deque | Remove unnecessary smaller elements | Sliding Window Maximum |
| Prefix sum | Reuse accumulated sums | Range Sum Query |
| Prefix sum + HashMap | Search previous prefix values | Subarray Sum Equals K |
| Prefix remainder | Compare modulo results | Continuous Subarray Sum |
| Difference array | Apply range updates at boundaries | Range Addition |
| Fast-slow pointers | Different pointer speeds | Linked List Cycle |
| Dummy node | Simplify head manipulation | Remove Nth Node, Merge Two Lists |
| Linked list reversal | Save next, reverse link, advance | Reverse Linked List |
| Split, reverse and merge | Combine multiple linked-list techniques | Reorder List |
| Heap + linked list | Select smallest current node | Merge k Sorted Lists |

Additional LeetCode Practice Questions
These are supplementary problems beyond your original syllabus.
Two Pointers

| LeetCode | Problem | Difficulty |
| --- | --- | --- |
| LC 392 | Is Subsequence | Easy |
| LC 680 | Valid Palindrome II | Easy |
| LC 844 | Backspace String Compare | Easy |
| LC 16 | 3Sum Closest | Medium |
| LC 18 | 4Sum | Medium |
| LC 881 | Boats to Save People | Medium |
| LC 11 | Container With Most Water | Medium |

Sliding Window

| LeetCode | Problem | Difficulty |
| --- | --- | --- |
| LC 1456 | Maximum Number of Vowels in a Substring | Medium |
| LC 1208 | Get Equal Substrings Within Budget | Medium |
| LC 1658 | Minimum Operations to Reduce X to Zero | Medium |
| LC 713 | Subarray Product Less Than K | Medium |
| LC 1358 | Number of Substrings Containing All Three Characters | Medium |
| LC 992 | Subarrays with K Different Integers | Hard |
| LC 862 | Shortest Subarray with Sum at Least K | Hard |

Prefix Sum

| LeetCode | Problem | Difficulty |
| --- | --- | --- |
| LC 1732 | Find the Highest Altitude | Easy |
| LC 1588 | Sum of All Odd Length Subarrays | Easy |
| LC 930 | Binary Subarrays With Sum | Medium |
| LC 1248 | Count Number of Nice Subarrays | Medium |
| LC 974 | Subarray Sums Divisible by K | Medium |
| LC 1094 | Car Pooling | Medium |
| LC 1109 | Corporate Flight Bookings | Medium |
| LC 304 | Range Sum Query 2D - Immutable | Medium |

Linked Lists

| LeetCode | Problem | Difficulty |
| --- | --- | --- |
| LC 83 | Remove Duplicates from Sorted List | Easy |
| LC 203 | Remove Linked List Elements | Easy |
| LC 237 | Delete Node in a Linked List | Medium |
| LC 24 | Swap Nodes in Pairs | Medium |
| LC 92 | Reverse Linked List II | Medium |
| LC 82 | Remove Duplicates from Sorted List II | Medium |
| LC 86 | Partition List | Medium |
| LC 146 | LRU Cache | Medium |
| LC 707 | Design Linked List | Medium |
| LC 430 | Flatten a Multilevel Doubly Linked List | Medium |
| LC 148 | Sort List | Medium |

Top 30 Placement Interview Questions and Answers

| Question | Answer |
| --- | --- |
| What is the two-pointer technique? | Using two positions to process data efficiently. |
| When should we use opposite-direction pointers? | When comparing boundaries or searching pairs in sorted data. |
| What is a sliding window? | A moving contiguous range of elements. |
| What is the difference between fixed and variable windows? | Fixed windows have constant size; variable windows change size based on conditions. |
| Why do sliding-window algorithms often run in O(n)? | Each pointer advances at most n times. |
| What is the formula for window length? | right - left + 1 |
| Can sliding window handle negative values? | Some window problems can, but ordinary sum-based expand/shrink logic may fail. |
| Why use a deque for Sliding Window Maximum? | It maintains candidate maxima and supports removal at both ends. |
| What is prefix sum? | Accumulated sum from the beginning of an array. |
| What is the range sum formula? | prefix[r+1] - prefix[l] |
| Why initialize prefix frequency with (0,1)? | To include subarrays beginning at index zero. |
| Why preserve the earliest prefix index? | To maximize the length of a matching subarray. |
| What is a difference array? | A structure that represents range updates using boundary changes. |
| What is a linked list? | Nodes connected through references. |
| Why is indexed access O(n) in a linked list? | Nodes must be traversed sequentially. |
| What is a dummy node? | A temporary node used to simplify head-related operations. |
| Can we reverse a linked list in constant auxiliary space? | Yes, using iterative reference reversal. |
| What is Floyd&#x27;s algorithm? | Cycle detection using fast and slow pointers. |
| How do we find the middle node? | Advance slow by one and fast by two. |
| How do we detect an intersection? | Compare node references rather than values. |
| Why save next before reversing a link? | To avoid losing the remaining chain. |
| What is a singly linked list? | Each node has a next reference. |
| What is a doubly linked list? | Each node has both previous and next references. |
| What is a circular linked list? | The tail links back to the head. |
| How do we find the nth node from the end? | Maintain an n-node gap between two pointers. |
| How do we sort a linked list efficiently? | Merge sort. |
| What is a deep copy of a linked list? | New nodes with copied internal relationships. |
| How do we reorder a list? | Find middle, reverse second half, then interleave. |
| How do we efficiently merge k sorted lists? | PriorityQueue or divide and conquer. |
| When is a doubly linked list particularly useful? | When bidirectional traversal and known-node deletion are required. |

Interactive Placement MCQ Test
Module 7
1/20Score: 0/20
Which approach solves Two Sum II in O(n) time and O(1) space?
A.HashMapB.Two pointersC.Merge sortD.Nested loopsPreviousNext question
Modules 7–10 — Progress Tracker
Only mark a question complete when you can explain its approach, write the solution independently and calculate its complexity.
Overall module progress0%
0/50 topics
Module 7 — Two Pointers
0/9
Module 8 — Sliding Window
0/12
Module 9 — Prefix Sum
0/9
Module 10 — Linked Lists
0/20
Module 7Module 8Module 9Module 10
Two Pointers
- [ ] LC 125 — Valid Palindrome
- [ ] LC 283 — Move Zeroes
- [ ] LC 167 — Two Sum II
- [ ] LC 27 — Remove Element
- [ ] LC 977 — Squares of a Sorted Array
- [ ] LC 11 — Container With Most Water
- [ ] LC 15 — 3Sum
- [ ] LC 18 — 4Sum
- [ ] LC 42 — Trapping Rain Water
Mark module completeReset all
Final Coverage Summary
9
Two Pointers problems
12
Sliding Window topics
9
Prefix Sum topics
20
Linked List topics
Total coverage: All 50 requested topics, including Java solutions, complexity analysis, interactive dry runs, supplementary practice problems, 30 interview questions and 20 MCQs.

The solutions are presented independently, so repeated method names represent alternative approaches or separate LeetCode submissions. Where a problem was already covered in an earlier module, I&#x27;ve explained it again from the perspective of its relevant DSA pattern.
