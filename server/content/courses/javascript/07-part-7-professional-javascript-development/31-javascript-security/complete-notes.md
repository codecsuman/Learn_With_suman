---
{
  "schemaVersion": 1,
  "id": "javascript-part-7-professional-javascript-javascript-security-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 31: JavaScript Security — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 7",
    "Chapter 31"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 31: JavaScript Security",
  "difficulty": "advanced",
  "estimatedMinutes": 30
}
---
# Chapter 31: JavaScript Security

JavaScript security involves protecting applications, users, authentication credentials and sensitive information from unauthorized access and malicious operations.

Security is particularly important when developing full-stack applications involving authentication, payments, databases and personal information.

## 31.1 Cross-Site Scripting (XSS)

Cross-Site Scripting is a vulnerability that occurs when untrusted content is interpreted as executable code within a webpage.

### Types of XSS

| Type          | Description                                                   |
| ------------- | ------------------------------------------------------------- |
| Stored XSS    | Malicious content is stored and later displayed               |
| Reflected XSS | Untrusted request data is reflected into a response           |
| DOM-based XSS | Unsafe client-side DOM operations introduce the vulnerability |

### Unsafe approach

```javascript
const userInput = input.value;

document.querySelector("#output").innerHTML =
    userInput;
```

The browser interprets the input as HTML.

### Safer approach

```javascript
const userInput = input.value;

document.querySelector("#output").textContent =
    userInput;
```

The browser displays the input as plain text.

**Unsafe rendering**

Untrusted input

innerHTML

Potential code execution

**Safer rendering**

Untrusted input

textContent

Plain text

### XSS prevention in React

React normally escapes values rendered through JSX expressions.

```javascript
function Comment({ message }) {
    return <p>{message}</p>;
}
```

Be careful when using:

```javascript
<div dangerouslySetInnerHTML={{ __html: content }} />
```

If HTML rendering is necessary, use a suitable HTML sanitizer such as DOMPurify.

```javascript
import DOMPurify from "dompurify";

const cleanHTML = DOMPurify.sanitize(content);
```

React's default escaping does not eliminate every possible XSS vulnerability.

## 31.2 Cross-Site Request Forgery (CSRF)

CSRF occurs when an attacker causes a user's browser to submit an unwanted authenticated request to another website.

This is particularly relevant when authentication credentials are automatically attached through cookies.

User logs into legitimate website

Browser stores session cookie

User visits malicious website

Unwanted authenticated request

CSRF protections reject request

### Prevention techniques

- Use appropriate SameSite cookie settings.
- Validate CSRF tokens.
- Validate Origin headers where appropriate.
- Avoid using GET requests for state-changing operations.
- Require additional verification for sensitive operations.
- Configure cross-origin access carefully.

CORS alone is not a complete CSRF defense.

### XSS vs CSRF

| XSS                                               | CSRF                                                        |
| ------------------------------------------------- | ----------------------------------------------------------- |
| Injects executable content                        | Causes unwanted authenticated requests                      |
| Targets trusted webpage execution                 | Targets authenticated operations                            |
| Prevented through safe rendering and sanitization | Prevented through tokens, origin checks and cookie policies |
| Can expose or manipulate user data                | Can perform unauthorized actions as a user                  |

## 31.3 Input Validation

Input validation checks whether supplied data satisfies application requirements.

### Basic validation

```javascript
function validateUser(user) {
    if (
        typeof user.name !== "string" ||
        user.name.trim().length < 3
    ) {
        throw new Error("Invalid name");
    }

    if (
        !Number.isInteger(user.age) ||
        user.age < 18
    ) {
        throw new Error("Invalid age");
    }

    return true;
}
```

### Professional validation using Zod

Install:

```bash
npm install zod
```

```javascript
import { z } from "zod";

const userSchema = z.object({
    name: z.string().trim().min(3),

    email: z.string().email(),

    password: z.string().min(12),

    age: z.number().int().min(18)
});

const result = userSchema.safeParse({
    name: "Suman",
    email: "user@example.com",
    password: "example-password",
    age: 22
});

console.log(result.success);
```

Output:

```plaintext
true
```

### Frontend vs backend validation

| Frontend                    | Backend                              |
| --------------------------- | ------------------------------------ |
| Improves user experience    | Protects application integrity       |
| Provides immediate feedback | Enforces application rules           |
| Can be bypassed             | Must validate every relevant request |
| HTML and React validation   | Zod, Joi and server-side logic       |

Never rely exclusively on frontend validation.

## 31.4 Input Sanitization

Sanitization transforms or removes unsafe content according to its intended use.

```javascript
const username = input.trim();
```

This normalizes whitespace but does not provide general security sanitization.

For HTML content:

```javascript
const safeHTML = DOMPurify.sanitize(userHTML);
```

### Validation vs sanitization

| Validation                         | Sanitization                         |
| ---------------------------------- | ------------------------------------ |
| Checks whether input is acceptable | Transforms input                     |
| Can reject invalid values          | Removes or modifies unwanted content |
| Checks email format                | Sanitizes permitted HTML             |
| Checks numeric range               | Normalizes whitespace                |

Security measures must be appropriate for the destination context, such as HTML, URLs or database queries.

## 31.5 Secure DOM Manipulation

Prefer DOM methods that do not interpret untrusted strings as executable markup.

```javascript
const paragraph = document.createElement("p");

paragraph.textContent = userInput;

document.body.appendChild(paragraph);
```

Avoid passing untrusted input to dangerous execution or rendering APIs.

