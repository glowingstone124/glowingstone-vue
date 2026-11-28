import { Marked } from 'marked';
import type { HLJSApi } from 'highlight.js';

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

interface MathEntry {
  tex: string;
  displayMode: boolean;
}

interface SanitizerConfig {
  elements: string[];
  attributes: string[];
}

type ElementWithSetHTML = HTMLElement & {
  setHTML: (html: string, options?: { sanitizer?: SanitizerConfig }) => void;
};

const ALLOWED_ELEMENTS = [
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p', 'br', 'hr', 'blockquote',
  'ul', 'ol', 'li',
  'a', 'strong', 'em', 'b', 'i', 'u', 's', 'del', 'ins', 'sup', 'sub', 'kbd', 'mark',
  'pre', 'code', 'span', 'div',
  'figure', 'figcaption',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption',
  'img',
];

const ALLOWED_ATTRIBUTES = [
  'class', 'id', 'href', 'src', 'alt', 'title', 'target', 'rel',
  'loading', 'decoding', 'width', 'height', 'tabindex', 'role', 'scope',
];

let domPurifyPromise: Promise<(typeof import('dompurify'))['default']> | null = null;
let hljsPromise: Promise<HLJSApi> | null = null;
let katexPromise: Promise<(typeof import('katex'))['default']> | null = null;

function loadDOMPurify() {
  domPurifyPromise ??= import('dompurify').then((mod) => mod.default ?? mod);
  return domPurifyPromise;
}

function loadHighlightJS(): Promise<HLJSApi> {
  hljsPromise ??= Promise.all([
    import('highlight.js/lib/core'),
    import('highlight.js/styles/github-dark.css'),
    import('highlight.js/lib/languages/bash'),
    import('highlight.js/lib/languages/c'),
    import('highlight.js/lib/languages/cpp'),
    import('highlight.js/lib/languages/css'),
    import('highlight.js/lib/languages/go'),
    import('highlight.js/lib/languages/java'),
    import('highlight.js/lib/languages/javascript'),
    import('highlight.js/lib/languages/json'),
    import('highlight.js/lib/languages/kotlin'),
    import('highlight.js/lib/languages/plaintext'),
    import('highlight.js/lib/languages/python'),
    import('highlight.js/lib/languages/rust'),
    import('highlight.js/lib/languages/sql'),
    import('highlight.js/lib/languages/typescript'),
    import('highlight.js/lib/languages/x86asm'),
    import('highlight.js/lib/languages/xml'),
    import('highlight.js/lib/languages/yaml'),
  ]).then(
    ([
      coreMod,
      _css,
      bash,
      c,
      cpp,
      css,
      go,
      java,
      javascript,
      json,
      kotlin,
      plaintext,
      python,
      rust,
      sql,
      typescript,
      x86asm,
      xml,
      yaml,
    ]) => {
      void _css;
      const hljs = coreMod.default;
      hljs.registerLanguage('bash', bash.default);
      hljs.registerLanguage('sh', bash.default);
      hljs.registerLanguage('c', c.default);
      hljs.registerLanguage('cpp', cpp.default);
      hljs.registerLanguage('c++', cpp.default);
      hljs.registerLanguage('css', css.default);
      hljs.registerLanguage('go', go.default);
      hljs.registerLanguage('java', java.default);
      hljs.registerLanguage('javascript', javascript.default);
      hljs.registerLanguage('js', javascript.default);
      hljs.registerLanguage('json', json.default);
      hljs.registerLanguage('kotlin', kotlin.default);
      hljs.registerLanguage('plaintext', plaintext.default);
      hljs.registerLanguage('python', python.default);
      hljs.registerLanguage('rust', rust.default);
      hljs.registerLanguage('sql', sql.default);
      hljs.registerLanguage('typescript', typescript.default);
      hljs.registerLanguage('ts', typescript.default);
      hljs.registerLanguage('x86asm', x86asm.default);
      hljs.registerLanguage('asm', x86asm.default);
      hljs.registerLanguage('xml', xml.default);
      hljs.registerLanguage('html', xml.default);
      hljs.registerLanguage('yaml', yaml.default);
      return hljs;
    },
  );
  return hljsPromise;
}

function loadKatex() {
  katexPromise ??= Promise.all([
    import('katex'),
    import('katex/dist/katex.min.css'),
  ]).then(([mod]) => mod.default ?? mod);
  return katexPromise;
}

