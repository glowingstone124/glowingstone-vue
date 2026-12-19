export type ArticleCategory = '技术' | '闲聊' | '时事' | '文章/小说';

export interface ArticleMeta {
  id: string;
  title: string;
  author: string;
  abstract: string;
  imagePath: string;
  hasCustomCover: boolean;
  categoryCode: number;
  category: ArticleCategory;
  aiGenerated: boolean;
  readingFont: 'default' | 'serif';
  date: string;
  wordCount: number;
  readingMinutes: number;
}

export interface ArticleDocument {
  meta: ArticleMeta;
  body: string;
}

export interface OpenSourceProject {
  owner: string;
  repo: string;
  url: string;
  role: 'Founder' | 'Contributor';
  roleLabel: string;
  featured: boolean;
  archived: boolean;
  description: string;
  descriptionZh: string;
  language: string;
  stars: number;
  forks: number;
  homepage: string;
  homepageLabel?: string;
  tags: string[];
}

export interface GalleryPhoto {
  id: string;
  imageUrl: string;
  thumbnailUrl?: string;
  description: string;
  date: string;
  spanTwo?: boolean;
}
