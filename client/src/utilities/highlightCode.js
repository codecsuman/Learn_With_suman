/**
 * Lazy syntax highlighter for lesson code blocks.
 *
 * Only highlight.js core and the languages used by lessons are imported, and
 * the whole bundle is loaded on demand the first time a code block approaches
 * the viewport. Highlight.js escapes the source text before adding its own
 * `hljs-*` spans, so the returned HTML is safe to insert with innerHTML.
 */

export const SUPPORTED_LANGUAGES = [
  'java',
  'sql',
  'javascript',
  'json',
  'bash',
  'xml',
  'css',
  'python',
  'plaintext',
];

export const AUTO_DETECT_MIN_LENGTH = 240;

const SUPPORTED = new Set(SUPPORTED_LANGUAGES);
const DETECTABLE = SUPPORTED_LANGUAGES.filter((language) => language !== 'plaintext');

const LANGUAGE_ALIASES = {
  js: 'javascript',
  mjs: 'javascript',
  cjs: 'javascript',
  jsx: 'javascript',
  ts: 'javascript',
  tsx: 'javascript',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  py: 'python',
  python3: 'python',
  html: 'xml',
  htm: 'xml',
  xhtml: 'xml',
  svg: 'xml',
  xml: 'xml',
  jsonc: 'json',
  json5: 'json',
  mysql: 'sql',
  postgres: 'sql',
  postgresql: 'sql',
  plsql: 'sql',
  text: 'plaintext',
  txt: 'plaintext',
  plain: 'plaintext',
  plaintext: 'plaintext',
};

/* Highlight.js emits every Java control keyword as `hljs-keyword`. The extra
   class lets CSS give control keywords their own VS Code colour. */
const CONTROL_KEYWORDS = new Set([
  'assert',
  'await',
  'break',
  'case',
  'catch',
  'continue',
  'default',
  'do',
  'elif',
  'else',
  'except',
  'finally',
  'for',
  'if',
  'match',
  'raise',
  'return',
  'switch',
  'synchronized',
  'throw',
  'throws',
  'try',
  'when',
  'while',
  'with',
  'yield',
]);

let highlighterPromise = null;

function loadHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = Promise.all([
      import('highlight.js/lib/core'),
      import('highlight.js/lib/languages/java'),
      import('highlight.js/lib/languages/sql'),
      import('highlight.js/lib/languages/javascript'),
      import('highlight.js/lib/languages/json'),
      import('highlight.js/lib/languages/bash'),
      import('highlight.js/lib/languages/xml'),
      import('highlight.js/lib/languages/css'),
      import('highlight.js/lib/languages/python'),
      import('highlight.js/lib/languages/plaintext'),
    ])
      .then(([core, java, sql, javascript, json, bash, xml, css, python, plaintext]) => {
        const hljs = core.default;
        hljs.registerLanguage('java', java.default);
        hljs.registerLanguage('sql', sql.default);
        hljs.registerLanguage('javascript', javascript.default);
        hljs.registerLanguage('json', json.default);
        hljs.registerLanguage('bash', bash.default);
        hljs.registerLanguage('xml', xml.default);
        hljs.registerLanguage('css', css.default);
        hljs.registerLanguage('python', python.default);
        hljs.registerLanguage('plaintext', plaintext.default);
        return hljs;
      })
      .catch((error) => {
        highlighterPromise = null;
        throw error;
      });
  }
  return highlighterPromise;
}

export function normalizeLanguage(value) {
  const raw = String(value ?? '').trim().toLowerCase();
  if (!raw) return '';
  return LANGUAGE_ALIASES[raw] ?? raw;
}

function addControlKeywordClass(html) {
  return html.replace(/<span class="hljs-keyword">([^<]*)<\/span>/g, (match, word) => {
    if (!CONTROL_KEYWORDS.has(word.trim().toLowerCase())) return match;
    return `<span class="hljs-keyword hljs-control">${word}</span>`;
  });
}

/* Highlight.js auto-detection is intentionally only a fallback for long blocks
   without a language. A few common signatures make the main lesson languages
   deterministic before falling back to the library's relevance scores. */
function inferLanguage(text) {
  const trimmed = text.trimStart();
  if (/^[[{]/.test(trimmed)) {
    try {
      JSON.parse(text);
      return 'json';
    } catch {
      /* not JSON */
    }
  }
  if (/^<\?xml\b|^<[a-z!/]/i.test(trimmed)) return 'xml';
  if (/^(?:SELECT|WITH|INSERT\s+INTO|UPDATE\s+\w+\s+SET|DELETE\s+FROM|CREATE\s+(?:TABLE|INDEX|VIEW)|ALTER\s+TABLE)\b/i.test(trimmed)) {
    return 'sql';
  }
  if (
    /(?:^|\n)\s*package\s+[\w.]+\s*;|(?:^|\n)\s*import\s+(?:java|javax|jakarta|org\.springframework)\.|(?:^|\n)\s*public\s+(?:final\s+|abstract\s+)?(?:class|interface|enum|record)\b|@(?:Override|RestController|SpringBootApplication|Autowired|GetMapping|PostMapping|RequestMapping)\b/.test(
      text,
    )
  ) {
    return 'java';
  }
  if (/(?:^|\n)\s*(?:async\s+)?def\s+\w+\s*\([^)]*\)\s*:/m.test(text)) return 'python';
  if (/^#!.*\b(?:ba|z)?sh\b/m.test(text) || /(?:^|\n)\s*echo\s+/.test(text)) return 'bash';
  if (/\b(?:const|let|var|function)\s+\w+|=>/.test(text)) return 'javascript';
  if (/[.#]?[a-z][\w-]*(?:[ ,>]+[.#]?[a-z][\w-]*)*\s*\{[^{}]*[a-z-]+\s*:\s*[^;{}]+;?\s*\}/i.test(text)) {
    return 'css';
  }
  return '';
}

/**
 * Highlights one block. Returns `html: null` when the block is plaintext so
 * the caller can leave the DOM untouched.
 */
export async function highlightCode(source, language) {
  const text = String(source ?? '');
  const requested = normalizeLanguage(language);
  const known = SUPPORTED.has(requested) ? requested : '';

  if (known === 'plaintext') return { html: null, language: 'plaintext', auto: false };

  const shouldAutoDetect = !known && text.trim().length >= AUTO_DETECT_MIN_LENGTH;
  if (!known && !shouldAutoDetect) return { html: null, language: 'plaintext', auto: false };

  const hljs = await loadHighlighter();

  if (known) {
    const result = hljs.highlight(text, { language: known, ignoreIllegals: true });
    return { html: addControlKeywordClass(result.value), language: known, auto: false };
  }

  const inferred = inferLanguage(text);
  if (inferred) {
    const result = hljs.highlight(text, { language: inferred, ignoreIllegals: true });
    return { html: addControlKeywordClass(result.value), language: inferred, auto: true };
  }

  const detected = hljs.highlightAuto(text, DETECTABLE);
  if (!detected.language || !detected.relevance) {
    return { html: null, language: 'plaintext', auto: false };
  }
  return {
    html: addControlKeywordClass(detected.value),
    language: detected.language,
    auto: true,
  };
}
