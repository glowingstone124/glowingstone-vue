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
  abstract: string;
  imagePath: string;
  hasCustomCover: boolean;
  categoryCode: number;
  category: '技术' | '闲聊' | '时事' | '文章/小说';
  aiGenerated: boolean;
  date: string;
  wordCount: number;
  readingMinutes: number;
}

interface RawJournalEntry {
  id: number;
  filename: string;
  title: string;
  time: string;
  body: string;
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
      abstract: typeof data.abstract === 'string' && data.abstract.trim()
        ? data.abstract.trim()
        : '探索深度思考与系统设计架构。',
      imagePath,
      hasCustomCover,
      categoryCode: code,
      category: label,
      aiGenerated: Boolean(data.ai_generated),
      date: typeof data.date === 'string' && data.date.trim() ? data.date.trim() : '2026年10月',
      wordCount,
      readingMinutes: Math.max(1, Math.ceil(wordCount / 400)),
    };

    return { meta, body };
  });
}

function readAllJournals(rootDir: string): RawJournalEntry[] {
  const journalsDir = path.join(rootDir, 'public', 'journals');
  if (!fs.existsSync(journalsDir)) return [];

  const entries = fs
    .readdirSync(journalsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  return entries.map((entry, idx) => {
    const filePath = path.join(journalsDir, entry.name);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = matter(raw);
    const data = parsed.data as Record<string, unknown>;
    const numericId = Number.parseInt(entry.name.replace(/\.md$/i, ''), 10);

    return {
      id: Number.isFinite(numericId) ? numericId : idx + 1,
      filename: entry.name,
      title: typeof data.title === 'string' && data.title.trim() ? data.title.trim() : '便签',
      time: typeof data.time === 'string' && data.time.trim() ? data.time.trim() : '2026年',
      body: parsed.content ?? '',
    };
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
        const withCovers = articles.filter((a) => a.meta.hasCustomCover).map((a) => a.meta);
        const withoutCovers = articles.filter((a) => !a.meta.hasCustomCover).map((a) => a.meta);
        const articlesMeta = [...withCovers, ...withoutCovers];
        const journals = readAllJournals(rootDir);

        return `export const articlesMeta = ${JSON.stringify(articlesMeta)};\nexport const journals = ${JSON.stringify(journals)};\n`;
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
      const journalsDir = path.join(rootDir, 'public', 'journals');

      server.watcher.add([articlesDir, journalsDir]);

      const invalidateIfBlogFile = (changedPath: string) => {
        if (!changedPath.endsWith('.md')) return;
        const normalized = path.normalize(changedPath);
        if (!normalized.startsWith(articlesDir) && !normalized.startsWith(journalsDir)) return;

        const manifestMod = server.moduleGraph.getModuleById(RESOLVED_MANIFEST_ID);
        if (manifestMod) server.moduleGraph.invalidateModule(manifestMod);

        const loadersMod = server.moduleGraph.getModuleById(RESOLVED_LOADERS_ID);
        if (loadersMod) server.moduleGraph.invalidateModule(loadersMod);

        if (normalized.startsWith(articlesDir)) {
          const filename = path.basename(normalized);
          const articleMod = server.moduleGraph.getModuleById(RESOLVED_ARTICLE_PREFIX + filename);
          if (articleMod) server.moduleGraph.invalidateModule(articleMod);
        }

        server.ws.send({ type: 'full-reload' });
      };

      server.watcher.on('add', invalidateIfBlogFile);
      server.watcher.on('change', invalidateIfBlogFile);
      server.watcher.on('unlink', invalidateIfBlogFile);
    },
  };
}
