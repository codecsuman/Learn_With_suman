---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-job-sequencing-8c17520c3d",
  "slug": "job-sequencing",
  "title": "Job sequencing",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 13887,
  "sourceEndLine": 13896,
  "sourceHeading": "Job Sequencing"
}
---
### 16.5 Job Sequencing


### For unit-duration jobs with deadlines and profits:


### 1. Sort jobs by profit descending.


### 2. Place each job in the latest available slot on or before its deadline.


### 3. Skip jobs with no available slots.

Arrays.sort(jobs,
    (a,b) -&gt; Integer.compare(b[2], a[2]));
Represent each job as [id,deadline,profit]. Use a boolean slot array, limiting usable slots to at most the number of jobs. Skip nonpositive-profit jobs if scheduling is optional.

A naive search for available slots costs O(n²) worst case; DSU can improve the slot-location process.
