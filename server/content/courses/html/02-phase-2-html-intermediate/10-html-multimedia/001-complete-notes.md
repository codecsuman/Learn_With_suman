---
{
  "schemaVersion": 1,
  "id": "html-phase-2-intermediate-html-multimedia-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 10: HTML Multimedia — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": ["HTML", "Phase 2", "Chapter 10", "Multimedia", "Audio", "Video"],
  "role": "lesson",
  "topicGroup": "Chapter 10: HTML Multimedia",
  "difficulty": "beginner",
  "estimatedMinutes": 12
}
---
## 10.1 Audio Element

The `<audio>` element embeds audio files.

```html
<audio controls>
    <source src="music.mp3" type="audio/mpeg">
    <source src="music.ogg" type="audio/ogg">
    Your browser does not support audio.
</audio>
```

## 10.2 Video Element

```html
<video controls width="640" poster="thumbnail.jpg">
    <source src="lesson.mp4" type="video/mp4">
    <source src="lesson.webm" type="video/webm">
    Your browser does not support video.
</video>
```

The text between the tags is fallback content shown only when the browser does not support the element.

## 10.3 Multimedia Attributes

| Attribute | Purpose |
| --- | --- |
| `controls` | Displays playback controls |
| `autoplay` | Requests automatic playback |
| `muted` | Mutes sound initially |
| `loop` | Repeats playback |
| `preload` | Resource loading hint (`none`, `metadata`, `auto`) |
| `poster` | Video preview image |
| `playsinline` | Requests inline video playback on mobile |

Browsers frequently block autoplay with sound. Avoid unnecessary autoplay because it can negatively affect accessibility and user experience.

## 10.4 Source Element

The `<source>` element provides alternative media resources.

```html
<video controls>
    <source src="video.webm" type="video/webm">
    <source src="video.mp4" type="video/mp4">
</video>
```

The browser selects the first compatible source it supports. Put modern or preferred formats first and a widely supported fallback last.

## 10.5 Track Element

The `<track>` element provides timed text such as captions and subtitles.

```html
<video controls>
    <source src="lesson.mp4" type="video/mp4">

    <track
        src="captions-en.vtt"
        kind="captions"
        srclang="en"
        label="English"
        default
    >
</video>
```

### Captions vs subtitles

- **Captions** include spoken dialogue and relevant sound information (useful for deaf or hard-of-hearing users).
- **Subtitles** generally focus on spoken dialogue, often translated into another language.

Track files use the **WebVTT (`.vtt`)** format. Common `kind` values include `captions`, `subtitles`, `descriptions`, `chapters` and `metadata`.

## 10.6 Iframe Element

An iframe embeds another document within a webpage.

```html
<iframe
    src="https://example.com"
    title="Example website"
    width="600"
    height="400"
    loading="lazy"
></iframe>
```

Some websites prohibit iframe embedding through their security policies (for example, `X-Frame-Options` or Content Security Policy `frame-ancestors`).

### Important iframe attributes

| Attribute | Purpose |
| --- | --- |
| `title` | Accessible name for the embedded frame |
| `sandbox` | Restricts what the embedded content can do |
| `allow` | Delegates permissions such as camera or fullscreen |
| `loading` | Lazy-load the iframe |
| `referrerpolicy` | Controls referrer information sent |

## 10.7 Embedding YouTube Videos

```html
<iframe
    width="560"
    height="315"
    src="https://www.youtube.com/embed/VIDEO_ID"
    title="HTML tutorial video"
    loading="lazy"
    allowfullscreen
></iframe>
```

Replace `VIDEO_ID` with the actual YouTube video ID. Always include a descriptive `title` attribute for accessibility.

## Key Points to Remember

- Use `<audio>` and `<video>` with `controls` so users can operate playback.
- Provide multiple `<source>` alternatives for compatibility.
- Add `<track>` captions for prerecorded video/audio.
- Always give iframes a `title` and consider `sandbox`.
- Avoid autoplaying sound; browsers often block it anyway.

## Common Mistakes

- Omitting `controls`, making media impossible to play.
- Using only one media format without fallback sources.
- Forgetting captions/tracks for video content.
- Adding an iframe without a `title`.
- Embedding untrusted pages without `sandbox`.

## Practice Tasks

1. Add an `<audio>` player with two source formats and fallback text.
2. Add a `<video>` player with `controls`, a `poster` and two sources.
3. Add a WebVTT captions track to a video.
4. Embed a YouTube video with `title`, `loading="lazy"` and `allowfullscreen`.

## Interview Questions

1. **Why use `<source>` inside `<audio>` or `<video>`?** — To offer multiple formats so the browser can choose one it supports.
2. **What is the purpose of `<track>`?** — To provide timed text such as captions or subtitles via WebVTT.
3. **What is the difference between captions and subtitles?** — Captions include dialogue plus sound information; subtitles usually translate dialogue.
4. **Why is the `title` attribute important on an iframe?** — It provides an accessible name describing the embedded content.
5. **What does `sandbox` do on an iframe?** — It restricts the embedded document's capabilities for security.

## Quick Revision Checklist

- [ ] I can embed audio and video with controls and fallback sources.
- [ ] I know the main multimedia attributes.
- [ ] I can add captions with `<track>`.
- [ ] I can embed iframes safely with `title`, `loading` and `sandbox`.
- [ ] I can embed a YouTube video with the correct URL format.
