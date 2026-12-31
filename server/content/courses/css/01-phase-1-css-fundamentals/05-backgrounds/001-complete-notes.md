---
{
  "schemaVersion": 1,
  "id": "css-phase-1-fundamentals-backgrounds-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 5: CSS Backgrounds — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "CSS",
    "Phase 1",
    "Chapter 5",
    "Backgrounds",
    "Gradients"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 5: CSS Backgrounds",
  "difficulty": "beginner",
  "estimatedMinutes": 18
}
---
Backgrounds control what appears behind an element's content: solid colours, images, gradients and multiple layers. This chapter covers the main background properties, gradients and the shorthand syntax.

## 5.1 background-color

Sets the background colour of an element.

```css
body {
    background-color: #121212;
}

.card {
    background-color: #1e1f23;
}
```

Always consider contrast between text and background colours. A background colour is also a useful fallback when a background image fails to load.

## 5.2 background-image

Adds an image or gradient as an element's background.

```css
.hero {
    background-image: url("background.jpg");
}
```

The URL is resolved relative to the CSS file's location. If the image fails to load, the element's `background-color` remains visible.

## 5.3 background-repeat

Controls whether a background image repeats.

| Value | Description |
| --- | --- |
| `repeat` | Repeats horizontally and vertically |
| `repeat-x` | Repeats horizontally |
| `repeat-y` | Repeats vertically |
| `no-repeat` | Does not repeat |
| `space` | Repeats with spacing |
| `round` | Resizes tiles to fit |

```css
.pattern {
    background-image: url("pattern.svg");
    background-repeat: repeat-x;
}
```

## 5.4 background-position

Controls the position of the background image.

```css
.hero {
    background-position: center;
}
```

Other values include `top`, `bottom`, `left`, `right`, `center` and percentage or length values.

```css
.hero {
    background-position: center center;
}

.thumbnail {
    background-position: right 10px bottom 10px;
}
```

## 5.5 background-size

Controls the size of a background image.

| Value | Behaviour |
| --- | --- |
| `auto` | Original image size |
| `cover` | Fills the area, may crop |
| `contain` | Entire image visible |
| `100% 100%` | Stretches to fit |

```css
.hero {
    background-image: url("hero.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}
```

`cover` is common for hero banners because it fills the container without distortion, though parts of the image may be cropped. `contain` ensures the entire image is visible but may leave empty space around it.

## 5.6 background-attachment

Determines how a background behaves during scrolling.

| Value | Description |
| --- | --- |
| `scroll` | Scrolls with the element |
| `fixed` | Fixed relative to the viewport |
| `local` | Scrolls with the element's contents |

```css
body {
    background-image: url("background.jpg");
    background-attachment: fixed;
}
```

Fixed backgrounds can cause performance and usability issues on mobile devices, so test carefully and prefer modern alternatives where appropriate.

## 5.7 Multiple Backgrounds

CSS supports multiple background layers separated by commas.

```css
.hero {
    background-image:
        linear-gradient(
            rgb(0 0 0 / 60%),
            rgb(0 0 0 / 60%)
        ),
        url("background.jpg");

    background-size: cover;
    background-position: center;
}
```

The first background is drawn above subsequent backgrounds. This technique is useful for adding dark overlays to hero sections so white text stays readable over photos.

You can also control each layer's size and position independently:

```css
.hero {
    background-image:
        linear-gradient(rgb(15 23 42 / 70%), rgb(15 23 42 / 70%)),
        url("hero.jpg");
    background-size: cover, cover;
    background-position: center, center;
    background-repeat: no-repeat, no-repeat;
}
```

## 5.8 Linear Gradients

A linear gradient creates a smooth transition between colours along a straight line.

```css
.hero {
    background: linear-gradient(
        135deg,
        #2563eb,
        #9333ea
    );
}
```

### Gradient generator example

The original lesson includes a gradient generator with linear, radial and conic options. Its default linear gradient is:

- First colour: `#004687`
- Second colour: `#6900AA`
- Angle: `135°`

```css
.hero {
    background: linear-gradient(135deg, #004687, #6900AA);
}
```

You can add multiple colour stops and explicit positions:

```css
.banner {
    background: linear-gradient(
        90deg,
        #0f172a 0%,
        #2563eb 50%,
        #7c3aed 100%
    );
}
```

## 5.9 Radial Gradients

A radial gradient spreads colours outward from a central point.

```css
.spotlight {
    background: radial-gradient(
        circle,
        #00bfff,
        #004687
    );
}
```

Radial gradients are useful for spotlights, glowing buttons and subtle decorative backgrounds.

## 5.10 Conic Gradients

A conic gradient rotates colours around a central point.

```css
.color-wheel {
    background: conic-gradient(
        red,
        yellow,
        green,
        blue,
        red
    );
}
```

Conic gradients are useful for pie-chart-like graphics, colour wheels and decorative rings.

## 5.11 Background Shorthand Property

Multiple background properties can be combined into one declaration.

```css
.hero {
    background: #121212 url("hero.jpg")
                no-repeat center / cover;
}
```

Here `#121212` is the colour, `url("hero.jpg")` is the image, `no-repeat` is the repeat rule, `center` is the position and `/ cover` sets the size after the position.

