# Modules 5–7 — Placement Revision Sheet

## 1. Binary Search revision

| No. | Problem | LC | Difficulty | Optimal technique |
|---:|---|---:|---|---|
| 1 | Binary Search | 704 | Easy | Standard Binary Search |
| 2 | Search Insert Position | 35 | Easy | Lower bound |
| 3 | Lower and Upper Bound | — | Fundamental | Boundary search |
| 4 | First and Last Occurrence | 34 | Medium | Two binary searches |
| 5 | Sqrt(x) | 69 | Easy | Binary Search on Answer |
| 6 | Search Rotated Array | 33 | Medium | Identify sorted half |
| 7 | Minimum in Rotated Array | 153 | Medium | Compare with right |
| 8 | Single Element | 540 | Medium | Index parity |
| 9 | Find Peak | 162 | Medium | Slope search |
| 10 | Koko Eating Bananas | 875 | Medium | Minimum valid speed |
| 11 | Ship Packages | 1011 | Medium | Minimum capacity |
| 12 | Aggressive Cows | — | Medium | Maximum valid distance |
| 13 | Allocate Pages | — | Medium | Minimize maximum |
| 14 | Split Array | 410 | Hard | Greedy feasibility |
| 15 | Median of Sorted Arrays | 4 | Hard | Partition search |

## 2. Hashing revision

| No. | Problem | LC | Difficulty | Optimal technique |
|---:|---|---:|---|---|
| 1 | Frequency Counting | — | Fundamental | HashMap |
| 2 | HashMap and HashSet | — | Fundamental | Hash table |
| 3 | Contains Duplicate | 217 | Easy | HashSet |
| 4 | Two Sum | 1 | Easy | Complement lookup |
| 5 | Intersection | 349 | Easy | HashSet |
| 6 | Happy Number | 202 | Easy | Cycle detection |
| 7 | Group Anagrams | 49 | Medium | Character signature |
| 8 | Top K Frequent | 347 | Medium | Bucket sort |
| 9 | Longest Consecutive | 128 | Medium | Sequence starting point |
| 10 | Subarray Sum K | 560 | Medium | Prefix sum frequency |
| 11 | Largest Zero Sum Subarray | — | Medium | Earliest prefix index |
| 12 | Subarray XOR K | — | Medium | Prefix XOR frequency |

## 3. Two Pointers revision

| No. | Problem | LC | Difficulty | Time |
|---:|---|---:|---|---|
| 1 | Valid Palindrome | 125 | Easy | O(n) |
| 2 | Move Zeroes | 283 | Easy | O(n) |
| 3 | Two Sum II | 167 | Medium | O(n) |
| 4 | Remove Element | 27 | Easy | O(n) |
| 5 | Sorted Squares | 977 | Easy | O(n) |
| 6 | Container With Most Water | 11 | Medium | O(n) |
| 7 | 3Sum | 15 | Medium | O(n²) |
| 8 | 4Sum | 18 | Medium | O(n³) |
| 9 | Trapping Rain Water | 42 | Hard | O(n) |

---

# Important Interview Questions

## Binary Search

1. Why is Binary Search O(log n)?
2. Why does standard Binary Search require sorted data?
3. Why use `left + (right - left) / 2`?
4. What is the difference between lower bound and upper bound?
5. When should we use `left < right` and `left <= right`?
6. When should we use `right = mid` instead of `right = mid - 1`?
7. What is Binary Search on Answer?
8. What is a monotonic condition?
9. How do you prevent infinite loops in Binary Search?
10. How do you handle duplicate elements in rotated arrays?

## Hashing

1. How does HashMap work internally?
2. What is a hash collision?
3. What is a load factor?
4. How does HashMap resizing work?
5. How does HashSet prevent duplicates?
6. What is the relationship between `equals()` and `hashCode()`?
7. Why is HashMap lookup O(1) on average?
8. What is the difference between HashMap and TreeMap?
9. Why initialize a prefix frequency map with `{0=1}`?
10. When should you store frequencies instead of indices?

## Two Pointers

1. What is the Two Pointers technique?
2. What is the difference between Two Pointers and Sliding Window?
3. When does Two Pointers require a sorted array?
4. How can Two Pointers reduce O(n²) to O(n)?
5. Why do we move the shorter line in Container With Most Water?
6. How do we eliminate duplicate triplets in 3Sum?
7. Why does 4Sum require long arithmetic?
8. How does Trapping Rain Water work in constant auxiliary space?
9. What is the difference between slow and fast pointers?
10. How do you determine which pointer to move?

---

## Final learning checklist

| Module | Syllabus topics | Status |
|---|---:|---|
| Module 5 — Binary Search | 15 | ☐ |
| Module 6 — Hashing | 12 | ☐ |
| Module 7 — Two Pointers | 9 | ☐ |
| **Total** | **36** | **☐** |

For each coding problem, complete the following before marking it as finished.

- [ ] Understand the problem statement.
- [ ] Identify the brute-force approach.
- [ ] Understand the optimization.
- [ ] Write the Java solution independently.
- [ ] Explain every important line of code.
- [ ] Perform a manual dry run.
- [ ] Calculate time and space complexity.
- [ ] Test boundary and edge cases.
- [ ] Submit the solution on the practice platform.
- [ ] Solve it again without referring to the previous solution.
