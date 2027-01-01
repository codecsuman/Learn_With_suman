---
{
  "schemaVersion": 1,
  "id": "javascript-part-4-browser-development-browser-apis-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 18: Browser APIs — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 4",
    "Chapter 18"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 18: Browser APIs",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 18: Browser APIs

## 18.1 What is a Browser API?

A Browser API is an interface provided by the browser that allows JavaScript to interact with browser features, device capabilities and the surrounding environment.

These APIs are not all part of the core JavaScript language.

| Core JavaScript | Browser APIs  |
| --------------- | ------------- |
| Array           | DOM           |
| Object          | Window        |
| Map             | Local Storage |
| Set             | Geolocation   |
| Promise         | Clipboard     |
| Math            | Notification  |
| String          | FileReader    |

## 18.2 Window Object

The `window` object represents the browser window and provides access to many browser features.

```javascript
console.log(window.innerWidth);
console.log(window.innerHeight);

console.log(window.document);
console.log(window.location);
```

### Important Window properties and methods

| Property or method | Purpose                     |
| ------------------ | --------------------------- |
| `innerWidth`       | Viewport width              |
| `innerHeight`      | Viewport height             |
| `scrollX`          | Horizontal scroll position  |
| `scrollY`          | Vertical scroll position    |
| `alert()`          | Display message             |
| `confirm()`        | Display confirmation        |
| `prompt()`         | Request input               |
| `open()`           | Open a browsing context     |
| `scrollTo()`       | Scroll to a position        |
| `setTimeout()`     | Schedule a callback         |
| `setInterval()`    | Schedule repeated callbacks |
| `matchMedia()`     | Evaluate media queries      |

### Example: Scroll to top

```javascript
window.scrollTo({
    top: 0,
    behavior: "smooth"
});
```

### Example: Detect system dark mode

```javascript
const media = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

console.log(media.matches);

media.addEventListener("change", event => {
    console.log("Dark mode:", event.matches);
});
```

## 18.3 Navigator API

The `navigator` object provides information about the browser environment and access to certain device capabilities.

```javascript
console.log(navigator.language);
console.log(navigator.languages);
console.log(navigator.onLine);
console.log(navigator.userAgent);
```

### Online and offline detection

```javascript
window.addEventListener("online", () => {
    console.log("Network connection available");
});

window.addEventListener("offline", () => {
    console.log("Network connection unavailable");
});
```

`navigator.onLine` is only an indication of network connectivity. It does not guarantee that a particular server is reachable.

### Feature detection

```javascript
if ("geolocation" in navigator) {
    console.log("Geolocation API is available");
}
```

Feature detection is generally preferable to relying on browser names or user-agent strings.

## 18.4 Location API

The `window.location` object provides information about the current URL and allows navigation.

Example URL:

https\://

example.com

/products

?page=2

\#reviews

Protocol

https:

Hostname

example.com

Pathname

/products

Search

?page=2

Hash

\#reviews

```javascript
console.log(location.href);
console.log(location.protocol);
console.log(location.hostname);
console.log(location.pathname);
console.log(location.search);
console.log(location.hash);
```

### Navigation methods

```javascript
location.assign("/dashboard");

location.replace("/login");

location.reload();
```

| Method    | Behaviour                                    |
| --------- | -------------------------------------------- |
| assign()  | Navigate and normally retain history entry   |
| replace() | Navigate without retaining the current entry |
| reload()  | Reload the current page                      |

## 18.5 History API

The History API allows applications to interact with browser session history.

```javascript
history.back();

history.forward();

history.go(-2);
```

### pushState()

Updates the URL and adds a history entry without immediately loading a new document.

```javascript
history.pushState(
    { page: "dashboard" },
    "",
    "/dashboard"
);
```

### replaceState()

Updates the current history entry.

```javascript
history.replaceState(
    { page: "profile" },
    "",
    "/profile"
);
```

### popstate event

```javascript
window.addEventListener("popstate", event => {
    console.log(event.state);
});
```

### Static example: browser history simulator

example.com/home

# HOME

Current page

/home/courses/profile/settings

History entries

/home

The History API is one of the underlying browser mechanisms used by client-side routing libraries such as React Router.

## 18.6 URL and URLSearchParams

The `URL` constructor parses and manipulates URLs.

```javascript
const url = new URL(
    "https://example.com/products?page=2&limit=10"
);

console.log(url.hostname);
console.log(url.pathname);
console.log(url.searchParams.get("page"));
```

Output:

```plaintext
example.com
/products
2
```

### URLSearchParams

```javascript
const params = new URLSearchParams(
    "page=2&limit=10"
);

console.log(params.get("page"));

params.set("page", "3");

params.append("category", "electronics");

console.log(params.toString());
```

Output:

```plaintext
2
page=3&limit=10&category=electronics
```

### Important methods

| Method     | Purpose                  |
| ---------- | ------------------------ |
| get()      | Get first matching value |
| getAll()   | Get all matching values  |
| set()      | Set or replace parameter |
| append()   | Add another parameter    |
| delete()   | Remove parameter         |
| has()      | Check parameter          |
| toString() | Generate query string    |

### Static example: API query builder

**Product API query builder**

Search

CategoryElectronics

Page

1

Limit10

SortPrice: low to high

Generated API URL

/api/products?search=laptop&category=electronics&page=1&limit=10&sort=price_asc

Copy URL

This is useful for e-commerce filters, job search, pagination, sorting and dashboard filtering.

## 18.7 Geolocation API

The Geolocation API allows a website to request the user's geographical location with permission.

```javascript
if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
        position => {
            console.log(position.coords.latitude);
            console.log(position.coords.longitude);
        },
        error => {
            console.error(error.message);
        }
    );
}
```

### Position properties

| Property  | Description                  |
| --------- | ---------------------------- |
| latitude  | Latitude                     |
| longitude | Longitude                    |
| accuracy  | Estimated accuracy in meters |
| altitude  | Altitude when available      |
| speed     | Speed when available         |
| heading   | Direction when available     |

### Tracking location changes

```javascript
const watchId = navigator.geolocation.watchPosition(
    position => {
        console.log(position.coords);
    },
    error => {
        console.error(error.message);
    }
);
```

Stop tracking:

```javascript
navigator.geolocation.clearWatch(watchId);
```

Geolocation generally requires HTTPS or another secure context and explicit user permission.

Applications include delivery tracking, location-based services, maps and nearby service discovery.

## 18.8 Clipboard API

The Clipboard API allows JavaScript to copy or read clipboard content under browser security restrictions.

### Copy text

```javascript
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);

        console.log("Copied successfully");
    } catch (error) {
        console.error("Copy failed", error);
    }
}
```

### Read text

```javascript
async function readClipboard() {
    try {
        const text = await navigator.clipboard.readText();

        console.log(text);
    } catch (error) {
        console.error("Clipboard access denied");
    }
}
```

Clipboard access generally requires a secure context and may require user activation or permission.

Clipboard demonstration

Copy textTry copying the text and pasting it into another application.

## 18.9 File API

The File API allows JavaScript to access files explicitly selected by the user.

```html
<input type="file" id="fileInput" accept="image/*">
```

```javascript
const input = document.querySelector("#fileInput");

input.addEventListener("change", event => {
    const file = event.target.files[0];

    if (!file) return;

    console.log(file.name);
    console.log(file.size);
    console.log(file.type);
    console.log(file.lastModified);
});
```

### File properties

| Property     | Purpose                     |
| ------------ | --------------------------- |
| name         | File name                   |
| size         | Size in bytes               |
| type         | MIME type                   |
| lastModified | Last modification timestamp |

### File size validation

```javascript
const maxSize = 5 * 1024 * 1024;

if (file.size > maxSize) {
    console.log("File exceeds 5 MiB");
}
```

### File type validation

```javascript
const allowedTypes = [
    "image/jpeg",
    "image/png"
];

if (!allowedTypes.includes(file.type)) {
    console.log("Invalid file type");
}
```

Client-side file validation is only a preliminary check. The backend must independently validate uploaded files.

## 18.10 FileReader API

FileReader reads the contents of files asynchronously.

### Reading a text file

```javascript
const reader = new FileReader();

reader.onload = () => {
    console.log(reader.result);
};

reader.onerror = () => {
    console.error("Unable to read file");
};

reader.readAsText(file);
```

### Image preview before upload

```html
<input type="file" id="photo" accept="image/*">

<img id="preview" alt="Selected image preview">
```

```javascript
const input = document.querySelector("#photo");

const preview = document.querySelector("#preview");

input.addEventListener("change", event => {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
        preview.src = reader.result;
    };

    reader.readAsDataURL(file);
});
```

### FileReader methods

| Method              | Purpose            |
| ------------------- | ------------------ |
| readAsText()        | Read text          |
| readAsDataURL()     | Read as a data URL |
| readAsArrayBuffer() | Read binary data   |
| abort()             | Cancel reading     |

### Modern alternative

```javascript
const text = await file.text();

const buffer = await file.arrayBuffer();
```

For image previews, `URL.createObjectURL()` is another useful option. Release object URLs with `URL.revokeObjectURL()` when they are no longer needed.

## 18.11 Drag and Drop API

The Drag and Drop API allows users to drag elements or files and drop them into designated areas.

### Important events

| Event     | Purpose                  |
| --------- | ------------------------ |
| dragstart | Dragging begins          |
| drag      | Element is being dragged |
| dragenter | Enters drop target       |
| dragover  | Moves over drop target   |
| dragleave | Leaves drop target       |
| drop      | Item is dropped          |
| dragend   | Dragging ends            |

### Example: Drag and drop file upload

```html
<div id="dropZone">
    Drop files here
</div>
```

```javascript
const dropZone = document.querySelector("#dropZone");

dropZone.addEventListener("dragover", event => {
    event.preventDefault();

    dropZone.classList.add("active");
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("active");
});

dropZone.addEventListener("drop", event => {
    event.preventDefault();

    dropZone.classList.remove("active");

    const files = event.dataTransfer.files;

    for (const file of files) {
        console.log(file.name);
    }
});
```

### File upload workflow

**Drop your files here**

Or select using a file input

Access selected File objects

Validate file size and type

Generate preview

Create FormData

Upload to backend

Always provide a normal file input as an alternative for keyboard, touch and accessibility support.

## 18.12 Intersection Observer API

Intersection Observer detects when an element intersects a viewport or specified ancestor container.

It is useful for lazy loading, scroll animations, infinite scrolling and visibility tracking.

### Basic syntax

```javascript
const observer = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                console.log("Element is visible");
            }
        });
    },
    {
        threshold: 0.5
    }
);

observer.observe(document.querySelector("#target"));
```

### Static example: intersection demonstration

Simulate scrolling

Intersection threshold50%

Intersection ratio

# 0%

Threshold reached

# No

The observer reports changes when configured thresholds are crossed. `isIntersecting` indicates intersection, while `intersectionRatio` measures the intersecting proportion.

### Lazy loading images

```html
<img data-src="product.jpg" alt="Product">
```

```javascript
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const image = entry.target;

            image.src = image.dataset.src;

            observer.unobserve(image);
        }
    });
});

document.querySelectorAll("img[data-src]")
    .forEach(image => observer.observe(image));
```

For ordinary image lazy loading, HTML also provides a simpler solution:

```html
<img src="product.jpg" loading="lazy" alt="Product">
```

## 18.13 Mutation Observer API

Mutation Observer detects changes to the DOM.

It can observe added elements, removed elements, attribute changes and text changes.

```javascript
const target = document.querySelector("#container");

const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
        console.log(mutation.type);
    });
});

observer.observe(target, {
    childList: true,
    attributes: true,
    subtree: true
});
```

### Observer configuration

| Option            | Purpose                              |
| ----------------- | ------------------------------------ |
| childList         | Observe added or removed child nodes |
| attributes        | Observe attribute changes            |
| subtree           | Observe descendants                  |
| characterData     | Observe text node changes            |
| attributeOldValue | Include previous attribute value     |

### Practical example

```javascript
const observer = new MutationObserver(records => {
    records.forEach(record => {
        if (record.type === "childList") {
            console.log(
                "Added nodes:",
                record.addedNodes.length
            );
        }
    });
});

observer.observe(document.querySelector("#list"), {
    childList: true
});
```

Stop observing:

```javascript
observer.disconnect();
```

Mutation Observer is useful for dynamic DOM monitoring, third-party widgets and browser extensions. Avoid unnecessary observation of the entire document.

## 18.14 Resize Observer API

Resize Observer detects changes in the dimensions of individual elements.

Unlike the window resize event, it can observe a specific card, sidebar, container or component.

```javascript
const box = document.querySelector("#box");

const observer = new ResizeObserver(entries => {
    for (const entry of entries) {
        console.log(entry.contentRect.width);
        console.log(entry.contentRect.height);
    }
});

observer.observe(box);
```

### Static example: resize demonstration

**Observed element**

220 × 100px

Width220px

Height100px

Simulated observer callback

entry.contentRect.width = 220\
entry.contentRect.height = 100

Useful applications include responsive charts, dashboards, resizable panels and component-based layouts.

### Observer APIs comparison

| API                  | Observes             | Common application         |
| -------------------- | -------------------- | -------------------------- |
| IntersectionObserver | Element intersection | Infinite scroll            |
| MutationObserver     | DOM changes          | Dynamic element monitoring |
| ResizeObserver       | Element dimensions   | Responsive charts          |

## 18.15 Notification API

The Notification API allows websites to display system-level notifications when supported and permitted.

```javascript
async function enableNotifications() {
    if (!("Notification" in window)) {
        return;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
        new Notification("Welcome!", {
            body: "Notifications are enabled"
        });
    }
}
```

Call the permission request in response to a meaningful user action, such as clicking an enable-notifications button.

### Permission states

| State   | Meaning                |
| ------- | ---------------------- |
| granted | Permission allowed     |
| denied  | Permission rejected    |
| default | No permission decision |

### Practical applications

Notifications are useful for chat messages, job application updates, reminders, order status and administrative alerts.

For persistent notifications and background push messaging, service workers and the Push API are generally required. Browser and mobile platform support varies.
