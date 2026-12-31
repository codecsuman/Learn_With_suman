---
{
  "schemaVersion": 1,
  "id": "html-phase-2-intermediate-html-images-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 6: HTML Images — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 2", "Chapter 6", "Images"],
  "role": "lesson",
  "topicGroup": "Chapter 6: HTML Images",
  "difficulty": "beginner",
  "estimatedMinutes": 12
}
---
## 6.1 Image Tag

The `<img>` element embeds an image into a webpage.

```html
<img src="photo.jpg" alt="Mountain landscape">
```

It is a **void element** — it has no closing tag and cannot contain child content.

## 6.2 Image Attributes

| Attribute | Purpose |
| --- | --- |
| `src` | Image resource location |
| `alt` | Text alternative |
| `width` | Image width |
| `height` | Image height |
| `loading` | Controls lazy or eager loading |
| `srcset` | Provides alternative image resources |
| `sizes` | Describes expected display width |
| `decoding` | Image decoding preference |
| `fetchpriority` | Resource fetching priority hint |

```html
<img
    src="profile.jpg"
    alt="Profile photograph"
    width="300"
    height="300"
>
```

Providing `width` and `height` helps browsers reserve space and reduce **layout shifts**.

### The alt attribute

- Describe informative images clearly and concisely.
- Use `alt=""` for purely decorative images so screen readers skip them.
- Never use `alt` for keyword stuffing.
- If an image fails to load, the `alt` text is displayed in its place.

## 6.3 Relative and Absolute Image Paths

```html
<!-- Relative path -->
<img src="./images/photo.jpg" alt="Landscape">

<!-- Absolute URL -->
<img src="https://example.com/photo.jpg"
     alt="Landscape">
```

| Path Type | Example | Behaviour |
| --- | --- | --- |
| Relative | `images/photo.jpg` | Resolved from the current document or base URL |
| Root-relative | `/images/photo.jpg` | Resolved from the website root |
| Absolute | `https://example.com/photo.jpg` | Full URL with protocol and domain |

## 6.4 Responsive Images

Responsive images allow the browser to choose an appropriate resource for the user's device.

```html
<img
    src="photo-800.jpg"
    srcset="
        photo-400.jpg 400w,
        photo-800.jpg 800w,
        photo-1200.jpg 1200w
    "
    sizes="(max-width: 600px) 100vw, 600px"
    alt="Mountain landscape"
    width="1200"
    height="800"
>
```

How it works:

- `srcset` lists available image files and their intrinsic widths.
- `sizes` tells the browser how wide the image will display at different viewport conditions.
- The browser chooses a suitable resource based on viewport width, device pixel density and network conditions.

For responsive visual sizing, use CSS:

```css
img {
    max-width: 100%;
    height: auto;
}
```

## 6.5 Picture Element

The `<picture>` element provides alternative images for different formats or layouts.

```html
<picture>
    <source srcset="photo.avif" type="image/avif">
    <source srcset="photo.webp" type="image/webp">
    <img src="photo.jpg" alt="Mountain landscape">
</picture>
```

It is useful for **format fallback** and **art direction**. The browser picks the first supported `<source>` that matches; the `<img>` is the fallback and must always be included.

## 6.6 Figure and Figcaption

```html
<figure>
    <img src="mountain.jpg" alt="Snow-covered mountain">
    <figcaption>Figure 1: Mountain landscape</figcaption>
</figure>
```

- `figure` represents self-contained content such as an image, diagram or code sample.
- `figcaption` provides a caption or description for that content.

## 6.7 Image Formats

| Format | Best Use | Transparency |
| --- | --- | --- |
| JPG/JPEG | Photographs | No |
| PNG | Screenshots and transparent graphics | Yes |
| SVG | Icons, logos and vector graphics | Yes |
| WebP | Optimized web images | Yes |
| AVIF | Highly compressed modern images | Yes |
| GIF | Simple animations | Limited |

### Choosing a format

- Use **WebP** or **AVIF** when broad modern browser support is acceptable.
- Use **SVG** for icons and logos that should stay sharp at any size.
- Use **PNG** when you need transparency or lossless screenshots.
- Use **JPEG** for photographs when smaller file size matters more than transparency.

## 6.8 Lazy Loading

Lazy loading delays loading off-screen images until they are likely to be needed.

```html
<img
    src="gallery.jpg"
    alt="Photo gallery"
    loading="lazy"
    width="800"
    height="600"
>
```

Avoid lazy loading important **above-the-fold** images, especially the main hero image. Use `loading="eager"` or leave the default for critical images.

## Key Points to Remember

- `<img>` always needs a meaningful `src` and usually a meaningful `alt`.
- Always set `width` and `height` to avoid layout shift.
- Use `srcset` and `sizes` for responsive images.
- Use `<picture>` for format fallback or art direction.
- Use `loading="lazy"` for below-the-fold images.

## Common Mistakes

- Omitting the `alt` attribute or writing meaningless text such as `alt="image"`.
- Adding `alt` text to purely decorative images instead of `alt=""`.
- Lazy loading the hero image and slowing down the largest contentful paint.
- Stretching images with CSS instead of using properly sized sources.
- Linking to images with broken relative paths.

## Practice Tasks

1. Create an image gallery with three images that each use descriptive `alt` text.
2. Add `width` and `height` to every image and make them responsive with CSS.
3. Build a `<picture>` element with AVIF, WebP and JPEG fallback.
4. Wrap a figure and caption with `<figure>` and `<figcaption>`.

## Interview Questions

1. **Why is the `alt` attribute important?** — It provides a text alternative for screen readers, search engines and when images fail to load.
2. **What is the difference between `srcset` and `<picture>`?** — `srcset` lets the browser choose a resolution or size; `<picture>` is used for art direction or format fallback.
3. **How do `width` and `height` attributes improve performance?** — They let the browser reserve space and reduce layout shifts.
4. **When should `loading="lazy"` be used?** — For images that are below the fold so they load only when needed.
5. **What is the purpose of `<figcaption>`?** — It provides a caption for self-contained content inside `<figure>`.

## Quick Revision Checklist

- [ ] I can embed images with `src` and meaningful `alt` text.
- [ ] I understand relative, root-relative and absolute paths.
- [ ] I can build responsive images with `srcset`, `sizes` and `<picture>`.
- [ ] I can use `<figure>` and `<figcaption>` correctly.
- [ ] I know when to use JPEG, PNG, SVG, WebP and AVIF.
- [ ] I can apply lazy loading appropriately.
