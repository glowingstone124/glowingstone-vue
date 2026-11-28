import { describe, expect, it, vi } from 'vitest';
import { compileMarkdown, renderSanitizedMarkdown } from '@/lib/markdown';

describe('markdown & sanitization pipeline', () => {
  it('extracts inline and block math outside of code spans without mangling underscores', async () => {
    const md = [
      '## 公式测试',
      '',
      '行内公式：$V_{sphere}=\\frac{4}{3}\\pi r^3$，以及代码 `$not_math$`。',
      '',
      '$$E = mc^2$$',
      '',
      '```kotlin',
      'val price = "$100 + $200"',
      '```',
    ].join('\n');

    const { mathEntries, headings } = compileMarkdown(md);
    expect(mathEntries).toHaveLength(2);
    expect(mathEntries[0]).toEqual({ tex: 'V_{sphere}=\\frac{4}{3}\\pi r^3', displayMode: false });
    expect(mathEntries[1]).toEqual({ tex: 'E = mc^2', displayMode: true });
    expect(headings).toEqual([{ id: '公式测试', text: '公式测试', level: 2 }]);

    const container = document.createElement('div');
    document.body.appendChild(container);
    try {
      await renderSanitizedMarkdown(container, md, { enableCodeCopy: true });

      expect(container.querySelectorAll('.katex').length).toBe(2);
      expect(container.querySelector('code')?.textContent).toContain('$not_math$');
      const codeRegion = container.querySelector('figure.md-code-block pre');
      expect(codeRegion).toHaveAttribute('role', 'region');
      expect(codeRegion).toHaveAttribute('tabindex', '0');
      const labelledBy = codeRegion?.getAttribute('aria-labelledby');
      expect(labelledBy).toBeTruthy();
      expect(container.querySelector(`#${labelledBy}`)).toBeInTheDocument();
      expect(container.querySelector('.md-copy-code-btn')).toBeInTheDocument();
    } finally {
      container.remove();
    }
  });

  it('strips untrusted scripts, inline event handlers, and javascript URIs via DOMPurify fallback', async () => {
    const container = document.createElement('div');
    const malicious = [
      '安全段落',
      '',
      '<script>window.__xss = true;</script>',
      '<img src="x" onerror="window.__xss=true" alt="bad" />',
      '<a href="javascript:alert(1)" onclick="alert(2)">危险链接</a>',
    ].join('\n');

    await renderSanitizedMarkdown(container, malicious);

    expect(container.textContent).toContain('安全段落');
    expect(container.querySelector('script')).toBeNull();
    const img = container.querySelector('img');
    expect(img?.getAttribute('onerror')).toBeNull();
    const anchor = container.querySelector('a');
    expect(anchor?.getAttribute('onclick')).toBeNull();
    expect(anchor?.getAttribute('href') ?? '').not.toContain('javascript:');
  });

  it('uses native Element.prototype.setHTML when available', async () => {
    const container = document.createElement('div');
    const setHTMLMock = vi.fn((html: string) => {
      container.innerHTML = html;
    });

    Object.defineProperty(Element.prototype, 'setHTML', {
      configurable: true,
      writable: true,
      value: setHTMLMock,
    });

    try {
      await renderSanitizedMarkdown(container, '### 原生清理\n\n你好 **世界**');
      expect(setHTMLMock).toHaveBeenCalledTimes(1);
      expect(container.querySelector('h3')?.textContent).toBe('原生清理');
      expect(container.querySelector('strong')?.textContent).toBe('世界');
    } finally {
      Reflect.deleteProperty(Element.prototype, 'setHTML');
    }
  });
});
