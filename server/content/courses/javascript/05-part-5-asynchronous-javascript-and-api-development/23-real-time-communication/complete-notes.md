---
{
  "schemaVersion": 1,
  "id": "javascript-part-5-async-and-apis-real-time-communication-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 23: Real-Time Communication — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 5",
    "Chapter 23"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 23: Real-Time Communication",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 23: WebSockets and Real-Time Communication

## 23.1 What is Real-Time Communication?

Real-time communication allows applications to exchange information with minimal delay as events occur.

Common applications include chat applications, live notifications, collaborative editing, multiplayer games, delivery tracking and live dashboards.

## 23.2 HTTP vs WebSocket

| HTTP request-response             | WebSocket                                    |
| --------------------------------- | -------------------------------------------- |
| Usually client initiates requests | Either side can send messages                |
| Request-response model            | Full-duplex communication                    |
| Suitable for CRUD APIs            | Suitable for ongoing real-time communication |
| Can reuse network connections     | Maintains an ongoing logical connection      |
| REST APIs                         | Chat and live notifications                  |

## 23.3 What is WebSocket?

WebSocket is a communication protocol that enables bidirectional communication over an established connection.

### Protocols

```plaintext
ws://example.com
wss://example.com
```

`wss://` is the TLS-protected version and should be used for production communication.

## 23.4 Creating a WebSocket Connection

```javascript
const socket = new WebSocket(
    "wss://example.com/socket"
);
```

### Connection event

```javascript
socket.addEventListener("open", () => {
    console.log("Connected to server");
});
```

The example URL is illustrative; a compatible WebSocket server is required.

## 23.5 Sending Messages

```javascript
socket.addEventListener("open", () => {
    socket.send("Hello Server");
});
```

Sending JSON:

```javascript
const message = {
    type: "chat",
    text: "Hello",
    senderId: 101
};

if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(message));
}
```

## 23.6 Receiving Messages

```javascript
socket.addEventListener("message", event => {
    console.log(event.data);
});
```

Receiving JSON:

```javascript
socket.addEventListener("message", event => {
    try {
        const data = JSON.parse(event.data);

        console.log(data);

    } catch (error) {
        console.error("Invalid message format");
    }
});
```

## 23.7 WebSocket Connection Lifecycle

CONNECTING

0

Connection being established

OPEN

1

Send and receive messages

CLOSING

2

Connection closing

CLOSED

3

Connection terminated or failed

A failed connection may transition directly to CLOSED.

### Important WebSocket events

| Event   | Purpose                |
| ------- | ---------------------- |
| open    | Connection established |
| message | Message received       |
| error   | Communication error    |
| close   | Connection closed      |

### Closing a connection

```javascript
socket.close(1000, "User disconnected");
```

## 23.8 Error Handling and Reconnection

Native WebSockets do not automatically reconnect.

```javascript
let socket;
let attempts = 0;
let reconnectTimer;
let stopped = false;

function connect() {
    if (stopped) return;

    socket = new WebSocket(
        "wss://example.com/socket"
    );

    socket.onopen = () => {
        attempts = 0;

        console.log("Connected");
    };

    socket.onmessage = event => {
        console.log(event.data);
    };

    socket.onerror = () => {
        console.log("Connection error");
    };

    socket.onclose = () => {
        if (stopped) return;

        const delay = Math.min(
            1000 * 2 ** attempts,
            30000
        );

        attempts++;

        reconnectTimer = setTimeout(
            connect,
            delay
        );
    };
}

function disconnect() {
    stopped = true;

    clearTimeout(reconnectTimer);

    socket?.close();
}

connect();
```

This technique is called exponential backoff. Production implementations should also consider randomized delays, authentication failures and maximum retry policies.

## 23.9 Socket.IO

Socket.IO is a library for bidirectional, event-based communication between clients and servers.

It commonly uses WebSocket as its transport and can fall back to HTTP long polling.

### WebSocket vs Socket.IO

| Native WebSocket             | Socket.IO                         |
| ---------------------------- | --------------------------------- |
| Standard protocol            | Higher-level library and protocol |
| Manual reconnection          | Built-in reconnection support     |
| Raw messages                 | Named events                      |
| Manual room management       | Built-in rooms                    |
| Manual acknowledgements      | Acknowledgement support           |
| No built-in polling fallback | Supports fallback transports      |

Socket.IO is not directly protocol-compatible with a native WebSocket client.

## 23.10 Installing Socket.IO

Backend:

```bash
npm install express socket.io
```

Frontend:

```bash
npm install socket.io-client
```

## 23.11 Socket.IO Server Setup

**server.js**

```javascript
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = express();

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173"
    }
});

io.on("connection", socket => {
    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});

server.listen(8000, () => {
    console.log("Server running on port 8000");
});
```

Notice that the application calls `server.listen()` rather than `app.listen()`, because Socket.IO is attached to the HTTP server.

## 23.12 Socket.IO Client Setup

```javascript
import { io } from "socket.io-client";

const socket = io("http://localhost:8000");

socket.on("connect", () => {
    console.log("Connected:", socket.id);
});

socket.on("disconnect", reason => {
    console.log("Disconnected:", reason);
});
```

## 23.13 Emitting and Receiving Events

### Client sends an event

```javascript
socket.emit("sendMessage", {
    text: "Hello everyone"
});
```

### Server receives the event

```javascript
io.on("connection", socket => {
    socket.on("sendMessage", message => {
        console.log(message);
    });
});
```

### Server broadcasts an event

```javascript
io.emit("newMessage", message);
```

### Client receives an event

```javascript
socket.on("newMessage", message => {
    console.log(message);
});
```

### Socket.IO event methods

| Method                    | Recipient                  |
| ------------------------- | -------------------------- |
| `socket.emit()`           | Connected socket's peer    |
| `io.emit()`               | All connected clients      |
| `socket.broadcast.emit()` | Other connected clients    |
| `io.to(room).emit()`      | Clients in a room          |
| `socket.to(room).emit()`  | Room members except sender |
| `socket.on()`             | Register event listener    |
| `socket.off()`            | Remove event listener      |

## 23.14 Socket.IO Rooms

Rooms allow messages to be sent to selected groups of connected users.

```javascript
io.on("connection", socket => {
    socket.on("joinRoom", roomId => {
        socket.join(roomId);
    });

    socket.on("sendMessage", ({ roomId, text }) => {
        io.to(roomId).emit("newMessage", {
            text
        });
    });
});
```

### Room architecture

**Socket.IO Server**

**Room A**

User 1

User 2

User 3

**Room B**

User 4

User 5

User 6

A message emitted to Room A is delivered only to connected members of Room A.

The example demonstrates room mechanics only. Private chat applications must authenticate users and verify room membership on the server before joining rooms or sending messages.

## 23.15 Real-Time Notifications

A backend can emit notifications after an application event.

For example, a recruiter changes a job application's status:

```javascript
io.to(`user:${applicantId}`).emit("notification", {
    type: "APPLICATION_UPDATED",
    message: "Your application status has changed"
});
```

Frontend:

```javascript
socket.on("notification", notification => {
    console.log(notification.message);
});
```

The server should assign users to private notification rooms using their verified identities, not arbitrary client-supplied user IDs.

This pattern is directly applicable to your job portal and Instagram clone projects.

## 23.16 Socket.IO with React

```javascript
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

function Chat() {
    const [messages, setMessages] = useState([]);
    const [socket, setSocket] = useState(null);
    const [text, setText] = useState("");

    useEffect(() => {
        const connection = io("http://localhost:8000");

        function handleMessage(message) {
            setMessages(previous => [
                ...previous,
                message
            ]);
        }

        connection.on("newMessage", handleMessage);

        setSocket(connection);

        return () => {
            connection.off("newMessage", handleMessage);
            connection.disconnect();
        };
    }, []);

    function sendMessage() {
        if (!text.trim() || !socket?.connected) {
            return;
        }

        socket.emit("sendMessage", {
            text: text.trim()
        });

        setText("");
    }

    return (
        <div>
            {messages.map(message => (
                <p key={message.id}>
                    {message.text}
                </p>
            ))}

            <input
                value={text}
                onChange={e => setText(e.target.value)}
            />

            <button onClick={sendMessage}>
                Send
            </button>
        </div>
    );
}

export default Chat;
```

This component assumes the server validates incoming messages and broadcasts messages containing unique IDs.

### Static example: chat communication simulator

**Socket.IO Chat**

Connected

Alex

Hello! Are you learning Socket.IO?

Suman

Yes, I am building a real-time chat application.

Send as

SumanAlex

DisconnectThis is a local simulation of message events, not a live multi-user WebSocket connection.

## 23.17 WebSocket Security and Reliability

For production applications, implement authentication during connection setup, authorization for each sensitive event, server-side message validation, rate limiting, message size limits, secure connections, database persistence and proper listener cleanup.

A socket ID should not be treated as a permanent user identity. Socket.IO's default delivery behaviour also does not guarantee that every disconnected client receives every missed event.

For reliable chat applications, persist messages and implement acknowledgements or synchronization mechanisms where required.
