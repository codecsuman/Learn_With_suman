import { highlightCode } from './highlightCode.js';

const STAR_ONLY_CELL = /^[\s\u2605\u2606\u2b50\u2728\u2729\u272a\u272b\u272c\u272d\u272e\u272f]+$/u;

/**
 * Progressive enhancement for sanitised lesson HTML.
 *
 * Adds, in plain DOM (never via string concatenation):
 *  - a Copy button for every fenced code block, copying the ORIGINAL text
 *    including indentation
 *  - a language label from `class="language-xxx"`
 *  - lazy syntax highlighting when a code block approaches the viewport
 *  - a horizontal scroll wrapper for wide tables
 *  - safe link attributes
 *
 * Returns a cleanup function.
 */
function detectLanguage(code) {
  if (!code) return '';
  const fromClass = /(?:^|\s)language-([\w+#.-]+)/i.exec(code.className || '');
  if (fromClass) return fromClass[1].toLowerCase();
  const explicit = code.getAttribute('data-language');
  return explicit ? explicit.toLowerCase() : '';
}

function alreadyHasHighlightSpans(code) {
  if (!code) return false;
  return Array.from(code.querySelectorAll('span')).some((span) =>
    Array.from(span.classList).some((name) => name.startsWith('hljs-')),
  );
}

export async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  textarea.remove();
  if (!ok) throw new Error('Copy command was rejected by the browser.');
}

export function enhanceAnswer(root) {
  if (!root) return () => {};

  let disposed = false;
  const cleanups = [];
  const timers = new Set();
  const pendingHighlights = new Map();

  const highlightBlock = (code, language) => {
    if (disposed || !code || !code.isConnected) return;
    if (code.dataset.highlighted) return;
    if (alreadyHasHighlightSpans(code)) {
      code.dataset.highlighted = 'true';
      return;
    }

    code.dataset.highlighted = 'pending';
    const source = code.textContent ?? '';
    if (!source.trim()) {
      code.dataset.highlighted = 'true';
      return;
    }

    highlightCode(source, language)
      .then((result) => {
        if (disposed || !code.isConnected) return;
        // highlight.js escapes the source before wrapping it in its own spans.
        if (result.html) code.innerHTML = result.html;
        if (result.language) code.dataset.highlightLanguage = result.language;
        code.dataset.highlighted = 'true';
      })
      .catch(() => {
        if (!disposed && code.isConnected) code.dataset.highlighted = 'plain';
      });
  };

  const canObserve = typeof IntersectionObserver === 'function';
  let observer = null;
  if (canObserve) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const block = pendingHighlights.get(entry.target);
          pendingHighlights.delete(entry.target);
          observer.unobserve(entry.target);
          if (block) highlightBlock(block.code, block.language);
        }
      },
      { rootMargin: '240px 0px' },
    );
    cleanups.push(() => {
      observer.disconnect();
      pendingHighlights.clear();
    });
  }

  root.querySelectorAll('pre').forEach((pre) => {
    const shell = document.createElement('div');
    shell.className = 'code-shell';
    pre.replaceWith(shell);
    shell.appendChild(pre);
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', 'Code example, scroll horizontally for long lines');

    const code = pre.querySelector('code');
    const language = detectLanguage(code);
    if (language) {
      shell.dataset.lang = language;
      const label = document.createElement('span');
      label.className = 'code-lang';
      label.textContent = language;
      shell.appendChild(label);
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-copy';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy code to clipboard');

    const onClick = async () => {
      // textContent returns plain text even after spans are inserted.
      const text = code ? code.textContent : pre.textContent;
      try {
        await copyText(text ?? '');
        button.textContent = 'Copied';
        button.dataset.state = 'copied';
      } catch {
        button.textContent = 'Copy failed';
      }
      const timer = setTimeout(() => {
        timers.delete(timer);
        button.textContent = 'Copy';
        delete button.dataset.state;
      }, 1600);
      timers.add(timer);
    };

    button.addEventListener('click', onClick);
    shell.appendChild(button);

    if (code) {
      if (observer) {
        pendingHighlights.set(pre, { code, language });
        observer.observe(pre);
      } else {
        highlightBlock(code, language);
      }
    }

    cleanups.push(() => {
      button.removeEventListener('click', onClick);
      shell.replaceWith(pre);
    });
  });

  root.querySelectorAll('table').forEach((table) => {
    if (table.parentElement?.classList.contains('table-scroll')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', 'Learning table, scroll horizontally for more columns');
    table.replaceWith(wrapper);
    wrapper.appendChild(table);
    cleanups.push(() => {
      if (wrapper.parentElement) wrapper.replaceWith(table);
    });
  });

  // Keep star-only rating cells (e.g. importance columns) as one unbroken run.
  root.querySelectorAll('td, th').forEach((cell) => {
    if (!STAR_ONLY_CELL.test(cell.textContent ?? '')) return;
    cell.classList.add('rating-stars');
  });

  root.querySelectorAll('a[href]').forEach((anchor) => {
    anchor.setAttribute('rel', 'noopener noreferrer');
    if (/^https?:/i.test(anchor.getAttribute('href') || '')) anchor.setAttribute('target', '_blank');
  });

  return () => {
    disposed = true;
    timers.forEach((timer) => clearTimeout(timer));
    timers.clear();
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        /* the node may already be detached */
      }
    });
  };
}
