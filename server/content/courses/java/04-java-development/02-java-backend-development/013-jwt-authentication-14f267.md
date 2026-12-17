---
{
  "schemaVersion": 1,
  "id": "java-java-development-java-backend-development-jwt-authentication-14f2670648",
  "slug": "jwt-authentication",
  "title": "JWT authentication",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 19165,
  "sourceEndLine": 19198,
  "sourceHeading": "JWT authentication"
}
---
### 13. JWT authentication

JWT stands for JSON Web Token.


### A signed JWT commonly has three parts:

HEADER.PAYLOAD.SIGNATURE
Header

Algorithm
Payload

Claims
Signature

Integrity

### 1. Client authenticates with an authorization server.


### 2. Authorization server issues an access token.


### 3. Client sends the token in an HTTP Authorization header.


### 4. Backend validates the token.


### 5. Backend checks permissions and resource ownership.


### 6. Authorized request is processed.


### Request example:

GET /api/employees HTTP/1.1
Authorization: Bearer eyJ...
Study Spring Security&#x27;s OAuth 2.0 resource server support for JWT validation, including signature, expiration, issuer and intended audience checks. docs.spring.io+1



### Important security practices:

- Use HTTPS.
- Hash passwords with a suitable password encoder.
- Do not store secrets in source code.
- Do not place passwords in JWT payloads.
- Enforce permissions on every protected endpoint.
- Understand access-token expiration and refresh-token handling.
- Remember that signing a JWT does not encrypt its payload.
