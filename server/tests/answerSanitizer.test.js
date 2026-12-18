import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeAnswerHtml } from '../src/services/answerSanitizer.js';

test('keeps only language-* on code and hljs-* spans inside code', () => {
  const input = [
    '<pre><code class="language-java extra">',
    '<span class="hljs-keyword" onclick="alert(1)" style="color:red">public</span> ',
    '<span class="hljs-title function_">main</span>',
    '</code></pre>',
  ].join('');
  const clean = sanitizeAnswerHtml(input);

  assert.equal(
    clean,
    '<pre><code class="language-java"><span class="hljs-keyword">public</span> <span class="hljs-title function_">main</span></code></pre>',
  );
});

test('unwraps spans outside code and span classes that are not hljs-*', () => {
  const input = [
    '<p><span class="hljs-keyword">outside</span> <span class="evil">bad</span></p>',
    '<pre><code class="language-java"><span class="evil">code</span></code></pre>',
  ].join('');
  const clean = sanitizeAnswerHtml(input);

  assert.equal(clean, '<p>outside bad</p><pre><code class="language-java">code</code></pre>');
});

test('malicious HTML inside a code block is removed or stays escaped', () => {
  const malicious = [
    '<pre><code class="language-java">',
    '<span class="hljs-keyword evil" onclick="alert(1)" style="color:red">public</span>',
    '<script>alert(1)</script>',
    '<img src="x" onerror="alert(2)">',
    '<a href="https://example.test">link</a>',
    '<strong>bold</strong>',
    '</code></pre>',
  ].join('');
  const clean = sanitizeAnswerHtml(malicious);

  assert.equal(clean, '<pre><code class="language-java"><span class="hljs-keyword">public</span>linkbold</code></pre>');
  assert.doesNotMatch(clean, /script|onclick|onerror|style=|<img|<strong|evil/i);
  assert.doesNotMatch(clean, /<span[^>]+(?:src|href|on)/i);

  const escaped = '<pre><code class="language-java">&lt;script&gt;alert(1)&lt;/script&gt;</code></pre>';
  assert.equal(sanitizeAnswerHtml(escaped), escaped);
});

test('leaves ordinary sanitised markup unchanged when there is no code or span', () => {
  const input = '<h2>HashMap</h2><p>Hello <strong>world</strong> &amp; friends.</p>';
  assert.equal(sanitizeAnswerHtml(input), input);
});
