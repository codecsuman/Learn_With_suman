---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-frontend-development-projects-project-10-admin-dashboard",
  "slug": "project-10-admin-dashboard",
  "title": "Project 10: Admin Dashboard",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 8",
    "Chapter 33",
    "Project"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 33: Frontend Development Projects",
  "difficulty": "beginner",
  "estimatedMinutes": 45
}
---
## 33.10 Admin Dashboard

[SaaS Dashboard UI Design | Modern Analytics Admin Panel by Omnix Studio on Dribbble](https://images.openai.com/static-rsc-4/IxDEPgrTu4ldomzFXwx27JeCAR1BN3lWMyIvnL4Mv7AZNlwt06jUtP1YK9g3H1QwZg-g46UBVy-ka_h_iJrsmgAxpU7OVe0as1q3rnOy4CUzO7JYzjuFCRr5klrKRFoB83BiVkLpkpAC1mQrKcbIfDQebaRVVYvErkM2vR29wAw?purpose=inline)

[General User Management Dashboard by Quadiz on Dribbble](https://images.openai.com/static-rsc-4/HJSH-DpEKOSmhsTpmOJvTMxly2STX59zN_jltJ-zde7UhunDizIexHvhMSpW4cyioItNFn0mpBiwwiHcZZngviEBbXeNJ7Rhog-F9bItxAmoynW8X6b4ORoQNhU9r5pw9uA8yVPtkMXnIK7GSnazcUIy71PbGOm_wm4XX69ulcw?purpose=inline)

[Panelify - Launch SaaS Dashboards Faster](https://images.openai.com/static-rsc-4/HJgY1GG6gDHZ5aFOf_RGkDR2Ty9fka_DDhdVOqmfNWqWEGdAcMRvkJvGedZajq0-viTVqA8aAS2XMkSml1dbxOM18rO_F73q9IAHXG_1mCE6qqlkCCTHRQwrBtmYcPpIv2EV1QXgCxyullTssDsvbwn-nWsL1NmhLDrb-FSTP2A?purpose=inline)

10

### Dashboard components

| Component        | Function                          |
| ---------------- | ---------------------------------## Admin overview

### Example dashboard

## Admin overview

Sample data

Total users

# 2,480

Active courses

# 36

Completed lessons

# 8,620

New registrations

# 148

**Monthly registrations**

04080120160JanFebMarAprMayJun

### Data aggregation

```javascript
const activeUsers = users.filter(
    user => user.isActive
).length;

const completedLessons = lessons.filter(
    lesson => lesson.completed
).length;

const totalCourses = courses.length;
```

This type of dashboard is particularly relevant to your Learn With Suman application, including its course management, user administration and learning progress features.

# Chapter 34: API-Based JavaScript Projects

## Build guide

Summarize and filter administrative records. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "users": 120,
  "orders": [
    {
      "id": 1,
      "status": "paid",
      "total": 500
    },
    {
      "id": 2,
      "status": "pending",
      "total": 200
    }
  ]
}
```

### Implementation steps

1. Create the page structure and render the sample records.
2. Keep application state separate from rendering and event handlers.
3. Implement the main workflow described above using small functions.
4. Add validation plus loading, empty, success and error states where applicable.
5. Connect persistence or API requests, keeping the sample data available for isolated practice.
6. Check the acceptance example below and document how to run the project.

### Acceptance example

Show two orders and paid revenue of 500.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
