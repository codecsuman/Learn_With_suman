---
{
  "schemaVersion": 1,
  "id": "javascript-part-7-professional-javascript-javascript-performance-optimization-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 30: JavaScript Performance Optimization — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 7",
    "Chapter 30"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 30: JavaScript Performance Optimization",
  "difficulty": "advanced",
  "estimatedMinutes": 30
}
---
# Chapter 30: JavaScript Performance Optimization

## 30.1 JavaScript Memory Management

JavaScript automatically manages memory for most application values.

The memory lifecycle consists of allocation, usage and reclamation.

**Allocate**Create values

**Use**Read and modify

**Reclaim**Garbage collection

### Stack and heap

The stack manages function execution frames and related execution information. The heap is used for dynamically allocated objects and other values.

```javascript
const age = 22;

const user = {
    name: "Suman",
    age: 22
};
```

Exact storage decisions are implementation-dependent. The common stack-versus-heap model is a useful simplification rather than a strict JavaScript language rule.

## 30.2 Garbage Collection

Garbage collection automatically reclaims memory that is no longer reachable by the application.

```javascript
let user = {
    name: "Suman"
};

user = null;
```

If nothing else references the original object, it becomes eligible for garbage collection.

### Mark-and-sweep concept

Reachable objectsEligible for collection

Modern engines use more sophisticated garbage collection strategies, including generational and incremental techniques.

## 30.3 Memory Leaks

A memory leak occurs when memory that is no longer needed remains reachable and therefore cannot be reclaimed.

### Unremoved event listeners

```javascript
function handleResize() {
    console.log(window.innerWidth);
}

window.addEventListener("resize", handleResize);
```

Cleanup:

```javascript
window.removeEventListener("resize", handleResize);
```

### Unnecessary timers

```javascript
const timer = setInterval(() => {
    console.log("Running");
}, 1000);
```

Cleanup:

```javascript
clearInterval(timer);
```

### React cleanup

```javascript
useEffect(() => {
    const timer = setInterval(() => {
        console.log("Running");
    }, 1000);

    return () => {
        clearInterval(timer);
    };
}, []);
```

### Common causes

| Cause                   | Solution                           |
| ----------------------- | ---------------------------------- |
| Unremoved listeners     | Remove listeners during cleanup    |
| Active timers           | Clear timers                       |
| Unbounded caches        | Limit cache size or expire entries |
| Detached DOM references | Release unused references          |
| Unclosed connections    | Close sockets and resources        |
| Retained subscriptions  | Unsubscribe                        |

## 30.4 Debouncing

Debouncing delays function execution until a specified period has passed without another triggering event.

It is particularly useful for search boxes, form validation and autosave.

```javascript
function debounce(fn, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}
```

Usage:

```javascript
const search = debounce(query => {
    console.log("Searching:", query);
}, 500);

search("J");
search("Ja");
search("Java");
```

If the calls occur within 500 milliseconds of each other, the final output is:

```plaintext
Searching: Java
```

## 30.5 Throttling

Throttling limits how frequently a function can execute during repeated events.

```javascript
function throttle(fn, delay) {
    let lastTime = -Infinity;

    return function (...args) {
        const now = performance.now();

        if (now - lastTime >= delay) {
            lastTime = now;

            fn.apply(this, args);
        }
    };
}
```

Usage:

```javascript
window.addEventListener(
    "scroll",
    throttle(() => {
        console.log(window.scrollY);
    }, 200)
);
```

This implementation executes immediately and then ignores calls within the throttle interval.

### Debounce vs throttle visualization

Delay interval

300 ms

Original calls

# 10

Debounced calls

# 1

Throttled calls

# 4

| Debouncing                            | Throttling                               |
| ------------------------------------- | ---------------------------------------- |
| Waits for events to stop              | Limits execution frequency               |
| Search input                          | Scroll events                            |
| Autosave                              | Mouse movement                           |
| Form validation                       | Window resizing                          |
| Usually executes after a quiet period | Can execute periodically during activity |

## 30.6 Lazy Loading

Lazy loading delays loading resources until they are required.

### Image lazy loading

```html
<img
    src="product.jpg"
    loading="lazy"
    alt="Product"
/>
```

### React lazy loading

```javascript
import { lazy, Suspense } from "react";

const Dashboard = lazy(() =>
    import("./Dashboard.jsx")
);

function App() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <Dashboard />
        </Suspense>
    );
}
```

The dashboard module is loaded when React needs to render the component.

## 30.7 Dynamic Imports

Dynamic imports load JavaScript modules on demand.

```javascript
button.addEventListener("click", async () => {
    const module = await import("./calculator.js");

    console.log(module.add(10, 20));
});
```

Unlike static imports, dynamic imports return a Promise.

## 30.8 Code Splitting

