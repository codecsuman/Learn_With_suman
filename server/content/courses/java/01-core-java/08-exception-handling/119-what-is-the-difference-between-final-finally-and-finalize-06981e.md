---
{
  "schemaVersion": 1,
  "id": "java-core-java-exception-handling-what-is-the-difference-between-final-finally--06981e9d7d",
  "slug": "what-is-the-difference-between-final-finally-and-finalize",
  "title": "What is the difference between final, finally and finalize()?",
  "order": 119,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "reference",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1471,
  "sourceEndLine": 1537,
  "sourceHeading": "What is the difference between final, finally and finalize()?"
}
---
### 40. What is the difference between final, finally and finalize()?


| Keyword or method | Purpose |
| --- | --- |
| final | Restricts variable reassignment, method overriding or class inheritance |
| finally | Executes cleanup code after exception handling |
| finalize() | Legacy garbage-collection-related method, deprecated for removal and not recommended |


### 14. Placement MCQ Test

Question 1 of 20Score: 0/20
Which class is the parent of Exception and Error?
A.ObjectB.ThrowableC.RuntimeExceptionD.IOExceptionPreviousNext

### 15. Module 8 — Quick Revision Cheat Sheet


| Concept | Syntax |
| --- | --- |
| Handle exception | try { } catch (Exception e) { } |
| Cleanup operation | finally { } |
| Throw exception | &quot;throw new Exception(&quot;&quot;Message&quot;&quot;);&quot; |
| Declare exception | void method() throws IOException |
| Multiple catch blocks | catch (A e) { } catch (B e) { } |
| Multi-catch | catch (A \&#124; B e) { } |
| Custom checked exception | class MyException extends Exception |
| Custom unchecked exception | class MyException extends RuntimeException |
| Exception message | e.getMessage() |
| Stack trace | e.printStackTrace() |
| Exception cause | e.getCause() |
| Rethrowing | throw e; |
| Exception chaining | &quot;new RuntimeException(&quot;&quot;Message&quot;&quot;, e)&quot; |
| Automatic resource closing | try (Resource r = new Resource()) |
| Suppressed exceptions | e.getSuppressed() |


### 16. Module Completion Checklist

Module 8 Progress
0%

### 0 of 23 topics completed[ ] Exception and error hierarchy

- [ ] Checked and unchecked exceptions
- [ ] Common built-in exceptions
- [ ] Try and catch blocks
- [ ] Finally block
- [ ] Throw keyword
- [ ] Throws keyword
- [ ] Multiple catch blocks
- [ ] Multi-catch blocks
- [ ] Nested try-catch
- [ ] Custom checked exceptions
- [ ] Custom unchecked exceptions
- [ ] Exception propagation
- [ ] Exception rethrowing
- [ ] Exception chaining
- [ ] Try-with-resources
- [ ] AutoCloseable interface
- [ ] Suppressed exceptions
- [ ] Exception handling best practices
- [ ] 40 practice programming questions
- [ ] 10 output-based questions
- [ ] 40 interview questions
- [ ] 20 placement MCQs
Reset progress
Most important topics for placement preparation

| Topic | Priority |
| --- | --- |
| Checked vs unchecked exceptions | Very High |
| Try, catch and finally | Very High |
| Throw vs throws | Very High |
| Multiple catch blocks | High |
| Custom exceptions | Very High |
| Exception propagation | High |
| Try-with-resources | Very High |
| Exception chaining | High |
| Suppressed exceptions | Medium |
| AutoCloseable interface | High |

Module 8 coverage: All 7 requested topics, additional advanced concepts, 40 coding practice questions, 40 interview questions, 10 output-based questions and 20 placement MCQs.