The full shorthand order is: background-color, background-image, background-repeat, background-attachment, background-position / background-size. Because omitted longhands reset to their initial values, use shorthand carefully when overriding only one background property.

## Mini-Project: Hero Banner with Layered Background

Build a responsive hero banner using a solid fallback colour, a cover background image layer, a dark gradient overlay and white content.

Requirements:

1. Give the hero a fallback `background-color` plus `background-image` with a gradient overlay over an image.
2. Use `background-size: cover`, `background-position: center` and `background-repeat: no-repeat`.
3. Center the content with padding and make the heading readable at narrow widths.
4. Add a decorative conic-gradient badge or radial-gradient glow in a child element.
5. Use the `background` shorthand in a secondary button and verify which longhands it resets.

Acceptance checklist:

- Text remains readable over the background at different viewport widths.
- The fallback colour is visible if the image URL is broken.
- The overlay layer sits above the photo and below the text.
- No horizontal scrolling appears at 320px width.
- The shorthand syntax uses a slash before the background size, such as `center / cover`.

## Key Points to Remember

- `background-color` sets a solid background and works well as a fallback.
- `background-image` accepts images and gradients and can stack multiple layers separated by commas.
- `background-repeat` controls tiling; `no-repeat`, `repeat-x` and `repeat-y` are common values.
- `background-position` places the image; `background-size` controls `cover`, `contain`, `auto` or explicit dimensions.
- The first layer in a multi-background list is painted on top.
- `linear-gradient()` transitions along a line, `radial-gradient()` radiates outward and `conic-gradient()` rotates around a point.
- Gradients are images, so they belong in `background-image` or the `background` shorthand.
- The shorthand resets omitted background longhands to initial values.

## Common Mistakes

| Mistake | Correction |
| --- | --- |
| Using only a background image with no fallback colour | Add a readable `background-color` fallback |
| Confusing `cover` and `contain` | Use `cover` to fill (may crop) and `contain` to show the entire image |
| Using a wrong relative URL path | Remember URLs resolve from the CSS file, not the HTML file |
| Writing `background-size: cover` inside the shorthand without a slash | Use `center / cover` after position in shorthand |
| Placing multiple backgrounds without commas | Separate layers with commas and keep matching size/position lists aligned |
| Adding a dark overlay as a separate positioned element when a gradient layer is enough | Use a gradient layer above the image |
| Using `background-attachment: fixed` on mobile without testing | Test performance and scrolling behaviour on real mobile viewports |
| Expecting `background` shorthand to preserve other background longhands | List any needed values or use longhand properties |

## Practice Tasks

1. Set a solid background colour on the page and on a card, ensuring readable contrast.
2. Create a repeating pattern with `repeat-x` and a non-repeating image with `no-repeat`.
3. Center a background image and compare `cover` with `contain` at different container sizes.
4. Create a three-colour linear gradient at `135deg`.
5. Build a radial spotlight and a conic colour wheel.
6. Stack a dark gradient overlay above a background image and add white text.
7. Rewrite a set of longhand background declarations as a shorthand declaration and check the computed styles.
8. Build the Hero Banner mini project and test it at mobile and desktop widths.

## Interview Questions

**1. What is the difference between `background-color` and `background-image`?**  
`background-color` fills the element with a solid colour, while `background-image` places an image or gradient layer behind the content.

**2. What is the difference between `cover` and `contain` for `background-size`?**  
`cover` scales the image to fill the entire background area and may crop parts of it. `contain` scales the image so the entire image fits and may leave empty space.

**3. How does `background-repeat` work?**  
It controls whether a background image tiles horizontally, vertically, both ways or not at all, and can also use `space` or `round` for spacing/resizing tiles.

**4. What does `background-position: center` do?**  
Centers the background image within the element's background positioning area.

**5. What is a linear gradient?**  
A gradient that creates a smooth transition between colour stops along a straight line at a specified angle or direction.

**6. What is the difference between linear and radial gradients?**  
Linear gradients transition along a straight line; radial gradients spread outward from a centre point, often in a circle or ellipse.

**7. Can CSS use multiple background images?**  
Yes. Provide comma-separated background layers; the first layer is drawn on top of later layers.

**8. How do you add a dark overlay over a hero image with CSS?**  
Add a `linear-gradient()` layer with semi-transparent dark colours before the image layer in `background-image`.

**9. What is the order of values in the `background` shorthand?**  
The common order is colour, image, repeat, attachment and position / size, though omitted values reset to initial values.

**10. What is `background-attachment: fixed` used for?**  
It fixes the background relative to the viewport while content scrolls, though it should be tested carefully for performance and mobile behaviour.

## Quick Revision Checklist

- [ ] I can set `background-color` and `background-image`.
- [ ] I can control repeat, position, size and attachment.
- [ ] I can use multiple background layers with correct stacking order.
- [ ] I can write linear, radial and conic gradients.
- [ ] I can add a readable overlay over a background image.
- [ ] I can use the `background` shorthand correctly.
- [ ] I know why fallback colours and contrast checks matter.
- [ ] I built the Hero Banner mini project.
