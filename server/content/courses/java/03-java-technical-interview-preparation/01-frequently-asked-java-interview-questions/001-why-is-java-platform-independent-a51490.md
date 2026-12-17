---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-why-is-java-platform-independent-a514908f52",
  "slug": "why-is-java-platform-independent",
  "title": "Why is Java platform-independent?",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17770,
  "sourceEndLine": 17788,
  "sourceHeading": "Why is Java platform-independent?"
}
---
### 1. Why is Java platform-independent?

Java source code is compiled into an intermediate format called bytecode, rather than directly into platform-specific machine code.
Java source code (.java)
 Java compiler (javac)
Bytecode (.class)
JVM

Windows
JVM

Linux
JVM

macOS
The same bytecode can execute on different operating systems that have a compatible JVM.

Interview answer: Java is platform-independent because the compiler generates bytecode that can execute on any compatible Java Virtual Machine.

This is known as Write Once, Run Anywhere (WORA).
