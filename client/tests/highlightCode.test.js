import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUTO_DETECT_MIN_LENGTH,
  highlightCode,
  normalizeLanguage,
} from '../src/utilities/highlightCode.js';

const JAVA_SAMPLE = `package com.example.demo;

import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

/**
 * Demo controller.
 * @param <T> item type
 */
@RestController
@RequestMapping("/api")
public class DemoController<T> {
  @Autowired
  private List<String> names;
  private Map<String, Integer> counts;

  @Override
  @GetMapping("/items")
  public List<String> items() {
    int limit = 10;
    if (limit > 0) {
      return names.stream()
          .filter(name -> name != null)
          .map(String::toUpperCase)
          .toList();
    } else {
      return List.of();
    }
  }

  record Point(int x, int y) {}

  enum Color { RED, GREEN }

  // single line comment
  /* multi-line
     comment */
  String block = """
      hello
      world
      """;

  void run() {
    try {
      for (String name : names) System.out.println(name);
      while (false) break;
      switch (1) { case 1: return; default: break; }
    } catch (RuntimeException ex) {
      throw ex;
    } finally {
      System.out.println("done");
    }
  }
}`;

test('highlights Java and Spring lesson constructs with the expected classes', async () => {
  const result = await highlightCode(JAVA_SAMPLE, 'java');
  assert.equal(result.language, 'java');
  assert.equal(result.auto, false);
  const html = result.html;

  // package / import
  assert.match(html, /<span class="hljs-keyword">package<\/span> com\.example\.demo;/);
  assert.match(html, /<span class="hljs-keyword">import<\/span> java\.util\.List;/);

  // generics survive as escaped source text
  assert.match(html, /List&lt;String&gt; names;/);
  assert.match(html, /Map&lt;String, Integer&gt; counts;/);
  assert.match(html, /<span class="hljs-title class_">DemoController<\/span>&lt;T&gt;/);

  // annotations (Spring and Java)
  assert.match(html, /<span class="hljs-meta">@RestController<\/span>/);
  assert.match(html, /<span class="hljs-meta">@RequestMapping\(&quot;\/api&quot;\)<\/span>/);
  assert.match(html, /<span class="hljs-meta">@Autowired<\/span>/);
  assert.match(html, /<span class="hljs-meta">@Override<\/span>/);
  assert.match(html, /<span class="hljs-meta">@GetMapping\(&quot;\/items&quot;\)<\/span>/);

  // record and enum
  assert.match(html, /<span class="hljs-keyword">record<\/span> <span class="hljs-title class_">Point<\/span>/);
  assert.match(html, /<span class="hljs-keyword">enum<\/span> <span class="hljs-title class_">Color<\/span>/);

  // lambda and streams stay intact
  assert.match(html, /name -&gt; name != <span class="hljs-literal">null<\/span>/);
  assert.match(html, /\.stream\(\)/);
  assert.match(html, /\.filter\(name -&gt; name/);
  assert.match(html, /\.map\(String::toUpperCase\)/);
  assert.match(html, /\.toList\(\)/);

  // try / catch / finally and other control keywords
  for (const keyword of ['if', 'else', 'return', 'try', 'catch', 'finally', 'for', 'while', 'switch', 'case', 'default', 'break', 'throw']) {
    assert.ok(
      html.includes(`<span class="hljs-keyword hljs-control">${keyword}</span>`),
      `${keyword} should be a control keyword`,
    );
  }

  // text block, line comment, multi-line comment and Javadoc
  assert.match(html, /<span class="hljs-string">&quot;&quot;&quot;[\s\S]*?world[\s\S]*?&quot;&quot;&quot;<\/span>/);
  assert.match(html, /<span class="hljs-comment">\/\/ single line comment<\/span>/);
  assert.match(html, /<span class="hljs-comment">\/\* multi-line/);
  assert.match(html, /<span class="hljs-comment">\/\*\*[\s\S]*?<\/span>/);
  assert.match(html, /<span class="hljs-doctag">@param<\/span>/);
});

test('escapes HTML in source code before adding highlight spans', async () => {
  const result = await highlightCode('String s = "<script>alert(1)</script>";', 'java');
  assert.doesNotMatch(result.html, /<script/i);
  assert.match(result.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
});

test('supports every requested language and keeps plaintext untouched', async () => {
  const cases = [
    ['sql', 'SELECT id, name FROM users WHERE id = 1;', 'sql'],
    ['javascript', 'const add = (a, b) => a + b;', 'javascript'],
    ['json', '{"name":"Suman","active":true}', 'json'],
    ['bash', 'echo "hello $USER"', 'bash'],
    ['html', '<div class="app">Hello</div>', 'xml'],
    ['xml', '<note>Hello</note>', 'xml'],
    ['css', '.app { color: red; }', 'css'],
    ['python', 'def greet(name):\n    return f"Hi {name}"', 'python'],
  ];

  for (const [language, source, expected] of cases) {
    const result = await highlightCode(source, language);
    assert.equal(result.language, expected, language);
    assert.equal(result.auto, false, language);
    assert.ok(result.html, `${language} should produce highlighted HTML`);
  }

  const plain = await highlightCode('just some text', 'plaintext');
  assert.equal(plain.html, null);
  assert.equal(plain.language, 'plaintext');

  const shortUnknown = await highlightCode('x = 1', 'not-a-language');
  assert.equal(shortUnknown.html, null);
  assert.equal(shortUnknown.language, 'plaintext');
});

test('only auto-detects long unknown blocks', async () => {
  assert.ok(JAVA_SAMPLE.length >= AUTO_DETECT_MIN_LENGTH);
  const detected = await highlightCode(JAVA_SAMPLE, '');
  assert.equal(detected.auto, true);
  assert.equal(detected.language, 'java');
  assert.match(detected.html, /hljs-keyword/);

  assert.equal(normalizeLanguage('HTML'), 'xml');
  assert.equal(normalizeLanguage('js'), 'javascript');
  assert.equal(normalizeLanguage('Shell'), 'bash');
});