function hasNativeSetHTML(el: HTMLElement): el is ElementWithSetHTML {
  return 'setHTML' in Element.prototype && typeof (el as Partial<ElementWithSetHTML>).setHTML === 'function';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugify(raw: string, used: Map<string, number>): string {
  const base =
    raw
      .toLowerCase()
      .trim()
      .replace(/<[^>]*>/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-') || 'section';

  const count = used.get(base) ?? 0;
  used.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

/**
 * Extracts `$$...$$` and `$...$` math segments outside of fenced/inline code spans
 * so `marked` does not mangle LaTeX underscores or backslashes.
 */
function extractMathTokens(markdown: string): { text: string; mathEntries: MathEntry[] } {
  const mathEntries: MathEntry[] = [];
  let result = '';
  let i = 0;

  while (i < markdown.length) {
    // 1. Preserve fenced code blocks (``` or ~~~)
    if ((i === 0 || markdown[i - 1] === '\n') && (markdown.startsWith('```', i) || markdown.startsWith('~~~', i))) {
      const fence = markdown.slice(i, i + 3);
      const lineEnd = markdown.indexOf('\n', i);
      const searchStart = lineEnd === -1 ? markdown.length : lineEnd + 1;
      const closeIdx = markdown.indexOf(`\n${fence}`, searchStart);
      if (closeIdx === -1) {
        result += markdown.slice(i);
        break;
      }
      const afterClose = markdown.indexOf('\n', closeIdx + 1);
      const end = afterClose === -1 ? markdown.length : afterClose + 1;
      result += markdown.slice(i, end);
      i = end;
      continue;
    }

    // 2. Preserve inline code spans (`...`)
    if (markdown[i] === '`') {
      let tickCount = 0;
      while (markdown[i + tickCount] === '`') tickCount++;
      const closer = '`'.repeat(tickCount);
      const closeIdx = markdown.indexOf(closer, i + tickCount);
      if (closeIdx !== -1) {
        const end = closeIdx + tickCount;
        result += markdown.slice(i, end);
        i = end;
        continue;
      }
    }

    // 3. Display math $$...$$
    if (markdown[i] === '$' && markdown[i + 1] === '$' && markdown[i - 1] !== '\\') {
      const closeIdx = markdown.indexOf('$$', i + 2);
      if (closeIdx !== -1) {
        const tex = markdown.slice(i + 2, closeIdx).trim();
        if (tex) {
          const slotId = mathEntries.length;
          mathEntries.push({ tex, displayMode: true });
          result += `MDMATHSLOT${slotId}END`;
          i = closeIdx + 2;
          continue;
        }
      }
    }

    // 4. Inline math $...$
    if (markdown[i] === '$' && markdown[i + 1] !== '$' && markdown[i - 1] !== '\\') {
      const nextChar = markdown[i + 1];
      if (nextChar && !/\s/.test(nextChar)) {
        let j = i + 1;
        let found = -1;
        while (j < markdown.length && markdown[j] !== '\n') {
          if (markdown[j] === '$' && markdown[j - 1] !== '\\') {
            if (j > i + 1 && !/\s/.test(markdown[j - 1]) && !/\d/.test(markdown[j + 1] ?? '')) {
              found = j;
              break;
            }
          }
          j++;
        }
        if (found !== -1) {
          const tex = markdown.slice(i + 1, found).trim();
          if (tex) {
            const slotId = mathEntries.length;
            mathEntries.push({ tex, displayMode: false });
            result += `MDMATHSLOT${slotId}END`;
            i = found + 1;
            continue;
          }
        }
      }
    }

    result += markdown[i];
    i++;
  }

  return { text: result, mathEntries };
}

export interface RenderedMarkdown {
  html: string;
  mathEntries: MathEntry[];
  headings: TocHeading[];
}

export function compileMarkdown(rawMarkdown: string, hljs?: HLJSApi): RenderedMarkdown {
  const { text: tokenizedMarkdown, mathEntries } = extractMathTokens(rawMarkdown);
  const headings: TocHeading[] = [];
  const usedSlugs = new Map<string, number>();
  let codeBlockIdx = 0;

  const marked = new Marked({
    gfm: true,
    breaks: true,
  });

  const renderer = new marked.Renderer();

  renderer.code = function ({ text, lang }) {
    const requestedLang = (lang ?? '').trim().toLowerCase();
    const validLang =
      hljs && requestedLang && hljs.getLanguage(requestedLang) ? requestedLang : 'plaintext';
    const highlighted = hljs
      ? hljs.highlight(text, { language: validLang }).value
      : escapeHtml(text);
    const capId = `code-caption-${codeBlockIdx++}`;

    return `
      <figure class="md-code-block">
        <figcaption class="md-code-header" id="${capId}">
          <span class="md-code-lang">${escapeHtml(validLang)}</span>
        </figcaption>
        <pre class="hljs" role="region" tabindex="0"><code class="language-${escapeHtml(validLang)}">${highlighted}</code></pre>
      </figure>
    `;
  };

  renderer.image = function ({ href, title, text }) {
    const safeHref = escapeHtml(href ?? '');
    const safeAlt = escapeHtml(text ?? '');
    const safeTitle = title ? ` title="${escapeHtml(title)}"` : '';
    const captionHtml = text ? `<figcaption class="md-img-caption">${safeAlt}</figcaption>` : '';
    return `<figure class="md-image-figure"><img src="${safeHref}" alt="${safeAlt}"${safeTitle} class="md-post-img" loading="lazy" decoding="async" />${captionHtml}</figure>`;
  };

  renderer.heading = function ({ tokens, depth }) {
    const innerHtml = this.parser.parseInline(tokens);
    const plainText = innerHtml.replace(/<[^>]*>/g, '').trim();
    if (depth === 2 || depth === 3) {
      const id = slugify(plainText, usedSlugs);
      headings.push({ id, text: plainText, level: depth });
      return `<h${depth} id="${escapeHtml(id)}">${innerHtml}</h${depth}>`;
    }
    return `<h${depth}>${innerHtml}</h${depth}>`;
  };

  renderer.link = function ({ href, title, tokens }) {
    const innerHtml = this.parser.parseInline(tokens);
    const safeHref = escapeHtml(href ?? '');
    const safeTitle = title ? ` title="${escapeHtml(title)}"` : '';
    const isExternal = /^https?:\/\//i.test(href ?? '');
    const externalAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${safeHref}"${safeTitle}${externalAttrs}>${innerHtml}</a>`;
  };

  marked.use({ renderer });

  let html = marked.parse(tokenizedMarkdown) as string;
  html = html.replace(
    /MDMATHSLOT(\d+)END/g,
    '<span id="md-math-$1" class="md-math-slot"></span>',
  );

  return { html, mathEntries, headings };
}

/**
 * Sanitizes compiled markdown HTML via the native Sanitizer API (`setHTML`) when
 * available, dynamically importing DOMPurify only as a fallback. Lazy-loads
 * highlight.js and KaTeX only when fenced code blocks or math expressions exist.
 */
export async function renderSanitizedMarkdown(
  container: HTMLElement,
  rawMarkdown: string,
  options?: { enableCodeCopy?: boolean },
): Promise<{ headings: TocHeading[] }> {
  const hasCodeBlocks = /(^|\n)\s*(```|~~~)/.test(rawMarkdown);
  const hljs = hasCodeBlocks ? await loadHighlightJS() : undefined;
  const { html, mathEntries, headings } = compileMarkdown(rawMarkdown, hljs);

  if (hasNativeSetHTML(container)) {
    container.setHTML(html, {
      sanitizer: {
        elements: ALLOWED_ELEMENTS,
        attributes: ALLOWED_ATTRIBUTES,
      },
    });
  } else {
    const DOMPurify = await loadDOMPurify();
    container.innerHTML = DOMPurify.sanitize(html, {
      ALLOWED_TAGS: [...ALLOWED_ELEMENTS, '#text'],
      ALLOWED_ATTR: ALLOWED_ATTRIBUTES,
      ALLOW_ARIA_ATTR: false,
      ALLOW_DATA_ATTR: false,
      KEEP_CONTENT: false,
    });
  }

  // Hydrate KaTeX formulas directly into sanitized placeholder spans
  if (mathEntries.length > 0) {
    const katex = await loadKatex();
    for (let idx = 0; idx < mathEntries.length; idx++) {
      const entry = mathEntries[idx];
      const slot = container.querySelector<HTMLElement>(`#md-math-${idx}`);
      if (!slot || !entry) continue;
      try {
        katex.render(entry.tex, slot, {
          displayMode: entry.displayMode,
          throwOnError: false,
        });
      } catch {
        slot.textContent = entry.displayMode ? `$$${entry.tex}$$` : `$${entry.tex}$`;
      }
    }
  }

  // Enhance code blocks with accessible region labels and copy-to-clipboard button
  const codeFigures = container.querySelectorAll<HTMLElement>('figure.md-code-block');
  codeFigures.forEach((figure) => {
    const caption = figure.querySelector<HTMLElement>('figcaption.md-code-header');
    const pre = figure.querySelector<HTMLElement>('pre');
    const code = figure.querySelector<HTMLElement>('code');
    if (caption && pre && caption.id) {
      pre.setAttribute('aria-labelledby', caption.id);
    }

    if (options?.enableCodeCopy && caption && code && !caption.querySelector('.md-copy-code-btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'md-copy-code-btn';
      btn.textContent = '复制';
      btn.setAttribute('aria-label', '复制代码块');
      let resetTimer: number | undefined;

      btn.addEventListener('click', () => {
        const text = code.textContent ?? '';
        void navigator.clipboard?.writeText(text).then(() => {
          btn.textContent = '已复制';
          btn.classList.add('copied');
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            btn.textContent = '复制';
            btn.classList.remove('copied');
          }, 1800);
        });
      });

      caption.appendChild(btn);
    }
  });

  return { headings };
}
