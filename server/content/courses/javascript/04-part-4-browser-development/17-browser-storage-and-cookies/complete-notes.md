---
{
  "schemaVersion": 1,
  "id": "javascript-part-4-browser-development-browser-storage-and-cookies-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 17: Browser Storage and Cookies — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 4",
    "Chapter 17"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 17: Browser Storage and Cookies",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 17: Browser Storage and Cookies

Browser storage allows web applications to retain information on the user's device.

It is commonly used for themes, preferences, shopping carts, draft forms and session management.

## 17.1 Types of Browser Storage

| Feature                 | Local Storage            | Session Storage | Cookies                   |
| ----------------------- | ------------------------ | --------------- | ------------------------- |
| Persistence             | Until removed or cleared | Page session    | Configurable              |
| Typical capacity        | Several MB               | Several MB      | Around 4 KB per cookie    |
| Sent with HTTP requests | No                       | No              | Matching cookies are sent |
| Stores                  | Strings                  | Strings         | String values             |
| JavaScript access       | Yes                      | Yes             | Unless HttpOnly           |
| Common usage            | Preferences              | Temporary data  | Sessions                  |

Storage limits and retention behaviour depend on the browser and its privacy settings.

## 17.2 Local Storage

Local Storage stores key-value pairs that generally persist after page reloads and browser restarts.

### Syntax

```javascript
localStorage.setItem("key", "value");

localStorage.getItem("key");

localStorage.removeItem("key");

localStorage.clear();
```

### Example

```javascript
localStorage.setItem("username", "Suman");

console.log(localStorage.getItem("username"));
```

Output:

```plaintext
Suman
```

### Important methods

| Method or property | Purpose                                 |
| ------------------ | --------------------------------------- |
| `setItem()`        | Store or update a value                 |
| `getItem()`        | Retrieve a value                        |
| `removeItem()`     | Delete a key                            |
| `clear()`          | Remove all entries in that storage area |
| `key(index)`       | Retrieve key by index                   |
| `length`           | Number of stored entries                |

### Static example: Local Storage simulator

**Local Storage**

2 keys

| **Key**  | **Value** |
| -------- | --------- |
| theme    | dark      |
| language | en        |

Key

Value

setItem()

getItem()

removeItem()

clear()

Ready

This simulates the storage API without writing to your actual browser storage.

## 17.3 Session Storage

Session Storage is similar to Local Storage, but its lifetime is generally limited to a page session within a browser tab.

```javascript
sessionStorage.setItem("currentStep", "2");

console.log(sessionStorage.getItem("currentStep"));

sessionStorage.removeItem("currentStep");
```

### Local Storage vs Session Storage lifecycle

**Local Storage**

Save data

Retained

Reload page

Retained

Close tab

Retained

Reopen website

Retained

**Session Storage**

Save data

Retained

Reload page

Retained

End session

Absent

New session

Absent

Typical lifecycle. Browser session restoration and privacy settings can affect behaviour.

### Practical applications

Session Storage is useful for temporary form drafts, multi-step registration, temporary filters and tab-specific application state.

## 17.4 Storing Objects and Arrays Using JSON

Local Storage and Session Storage store strings. Objects and arrays should be serialized before storing.

### Incorrect approach

```javascript
const user = {
    name: "Suman",
    role: "developer"
};

localStorage.setItem("user", user);

console.log(localStorage.getItem("user"));
```

Output:

```plaintext
[object Object]
```

### Correct approach

```javascript
localStorage.setItem("user", JSON.stringify(user));

const savedUser = JSON.parse(
    localStorage.getItem("user")
);

console.log(savedUser.name);
```

Output:

```plaintext
Suman
```

### Serialization process

**JavaScript object**

{ name: "Suman" }

JSON.stringify()

**JSON string**

{"name":"Suman"}

Local Storage

JSON.parse() after retrieval

JavaScript object restored

### Reusable storage utility

```javascript
function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getData(key, fallback = null) {
    try {
        const data = localStorage.getItem(key);

        return data === null
            ? fallback
            : JSON.parse(data);

    } catch (error) {
        return fallback;
    }
}
```

Storage writes can also fail due to quota limits or browser restrictions, so production applications should handle write errors.

## 17.5 Storage Events

The `storage` event allows eligible documents to respond when another document changes shared browser storage.

```javascript
window.addEventListener("storage", event => {
    console.log(event.key);
    console.log(event.oldValue);
    console.log(event.newValue);
});
```

### Example: Synchronizing themes across tabs

```javascript
window.addEventListener("storage", event => {
    if (event.key === "theme") {
        document.body.classList.toggle(
            "dark",
            event.newValue === "dark"
        );
    }
});
```

For Local Storage, the event is normally received by other same-origin tabs, not the document that made the change.

### Practical example: Persistent theme

```javascript
const theme = localStorage.getItem("theme") ?? "light";

document.body.classList.toggle("dark", theme === "dark");

function toggleTheme() {
    const isDark = document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );
}
```

You can use this approach for page colors and theme preferences in your Learn With Suman project.

## 17.6 Cookies

A cookie is a small piece of data associated with a website. Matching cookies can be automatically included in HTTP requests.

Cookies are commonly used for session identifiers, preferences and authentication.

### Creating a cookie

```javascript
document.cookie = "theme=dark; path=/";
```

### Reading accessible cookies

```javascript
console.log(document.cookie);
```

Possible output:

```plaintext
theme=dark; language=en
```

### Creating a cookie with expiration

```javascript
document.cookie =
    "theme=dark; max-age=86400; path=/; SameSite=Lax";
```

`86400` seconds represents one day.

### Using an expiration date

```javascript
const expiry = new Date();

expiry.setDate(expiry.getDate() + 7);

document.cookie =
    `theme=dark; expires=${expiry.toUTCString()}; path=/`;
```

### Deleting a cookie

```javascript
document.cookie =
    "theme=; max-age=0; path=/";
```

The cookie's identifying name, path and domain must match the cookie being removed.

## 17.7 Cookie Security Attributes

| Attribute | Purpose                                                                              |
| --------- | ------------------------------------------------------------------------------------ |
| Secure    | Restricts cookie transmission to secure connections, with limited browser exceptions |
| HttpOnly  | Prevents JavaScript from reading the cookie                                          |
| SameSite  | Restricts certain cross-site cookie transmissions                                    |
| Path      | Controls matching request paths                                                      |
| Domain    | Controls matching hosts                                                              |
| Max-Age   | Lifetime in seconds                                                                  |
| Expires   | Expiration date                                                                      |

### SameSite options

| Value  | Behaviour                                       |
| ------ | ----------------------------------------------- |
| Strict | Strong restriction on cross-site sending        |
| Lax    | Allows certain top-level cross-site navigations |
| None   | Permits cross-site use and requires Secure      |

### Secure authentication cookie using Express

```javascript
res.cookie("session", sessionId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/"
});
```

`HttpOnly` cookies must be set by the server through HTTP responses. JavaScript cannot create an HttpOnly cookie using `document.cookie`.

## 17.8 Browser Authentication

Authentication verifies the identity of a user.

### Cookie-based authentication flow

### Authentication storage comparison

| Storage method  | Main consideration                             |
| --------------- | ---------------------------------------------- |
| Local Storage   | Accessible to injected JavaScript              |
| Session Storage | Also accessible to injected JavaScript         |
| HttpOnly cookie | Prevents direct JavaScript reading             |
| In-memory token | Lost on reload; accessible to application code |

For many MERN applications, a properly configured HttpOnly session cookie is a good authentication design. Cookie-based authentication also requires appropriate CSRF protections.

### Sending authenticated requests

```javascript
const response = await fetch(
    "https://api.example.com/profile",
    {
        credentials: "include"
    }
);
```

Cross-origin cookie requests additionally require compatible CORS settings, cookie attributes and browser policies.

### Browser storage security best practices

- Never store plain-text passwords.
- Do not store backend secrets or private API keys.
- Treat browser storage as user-controlled data.
- Validate authorization on the backend.
- Avoid storing long-lived sensitive tokens in Local Storage.
- Use HTTPS and appropriate cookie security attributes.
- Remove application-specific stored data when necessary.
