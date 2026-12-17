# Authoring courses in VS Code

**Current Java workflow:** the six-part, 61-module skeleton under `server/content/courses/java/` is populated. The bulk import supplied 844 Markdown files (Exception Handling onward, references and practice prompts). Java Fundamentals was then supplied separately and is now complete: the 10-topic roadmap plus a module-wide practice article are all published under `01-core-java/01-java-fundamentals/`. Core Java Modules 2 and 3 were supplied next: Control Flow and Basic Java Programming Questions now have 27 published lessons each under `02-control-flow/` and `03-basic-java-programming-questions/`. Core Java Module 4 Pattern Programming was then supplied with 22 published lessons under `04-pattern-programming/`, followed by Module 5 Methods with 14 published lessons under `05-methods/` and Module 6 Object-Oriented Programming with 26 published lessons under `06-object-oriented-programming/`. Core Java Modules 7–12 were supplied next: Module 7 Strings adds 11 published lessons under `07-strings/`, and Modules 8–12 add 14, 27, 15, 17 and 21 published supplement lessons alongside their preserved bulk-import files. See [the module mapping](java-course-structure.md) and [answer integration rules](adding-learning-answers.md). The article generator creates pending articles with an empty body; skill/part/module generators create drafts. Other entity generators still create drafts.

Run commands from the repository root. On Windows PowerShell where npm.ps1 is blocked, use `npm.cmd` instead of `npm`.

```powershell
npm.cmd run content:create-skill -- --id my-course --title "My Course"
npm.cmd run content:create-part -- --skill my-course --id core --title "Core"
npm.cmd run content:create-module -- --part core --id fundamentals --title "Fundamentals"
npm.cmd run content:create-article -- --module fundamentals --id my-topic --title "My Topic"
npm.cmd run content:validate
npm.cmd run content:report
```

Existing files are never overwritten. Generated IDs include a short UUID unless you explicitly supply `--id`; parent arguments accept the parent slug or its metadata ID. Keep IDs permanent. Use unique parent slugs to avoid ambiguity. Keep folder paths unchanged when generating new children from a particular parent.

Generators write JSON configuration and JSON front matter between `---` delimiters. JSON is a YAML subset. The loader also accepts simple YAML scalar fields, JSON inline arrays, and indented lists of strings. Full YAML features (multiline scalars, anchors, nested mappings) are not currently supported; unsupported syntax produces a validation error. Preserve the delimiters.

Paste learning material below the article front matter. Use Markdown headings, fenced code with a language name, tables, lists, blockquotes and links. Article headings are flexible; no fixed eleven-section format is required. Local asset links are not supported yet; use trusted HTTPS images until the asset resolver is implemented.

Set `published` to true on the skill, optional part, module and article when ready. A draft parent hides every descendant from public views and exports. Published articles need `contentStatus: "published"` with a non-empty sanitized body; pending articles must keep an empty body; drafts are owner-preview only. Save, run validation, then open `/courses` in your browser. Select your course and an article from its syllabus. The admin `/admin/content` screen can reload and validate file content, filter statuses/parts/modules/difficulty, copy relative source paths and copy authoring commands. Edit file content in VS Code; use the existing admin skills/modules/questions pages for database content.

The course reader at `/courses/:courseId/articles/:articleId` shows sanitized Markdown prose, a client-built table of contents for `h2`/`h3` headings, reading progress, previous/next links, source/reference badges and exports. Signed-in owners also get Done, Favorite, private notes and revision controls for published articles; these write to `ContentStudyState` and are merged into Home, Sidebar, Search, Favorites, Revision and Progress without touching `StudyState`.

The registry notices saved changes on the next API request after its two-second refresh interval. Reload the browser to request updated content. Restarting the API also rediscovers content.

File backups are your project source backup. The MongoDB JSON backup includes optional `contentStudyStates` for file-article study state, but it never includes the Markdown/JSON course files themselves. Back up both independently. Never put credentials or .env files in a content directory.
