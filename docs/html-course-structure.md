# HTML course structure

The HTML course is a standalone file-backed course under `server/content/courses/html/` with permanent ID `file:html`. It is auto-discovered by the content registry and appears on `/` and `/courses` alongside the Java course. No Java files were modified.

## Inventory

| Item | Value |
| --- | --- |
| Course ID | `file:html` |
| Course slug | `html` |
| Title | Complete HTML: Beginner to Advanced |
| Topic family | `html` (sky palette) |
| Parts | 5 phases |
| Modules | 20 (18 chapters, 1 Start Here guide, 1 practical projects module) |
| Published learning articles | 26 (3 guide lessons, 18 chapter notes, 5 project guides) |
| Reference articles | 0 |
| Status | All published, 0 pending |

## Phases and modules

| Phase | Module title | Module ID | Type | Colour | Lessons |
| --- | --- | --- | --- | --- | --- |
| 1 | Start Here: Study Plan & Resources | `html-phase-1-fundamentals-course-guide` | roadmap | sky | 3 |
| 1 | Chapter 1: Introduction to HTML | `html-phase-1-fundamentals-introduction-to-html` | notes | orange | 1 |
| 1 | Chapter 2: HTML Document Structure | `html-phase-1-fundamentals-html-document-structure` | notes | violet | 1 |
| 1 | Chapter 3: HTML Text Elements | `html-phase-1-fundamentals-html-text-elements` | notes | blue | 1 |
| 1 | Chapter 4: HTML Links and Navigation | `html-phase-1-fundamentals-html-links-and-navigation` | notes | fuchsia | 1 |
| 1 | Chapter 5: HTML Lists | `html-phase-1-fundamentals-html-lists` | notes | cyan | 1 |
| 2 | Chapter 6: HTML Images | `html-phase-2-intermediate-html-images` | notes | rose | 1 |
| 2 | Chapter 7: HTML Tables | `html-phase-2-intermediate-html-tables` | notes | gold | 1 |
| 2 | Chapter 8: HTML Forms | `html-phase-2-intermediate-html-forms` | notes | emerald | 1 |
| 2 | Chapter 9: HTML Semantic Elements | `html-phase-2-intermediate-html-semantic-elements` | notes | indigo | 1 |
| 2 | Chapter 10: HTML Multimedia | `html-phase-2-intermediate-html-multimedia` | notes | lime | 1 |
| 3 | Chapter 11: HTML Attributes | `html-phase-3-advanced-html-attributes` | notes | sky | 1 |
| 3 | Chapter 12: HTML Accessibility (A11Y) | `html-phase-3-advanced-html-accessibility` | notes | orange | 1 |
| 3 | Chapter 13: HTML SEO Optimization | `html-phase-3-advanced-html-seo-optimization` | notes | violet | 1 |
| 3 | Chapter 14: HTML Head Elements | `html-phase-3-advanced-html-head-elements` | notes | blue | 1 |
| 3 | Chapter 15: HTML Graphics and Advanced Elements | `html-phase-3-advanced-html-graphics-and-advanced-elements` | notes | fuchsia | 1 |
| 4 | Chapter 16: HTML Best Practices | `html-phase-4-professional-html-best-practices` | notes | cyan | 1 |
| 4 | Chapter 17: HTML Validation and Debugging | `html-phase-4-professional-html-validation-and-debugging` | notes | rose | 1 |
| 4 | Chapter 18: HTML with Other Technologies | `html-phase-4-professional-html-with-other-technologies` | notes | gold | 1 |
| 5 | Practical HTML Projects | `html-phase-5-projects-practical-html-projects` | notes | emerald | 5 |

All part IDs follow `html-phase-1-fundamentals`, `html-phase-2-intermediate`, `html-phase-3-advanced`, `html-phase-4-professional` and `html-phase-5-projects`.

## Guide lessons

Module `html-phase-1-fundamentals-course-guide` contains:

1. `Course Roadmap & 20-Day Study Plan` (`course-roadmap-and-20-day-study-plan`)
2. `Recommended HTML Learning Resources` (`recommended-learning-resources`)
3. `What to Learn After HTML` (`what-to-learn-after-html`)

These cover the 20-day study plan, progress tracker, trusted references and the post-HTML MERN roadmap from the supplied syllabus.

## Chapter notes

Each chapter module contains one article with slug `complete-notes` and ID `<module-id>-complete-notes`. Each article includes:

- All numbered syllabus topics for the chapter, with the original examples, tables and outputs
- Added sections for key points, common mistakes, practice tasks, interview questions and a quick revision checklist
- HTML, CSS, JavaScript or plaintext fenced code blocks, which render with the course syntax highlighter

`TopicGroup` is set to the chapter title, `role` is `lesson`, and each article has a `difficulty` and `estimatedMinutes`.

## Practical projects

Module `html-phase-5-projects-practical-html-projects` contains five project guides:

| Order | Title | Slug |
| --- | --- | --- |
| 1 | Project 1: Personal Portfolio Website | `project-1-personal-portfolio-website` |
| 2 | Project 2: Student Registration Form | `project-2-student-registration-form` |
| 3 | Project 3: Employee Management Page | `project-3-employee-management-page` |
| 4 | Project 4: Restaurant Website | `project-4-restaurant-website` |
| 5 | Project 5: E-commerce Website Structure | `project-5-e-commerce-website-structure` |

Each project article covers its objective, required sections/pages, folder structure, HTML concepts practised, sample markup, accessibility/SEO checklist, validation checklist and deliverables.

## Topic and colour support

The HTML course extends the shared content/theme contract:

- `server/src/content/contentSchema.js`: `html` added to `TOPIC_VALUES`
- `client/src/config/topics.js`: `html` topic using the `FileCode2` icon and sky family
- `client/src/styles/tokens.css`: `--topic-html`, `--topic-html-soft`, `--topic-html-line` aliases to `--module-sky*`
- `client/src/styles/learning/topics.css`: `[data-topic='html']` context mapping

Module colours cycle through the 12-colour palette so phases and chapters are visually distinct in the syllabus and reader.

## Verification

- `server/tests/htmlCourse.test.js` checks the 5-part, 20-module, 26-article hierarchy, publication status, IDs/order, tracker totals and sanitized rendering of tables and code blocks.
- Java-specific count tests were scoped to `courses/java/` so adding HTML does not change Java's expected 6 parts, 61 modules and 1204 learning articles.
- Run `npm.cmd --prefix server run content:validate` after edits. Expected current total: **1519 entities / 0 errors** (137 JSON containers + 1382 Markdown files: 1270 published learning articles, 112 Java reference excerpts and 0 pending CSS lessons; all 8 CSS phases are now published).
