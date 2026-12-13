/// <reference types="vite/client" />

declare module 'virtual:blog-manifest' {
  import type { ArticleMeta } from '@/types/blog';
  export const articlesMeta: ArticleMeta[];
}

declare module 'virtual:blog-articles' {
  import type { ArticleDocument } from '@/types/blog';
  export const articleLoaders: Record<string, () => Promise<{ default: ArticleDocument }>>;
}
