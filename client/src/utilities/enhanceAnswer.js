/**
 * Progressive enhancement for sanitised lesson HTML.
 *
 * Adds, in plain DOM (never via string concatenation):
 *  - a Copy button for every fenced code block, copying the ORIGINAL text
 *    including indentation
 *  - a language label from `class="language-xxx"`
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

  const cleanups = [];
  const timers = new Set();

  root.querySelectorAll('pre').forEach((pre) => {
    const shell = document.createElement('div');
    shell.className = 'code-shell';
    pre.replaceWith(shell);
    shell.appendChild(pre);

    const code = pre.querySelector('code');
    const language = detectLanguage(code);
    if (language) {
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
      const text = code ? code.textContent : pre.textContent;
      try {
        await copyText(text ?? '');
        button.textContent = 'Copied';
        button.dataset.state = 'copied';
      } catch {
        button.textContent = 'Copy failed';
      }
      const timer = setTimeout(() => {
        button.textContent = 'Copy';
        delete button.dataset.state;
      }, 1600);
      timers.add(timer);
    };

    button.addEventListener('click', onClick);
    shell.appendChild(button);

    cleanups.push(() => {
      button.removeEventListener('click', onClick);
      shell.replaceWith(pre);
    });
  });

  root.querySelectorAll('table').forEach((table) => {
    if (table.parentElement?.classList.contains('table-scroll')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    table.replaceWith(wrapper);
    wrapper.appendChild(table);
    cleanups.push(() => {
      if (wrapper.parentElement) wrapper.replaceWith(table);
    });
  });

  root.querySelectorAll('a[href]').forEach((anchor) => {
    anchor.setAttribute('rel', 'noopener noreferrer');
    if (/^https?:/i.test(anchor.getAttribute('href') || '')) anchor.setAttribute('target', '_blank');
  });

  return () => {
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
