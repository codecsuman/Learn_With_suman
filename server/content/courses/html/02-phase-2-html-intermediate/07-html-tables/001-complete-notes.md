---
{
  "schemaVersion": 1,
  "id": "html-phase-2-intermediate-html-tables-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 7: HTML Tables — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 2", "Chapter 7", "Tables"],
  "role": "lesson",
  "topicGroup": "Chapter 7: HTML Tables",
  "difficulty": "beginner",
  "estimatedMinutes": 11
}
---
## 7.1 What is an HTML Table?

An HTML table organizes structured data into rows and columns.

```html
<table>
    <tr>
        <th>Name</th>
        <th>Course</th>
        <th>Marks</th>
    </tr>
    <tr>
        <td>Rahul</td>
        <td>HTML</td>
        <td>90</td>
    </tr>
    <tr>
        <td>Suman</td>
        <td>JavaScript</td>
        <td>95</td>
    </tr>
</table>
```

Browser output:

| Name | Course | Marks |
| --- | --- | --- |
| Rahul | HTML | 90 |
| Suman | JavaScript | 95 |

Use tables for **tabular data**, not for page layout. Use CSS Grid or Flexbox for layout.

## 7.2 Table Elements

| Element | Description |
| --- | --- |
| `<table>` | Defines a table |
| `<tr>` | Defines a row |
| `<th>` | Defines a header cell |
| `<td>` | Defines a data cell |
| `<thead>` | Groups header rows |
| `<tbody>` | Groups body rows |
| `<tfoot>` | Groups footer rows |
| `<caption>` | Provides a table caption |
| `<colgroup>` | Groups columns |
| `<col>` | Represents column properties |

## 7.3 Professional Table Structure

```html
<table>
    <caption>Employee Salary Report</caption>

    <thead>
        <tr>
            <th scope="col">Employee</th>
            <th scope="col">Salary</th>
        </tr>
    </thead>

    <tbody>
        <tr>
            <td>Rahul</td>
            <td>30000</td>
        </tr>
        <tr>
            <td>Amit</td>
            <td>40000</td>
        </tr>
    </tbody>

    <tfoot>
        <tr>
            <th scope="row">Total</th>
            <td>70000</td>
        </tr>
    </tfoot>
</table>
```

### Why use `thead`, `tbody` and `tfoot`?

- They clearly separate header, data and summary sections.
- They help screen readers and assistive technologies navigate the table.
- They allow CSS and JavaScript to target sections cleanly.

## 7.4 Colspan and Rowspan

`colspan` merges a cell across multiple **columns**. `rowspan` extends a cell across multiple **rows**.

### Colspan example

```html
<table>
    <tr>
        <th colspan="2">Student Details</th>
    </tr>
    <tr>
        <th>Name</th>
        <th>Course</th>
    </tr>
    <tr>
        <td>Suman</td>
        <td>HTML</td>
    </tr>
</table>
```

### Rowspan example

```html
<table>
    <tr>
        <th rowspan="3">Frontend</th>
        <td>HTML</td>
        <td>Beginner</td>
    </tr>
    <tr>
        <td>CSS</td>
        <td>Intermediate</td>
    </tr>
    <tr>
        <td>JavaScript</td>
        <td>Advanced</td>
    </tr>
</table>
```

> **Tip:** Keep merged cells simple. Overly complex spans make tables hard to read and difficult for screen readers to navigate.

## 7.5 Accessible Tables

- Use a `<caption>` to describe the table's purpose.
- Use `<th>` for header cells, not just bold `<td>`.
- Add `scope="col"` for column headers and `scope="row"` for row headers.
- For complex tables, associate data cells with headers using `id` and `headers`.
- Do not use tables for page layout.
- Keep table content in source order so reading order stays logical.

Example with `id` and `headers`:

```html
<table>
    <caption>Course Results</caption>
    <thead>
        <tr>
            <th id="student" scope="col">Student</th>
            <th id="marks" scope="col">Marks</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th id="suman" scope="row">Suman</th>
            <td headers="suman marks">95</td>
        </tr>
    </tbody>
</table>
```

## Real-World Data Tables

Good real-world tables often include:

- A descriptive caption
- Header rows with `scope`
- Footer totals using `tfoot`
- Right-aligned numeric data
- Responsive wrappers for horizontal scrolling on small screens

```html
<div class="table-wrapper">
    <table>
        <caption>Monthly Sales</caption>
        <thead>
            <tr>
                <th scope="col">Month</th>
                <th scope="col">Sales</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <th scope="row">January</th>
                <td>₹50,000</td>
            </tr>
            <tr>
                <th scope="row">February</th>
                <td>₹65,000</td>
            </tr>
        </tbody>
    </table>
</div>
```

```css
.table-wrapper {
    overflow-x: auto;
}

table {
    border-collapse: collapse;
    width: 100%;
}

th, td {
    border: 1px solid #ccc;
    padding: 8px 12px;
    text-align: left;
}
```

## Key Points to Remember

- Tables are for data, not layout.
- Use `<thead>`, `<tbody>`, `<tfoot>` and `<caption>` for professional structure.
- `colspan` merges columns; `rowspan` merges rows.
- Use `<th>` with `scope` for accessible headers.

## Common Mistakes

- Using tables to build page layouts.
- Using `<td><strong>Name</strong></td>` instead of `<th>Name</th>`.
- Forgetting the `<caption>`.
- Creating overly complex rowspan/colspan grids without accessibility associations.
- Missing `headers`/`id` associations on complex tables.

## Practice Tasks

1. Build a student marksheet with a caption, header row and total footer.
2. Build a course timetable that uses `rowspan` for a subject spanning multiple periods.
3. Create an accessible results table using `scope="col"` and `scope="row"`.
4. Add a responsive wrapper around a wide table.

## Interview Questions

1. **What is the difference between `<th>` and `<td>`?** — `<th>` is a header cell with semantic meaning; `<td>` is a data cell.
2. **What does `colspan` do?** — It makes a cell span multiple columns.
3. **Why use `<caption>`?** — It provides an accessible name/description for the table.
4. **Why should tables not be used for page layout?** — Layout tables harm accessibility, responsiveness and maintainability; CSS Grid/Flexbox are the right tools.
5. **What is the purpose of `scope`?** — It tells assistive technologies whether a header applies to a column or row.

## Quick Revision Checklist

- [ ] I can build a basic table with rows and cells.
- [ ] I can structure a table with `caption`, `thead`, `tbody` and `tfoot`.
- [ ] I can use `colspan` and `rowspan` correctly.
- [ ] I can make tables accessible with `th`, `scope` and `headers`.
- [ ] I know not to use tables for page layout.
