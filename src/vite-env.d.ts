/// <reference types="vite/client" />

declare module 'virtual:blog-manifest' {
  import type { ArticleMeta, JournalEntry } from '@/types/blog';
  export const articlesMeta: ArticleMeta[];
  export const journals: JournalEntry[];
}

declare module 'virtual:blog-articles' {
  import type { ArticleDocument } from '@/types/blog';
  export const articleLoaders: Record<string, () => Promise<{ default: ArticleDocument }>>;
}
