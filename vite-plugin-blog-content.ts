import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { Plugin, ViteDevServer } from 'vite';

const VIRTUAL_MANIFEST_ID = 'virtual:blog-manifest';
const RESOLVED_MANIFEST_ID = '\0' + VIRTUAL_MANIFEST_ID;

const VIRTUAL_LOADERS_ID = 'virtual:blog-articles';
const RESOLVED_LOADERS_ID = '\0' + VIRTUAL_LOADERS_ID;

const VIRTUAL_ARTICLE_PREFIX = 'virtual:blog-article/';
const RESOLVED_ARTICLE_PREFIX = '\0' + VIRTUAL_ARTICLE_PREFIX;

interface RawArticleMeta {
  id: string;
  title: string;
  author: string;
  abstract: string;
  imagePath: string;
  hasCustomCover: boolean;
  categoryCode: number;
  category: '技术' | '闲聊' | '时事' | '文章/小说';
  aiGenerated: boolean;
  readingFont: 'default' | 'serif';
  date: string;
  wordCount: number;
  readingMinutes: number;
}

function mapCategory(code: unknown): { code: number; label: RawArticleMeta['category'] } {
  switch (Number(code)) {
    case 1:
      return { code: 1, label: '闲聊' };
    case 2:
      return { code: 2, label: '时事' };
    case 3:
      return { code: 3, label: '文章/小说' };
    case 0:
    default:
      return { code: 0, label: '技术' };
  }
}

function normalizeImagePath(publicDir: string, picture: unknown): { imagePath: string; hasCustomCover: boolean } {
  if (typeof picture !== 'string' || !picture.trim() || picture.trim() === 'none') {
    return { imagePath: '/default.jpg', hasCustomCover: false };
  }

  const trimmed = picture.trim();
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('/')) {
    return { imagePath: trimmed, hasCustomCover: trimmed !== '/default.jpg' };
  }

  // Relative image path: resolve against public/ first, then public/articles/
  if (fs.existsSync(path.join(publicDir, trimmed))) {
    return { imagePath: `/${trimmed}`, hasCustomCover: true };
  }
  if (fs.existsSync(path.join(publicDir, 'articles', trimmed))) {
    return { imagePath: `/articles/${trimmed}`, hasCustomCover: true };
  }
  return { imagePath: `/${trimmed}`, hasCustomCover: true };
}

function computeWordCount(markdownBody: string): number {
  return markdownBody.replace(/[\s\p{P}]/gu, '').length;
}

// The publisher writes Chinese dates. YAML can also parse an unquoted ISO date as a Date.
function articleDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value !== 'string') return '';
  return value.trim().replace(/^(\d{4})年(\d{1,2})月(\d{1,2})日$/, (_, year, month, day) =>
    [year, month.padStart(2, '0'), day.padStart(2, '0')].join('-'),
  );
}

function readAllArticles(rootDir: string): Array<{ meta: RawArticleMeta; body: string }> {
  const publicDir = path.join(rootDir, 'public');
  const articlesDir = path.join(publicDir, 'articles');
  if (!fs.existsSync(articlesDir)) return [];

  const entries = fs
    .readdirSync(articlesDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));

  return entries.map((entry) => {
    const filePath = path.join(articlesDir, entry.name);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = matter(raw);
    const data = parsed.data as Record<string, unknown>;
    const body = parsed.content ?? '';
    const { code, label } = mapCategory(data.category);
    const { imagePath, hasCustomCover } = normalizeImagePath(publicDir, data.picture);
    const wordCount = computeWordCount(body);

    const meta: RawArticleMeta = {
      id: entry.name,
      title: typeof data.title === 'string' && data.title.trim() ? data.title.trim() : entry.name,
      author: typeof data.author === 'string' && data.author.trim() ? data.author.trim() : '发光石头',
      abstract: typeof data.abstract === 'string' && data.abstract.trim()
        ? data.abstract.trim()
        : '探索深度思考与系统设计架构。',
      imagePath,
      hasCustomCover,
      categoryCode: code,
      category: label,
      aiGenerated: Boolean(data.ai_generated),
      readingFont: data.reading_font === 'serif' ? 'serif' : 'default',
      date: articleDate(data.date),
      wordCount,
      readingMinutes: Math.max(1, Math.ceil(wordCount / 400)),
    };

    return { meta, body };
  });
}

export function blogContentPlugin(): Plugin {
  let rootDir = process.cwd();

  return {
    name: 'vite-plugin-blog-content',
    configResolved(config) {
      rootDir = config.root;
    },
    resolveId(id) {
      if (id === VIRTUAL_MANIFEST_ID) return RESOLVED_MANIFEST_ID;
      if (id === VIRTUAL_LOADERS_ID) return RESOLVED_LOADERS_ID;
      if (id.startsWith(VIRTUAL_ARTICLE_PREFIX)) return '\0' + id;
      return null;
    },
    load(id) {
      if (id === RESOLVED_MANIFEST_ID) {
        const articles = readAllArticles(rootDir);
        const articlesMeta = articles.map(article => article.meta)
          .sort((a, b) => b.date.localeCompare(a.date));

        return `export const articlesMeta = ${JSON.stringify(articlesMeta)};\n`;
      }

      if (id === RESOLVED_LOADERS_ID) {
        const articles = readAllArticles(rootDir);
        const entries = articles
          .map(({ meta }) => `  ${JSON.stringify(meta.id)}: () => import(${JSON.stringify(VIRTUAL_ARTICLE_PREFIX + meta.id)})`)
          .join(',\n');
        return `export const articleLoaders = {\n${entries}\n};\n`;
      }

      if (id.startsWith(RESOLVED_ARTICLE_PREFIX)) {
        const filename = id.slice(RESOLVED_ARTICLE_PREFIX.length);
        const articles = readAllArticles(rootDir);
        const found = articles.find((a) => a.meta.id === filename);
        if (!found) {
          throw new Error(`Article not found: ${filename}`);
        }
        return `export default ${JSON.stringify(found)};\n`;
      }

      return null;
    },
    configureServer(server: ViteDevServer) {
      const articlesDir = path.join(rootDir, 'public', 'articles');
      server.watcher.add(articlesDir);

      const invalidateIfBlogFile = (changedPath: string) => {
        if (!changedPath.endsWith('.md')) return;
        const normalized = path.normalize(changedPath);
        if (!normalized.startsWith(articlesDir)) return;

        const manifestMod = server.moduleGraph.getModuleById(RESOLVED_MANIFEST_ID);
        if (manifestMod) server.moduleGraph.invalidateModule(manifestMod);

        const loadersMod = server.moduleGraph.getModuleById(RESOLVED_LOADERS_ID);
        if (loadersMod) server.moduleGraph.invalidateModule(loadersMod);

        const filename = path.basename(normalized);
        const articleMod = server.moduleGraph.getModuleById(RESOLVED_ARTICLE_PREFIX + filename);
        if (articleMod) server.moduleGraph.invalidateModule(articleMod);

        server.ws.send({ type: 'full-reload' });
      };

      server.watcher.on('add', invalidateIfBlogFile);
      server.watcher.on('change', invalidateIfBlogFile);
      server.watcher.on('unlink', invalidateIfBlogFile);
    },
  };
}
