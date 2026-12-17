---
{
  "schemaVersion": 1,
  "id": "java-placement-computer-science-fundamentals-operating--cpu-scheduling-c6b1528a2d",
  "slug": "cpu-scheduling",
  "title": "CPU scheduling",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19609,
  "sourceEndLine": 19620,
  "sourceHeading": "CPU scheduling"
}
---
### 3. CPU scheduling


| Algorithm | Working principle |
| --- | --- |
| FCFS | Executes in arrival order |
| SJF | Selects shortest available job |
| SRTF | Preemptive shortest remaining time |
| Round Robin | Uses time quantum |
| Priority Scheduling | Executes according to priority |
| Multilevel Queue | Separates processes into different queues |


### Important calculations:

- Turnaround time = Completion time − Arrival time.
- Waiting time = Turnaround time − CPU burst time, for simple single-burst problems.
- Response time = First execution time − Arrival time.