| API                | Recommended practice         |
| ------------------ | ---------------------------- |
| `innerHTML`        | Avoid untrusted HTML         |
| `outerHTML`        | Avoid untrusted HTML         |
| `eval()`           | Avoid dynamic code execution |
| `new Function()`   | Avoid untrusted code         |
| `document.write()` | Avoid in modern applications |
| `textContent`      | Prefer for plain text        |
| `createElement()`  | Prefer for creating elements |

## 31.6 Secure Cookies

Cookies can store session identifiers or authentication tokens.

### Express cookie configuration

```javascript
res.cookie("token", token, {
    httpOnly: true,

    secure: process.env.NODE_ENV === "production",

    sameSite: "lax",

    maxAge: 24 * 60 * 60 * 1000,

    path: "/"
});
```

### Important cookie attributes

| Attribute | Purpose                                      |
| --------- | -------------------------------------------- |
| HttpOnly  | Prevents direct access through JavaScript    |
| Secure    | Restricts transmission to secure connections |
| SameSite  | Controls certain cross-site cookie behaviour |
| Max-Age   | Defines cookie lifetime                      |
| Path      | Defines URL path scope                       |
| Domain    | Defines domain scope                         |

HttpOnly helps prevent direct token theft through JavaScript, but does not prevent malicious scripts from performing authenticated actions.

Cross-site frontend/backend deployments may require different SameSite settings and additional CSRF protection.

## 31.7 Token-Based Authentication

JWT stands for JSON Web Token. It is commonly used to represent signed authentication claims.

### JWT structure

**Header**

**.**

**Payload**

**.**

**Signature**

Algorithm and token type

Claims and expiration

Integrity verification

### Creating a JWT

```javascript
import jwt from "jsonwebtoken";

const token = jwt.sign(
    {
        userId: user._id.toString()
    },

    process.env.JWT_SECRET,

    {
        algorithm: "HS256",
        expiresIn: "15m",
        issuer: "my-api",
        audience: "my-app"
    }
);
```

### Verifying a JWT

```javascript
const decoded = jwt.verify(
    token,

    process.env.JWT_SECRET,

    {
        algorithms: ["HS256"],
        issuer: "my-api",
        audience: "my-app"
    }
);
```

### Authentication flow

User submits login credentials

Backend validates credentials

Backend verifies password hash

Backend creates signed token

Browser receives authentication cookie

User requests protected resource

Backend verifies token and permissions

Protected response returned

### JWT security rules

JWT payloads are generally encoded, not encrypted. Never store passwords or private secrets inside a normal signed JWT.

Verify the signature, expiration, expected algorithm and relevant claims. Implement suitable refresh, revocation and logout strategies when required.

## 31.8 Content Security Policy (CSP)

Content Security Policy is a browser security mechanism that restricts which resources a webpage is allowed to load and execute.

Example HTTP header:

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none'
```

### Using Helmet in Express

```bash
npm install helmet
```

```javascript
import helmet from "helmet";

app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],

                scriptSrc: ["'self'"],

                objectSrc: ["'none'"],

                frameAncestors: ["'none'"]
            }
        }
    })
);
```

Adjust the policy for legitimate resources required by your application. CSP provides defense in depth and does not replace safe rendering.

## 31.9 Dependency Security

Third-party packages may contain vulnerabilities or malicious code.

Useful commands:

```bash
npm audit

npm outdated

npm audit fix
```

Professional practices include maintaining lockfiles, reviewing package dependencies, updating vulnerable libraries, avoiding unnecessary packages and using automated dependency scanning.

## 31.10 Protecting Environment Variables

Backend secrets must remain on the backend.

### Incorrect frontend configuration

```env
VITE_JWT_SECRET=my-private-secret
```

Vite exposes appropriately prefixed environment variables to frontend code. They must not contain secrets.

### Appropriate frontend configuration

```env
VITE_API_URL=https://api.example.com
```

### Backend configuration

```env
MONGO_URI=private_database_connection
JWT_SECRET=private_signing_secret
```

**Frontend — public**

API base URLPublic configurationPublic client identifiers

**Backend — private**

Database credentialsJWT signing secretsPrivate API keys

If a secret is accidentally committed to GitHub, rotate or revoke it. Removing the file from the latest commit is not sufficient.

## 31.11 Secure API Development

A secure Express API should combine authentication, authorization, validation, rate limiting, secure headers and appropriate error handling.

### Basic security middleware

```bash
npm install express helmet cors express-rate-limit dotenv
```

```javascript
import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import "dotenv/config";

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json({
    limit: "100kb"
}));

app.use("/api", rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100
}));

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "API running"
    });
});

app.use((error, req, res, next) => {
    console.error(error);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

app.listen(8000);
```

This is a starting configuration, not a complete production security solution.

### Password hashing

```javascript
import bcrypt from "bcrypt";

const hashedPassword = await bcrypt.hash(
    password,
    12
);

const isValid = await bcrypt.compare(
    password,
    hashedPassword
);
```

The hashing cost should be selected according to server performance and security requirements. Passwords must never be stored as plain text.

### Security checklist for MERN projects

## Application security checklist

Practice checklist: 17 items (static reference).
Validate all relevant backend inputs

Hash passwords securely

Verify authentication tokens

Enforce role-based authorization

Configure secure cookies

Implement CSRF protection where needed

Configure CORS correctly

Enable HTTPS in production

Apply rate limiting

Use secure HTTP headers

Keep secrets outside GitHub

Avoid unsafe DOM rendering

Review dependency vulnerabilities

Return safe error messages

Protect database queries

Validate file uploads

Implement session expiration and logout