Code splitting divides application code into smaller bundles that can be loaded independently.

**Without code splitting**

Single bundle — 1,000 KB

**With code splitting**

300 KB

400 KB

300 KB

Core appDashboardOther routes

Illustrative bundle sizes. Only the required chunks need to load initially.

Code splitting can improve initial loading performance, although too many small chunks may introduce additional request overhead.

## 30.9 DOM Performance

Frequent DOM modifications can increase browser rendering work.

### Less efficient approach

```javascript
for (let i = 0; i < 1000; i++) {
    const item = document.createElement("li");

    item.textContent = `Item ${i}`;

    list.appendChild(item);
}
```

### Batched approach

```javascript
const fragment = document.createDocumentFragment();

for (let i = 0; i < 1000; i++) {
    const item = document.createElement("li");

    item.textContent = `Item ${i}`;

    fragment.appendChild(item);
}

list.appendChild(fragment);
```

A DocumentFragment allows elements to be prepared outside the active document and inserted together. Actual performance benefits depend on the browser and workload.

## 30.10 Rendering Performance

The browser rendering pipeline commonly includes:

**JavaScript**

Application updates

**Style calculation**

Determine applicable CSS

**Layout**

Calculate element geometry

**Paint**

Draw visual content

**Composite**

Combine rendering layers

### Avoiding layout thrashing

Repeatedly writing styles and immediately reading layout properties can force synchronous layout calculations.

Less efficient:

```javascript
elements.forEach(element => {
    element.style.width = "200px";

    console.log(element.offsetWidth);
});
```

Prefer grouping writes and reads where possible:

```javascript
elements.forEach(element => {
    element.style.width = "200px";
});

elements.forEach(element => {
    console.log(element.offsetWidth);
});
```

For animations, `transform` and `opacity` can often be more efficient than animating layout properties.

## 30.11 Caching

Caching stores previously retrieved or calculated data for reuse.

### In-memory cache with expiration

```javascript
const cache = new Map();

async function getProducts() {
    const cached = cache.get("products");

    if (cached && Date.now() < cached.expiresAt) {
        return cached.data;
    }

    const response = await fetch("/api/products");

    if (!response.ok) {
        throw new Error("Unable to load products");
    }

    const data = await response.json();

    cache.set("products", {
        data,
        expiresAt: Date.now() + 60000
    });

    return data;
}
```

### Types of caching

| Type                     | Example                 |
| ------------------------ | ----------------------- |
| Browser HTTP cache       | Images, CSS, JavaScript |
| In-memory cache          | Map                     |
| Persistent browser cache | IndexedDB, Cache API    |
| Server cache             | Redis                   |
| CDN cache                | Static assets           |
| Computation cache        | Memoization             |

Caching requires appropriate expiration and invalidation strategies, particularly for user-specific or frequently changing data.

## 30.12 Memoization in React

React provides several tools for avoiding unnecessary work.

### useMemo

```javascript
const filteredProducts = useMemo(() => {
    return products.filter(product =>
        product.name.includes(search)
    );
}, [products, search]);
```

### useCallback

```javascript
const handleDelete = useCallback(id => {
    setProducts(previous =>
        previous.filter(product => product.id !== id)
    );
}, []);
```

### React.memo

```javascript
const ProductCard = memo(function ProductCard({
    product
}) {
    return <h3>{product.name}</h3>;
});
```

| Feature         | Purpose                              |
| --------------- | ------------------------------------ |
| `useMemo()`     | Cache a calculated value             |
| `useCallback()` | Cache a function reference           |
| `memo()`        | Potentially skip component rendering |

Use these optimizations when they solve an actual performance problem.

## 30.13 Performance Profiling

Performance profiling measures application behaviour to identify bottlenecks.

### Measuring execution time

```javascript
const start = performance.now();

let total = 0;

for (let i = 0; i < 1000000; i++) {
    total += i;
}

const end = performance.now();

console.log(`Execution: ${end - start} ms`);
```

### Core Web Vitals

| Metric | Measures                  | Good threshold |
| ------ | ------------------------- | -------------- |
| LCP    | Largest Contentful Paint  | ≤ 2.5 seconds  |
| INP    | Interaction to Next Paint | ≤ 200 ms       |
| CLS    | Cumulative Layout Shift   | ≤ 0.1          |

These thresholds are generally evaluated at the 75th percentile of real-user page experiences.

### Performance assessment example

**Core Web Vitals playground**

**LCP**

2.1 s — Good

**INP**

180 ms — Good

**CLS**

0.08  — Good

Educational assessment of sample metric values, not a measurement of your website.

### Professional profiling tools

Chrome DevTools Performance and Memory panels, Lighthouse, React DevTools Profiler, Node.js CPU profiling and heap snapshots are useful for diagnosing performance problems.
