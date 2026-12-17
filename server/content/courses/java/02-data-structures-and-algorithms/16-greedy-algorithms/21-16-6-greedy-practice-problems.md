---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-16-6-greedy-practice-problems",
  "slug": "16-6-greedy-practice-problems",
  "title": "16.6 Greedy Practice Problems",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Greedy Algorithms",
  "difficulty": "intermediate"
}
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
