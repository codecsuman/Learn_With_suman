---
{
  "schemaVersion": 1,
  "id": "javascript-part-8-projects-advanced-development-projects-project-2-real-time-chat-application",
  "slug": "project-2-real-time-chat-application",
  "title": "Project 2: Real-Time Chat Application",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 8",
    "Chapter 35",
    "Project"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 35: Advanced Development Projects",
  "difficulty": "advanced",
  "estimatedMinutes": 90
}
---
## 35.2 Real-Time Chat Application

### Features

One-to-one messaging, group chat, online status, typing indicators, read receipts, message history, file sharing and notifications.

### Architecture

User A

User B

Node.js + Express + Socket.IO server

MongoDB message storage

### Message data structure

```javascript
const message = {
    conversationId: "conversation-id",

    senderId: "user-id",

    content: "Hello",

    messageType: "text",

    createdAt: new Date(),

    readBy: []
};
```

### Client-side sending

```javascript
socket.emit("sendMessage", {
    conversationId,
    content: message
});
```

The server should derive the sender identity from authenticated connection data, validate the message and check conversation membership before storing or broadcasting it.

### Important advanced concepts

Socket authentication, reconnection, message ordering, duplicate prevention, pagination, optimistic UI and delivery acknowledgments.

## Build guide

Exchange messages between authenticated participants. Start with the sample data below, then connect the interface to the storage or API described in this lesson.

### Sample data

These are fictional practice records. They are not live API results or completed-project statistics. Prices are in INR where a price field is used.

```json
{
  "roomId": "room1",
  "messages": [
    {
      "id": "m1",
      "senderId": "u1",
      "text": "Hello team"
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

Two clients in the same room receive one message each without duplicates.

### Completion checklist

- The main workflow works with the supplied sample data.
- Invalid input produces a clear message and preserves valid user data.
- Keyboard controls and labels work; the layout remains usable on mobile.
- Refresh and navigation behave consistently with the chosen storage approach.
- Representative success, empty and failure cases have been verified.
- A README explains setup, configuration, limitations and test commands.

### Extension exercise

Add one related feature after the basic acceptance example passes. Explain which state, validation and test cases change. Record actual results in your project README; reading this lesson does not mark the project as built.
