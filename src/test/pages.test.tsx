import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MaterialThemeProvider } from '@/lib/theme';
import { AppShell } from '@/App';
import { HomePage } from '@/pages/HomePage';
import { ArchivePage } from '@/pages/ArchivePage';
import { ArticlePage } from '@/pages/ArticlePage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { AboutPage } from '@/pages/AboutPage';
import { AnnouncementPage } from '@/pages/AnnouncementPage';
import { MobilePage } from '@/pages/MobilePage';
import { NotFoundPage } from '@/pages/NotFoundPage';

function renderWithRouter(initialEntry: string) {
  return render(
    <MaterialThemeProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/article/:articleId" element={<ArticlePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/announcement" element={<AnnouncementPage />} />
          <Route path="/mobile" element={<MobilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MemoryRouter>
    </MaterialThemeProvider>,
  );
}

describe('Blog pages integration', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes('/count')) {
          return new Response(JSON.stringify({ visit_count: 1337 }), { status: 200 });
        }
        if (url.includes('/increment')) {
          return new Response(JSON.stringify({ ok: true }), { status: 200 });
        }
        return new Response(JSON.stringify([]), { status: 200 });
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders HomePage with articles, featured projects, specs, and visit count', async () => {
    renderWithRouter('/');

    expect(screen.getByRole('heading', { level: 1, name: /发光石头/ })).toBeInTheDocument();
    const signature = screen.getByRole('button', { name: /重播 Glowingstone/ });
    fireEvent.click(signature);
    expect(within(signature).getByRole('img').getAttribute('src')).toContain('replay=1');
    const calendar = screen.getByRole('region', { name: 'GitHub 贡献' });
    const days = calendar.querySelectorAll('.year [data-level]');
    expect(days).toHaveLength(365);
    fireEvent.pointerEnter(days[0]);
    expect(within(calendar).getByText(/2025-12-14/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '最新文章' })).toBeInTheDocument();
    const latest = screen.getByRole('region', { name: '最新文章' });
    const preview = within(latest).getByRole('complementary', { name: '新文预告' });
    expect(preview).toHaveTextContent('《以新视角看待图形学》尚未发布');
    expect(within(preview).queryByRole('link')).toBeNull();
    const cards = within(latest).getAllByRole('article');
    const dates = cards.map(card => card.querySelector('time')?.textContent);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(within(latest).getByText('记一次有趣的JVM Crash').closest('article')).toHaveTextContent('2025-07-15');
    expect(screen.getByRole('heading', { name: '开源项目' })).toBeInTheDocument();
    expect(screen.queryByText('小记与便签')).not.toBeInTheDocument();
    expect(await screen.findByText(/累计浏览人次: 1337/)).toBeInTheDocument();
  });

  it('filters and sorts articles on ArchivePage and handles empty search reset', async () => {
    renderWithRouter('/archive');
    await screen.findByText(/累计浏览人次: 1337/);

    const searchInput = screen.getByRole('searchbox');
    fireEvent.change(searchInput, { target: { value: 'JVM' } });

    expect(screen.getByText(/JVM如何管理内存/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '字数↓' }));
    expect(screen.getByRole('button', { name: '字数↓' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.change(searchInput, { target: { value: 'definitely-no-match-xyz' } });
    expect(screen.getByText('未找到匹配的内容')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '重置筛选条件' }));
    expect(screen.getByText('仙霞游记')).toBeInTheDocument();
  });

  it('loads markdown and KaTeX on ArticlePage', async () => {
    renderWithRouter('/article/blogging-evolution.md');

    expect(await screen.findByRole('heading', { level: 1, name: 'Blog进化' })).toBeInTheDocument();
    expect(document.querySelector('.md-article-page')).not.toHaveClass('md-article-page--serif');
    expect(screen.getByText('发光石头', { selector: '.author-label strong' })).toBeInTheDocument();
    await waitFor(() => {
      expect(document.querySelectorAll('.katex').length).toBeGreaterThan(0);
    });
    expect(screen.getByText('2024-10-13')).toBeInTheDocument();
    expect(screen.getByText('文章目录 (6)')).toBeInTheDocument();
    expect(await screen.findByText(/累计浏览人次: 1337/)).toBeInTheDocument();
  });

  it('lists the novel in its category with the author byline', async () => {
    renderWithRouter('/archive?category=文章%2F小说');

    const link = screen.getByRole('link', { name: '人类事务部' });
    expect(link).toHaveAttribute('href', '/article/human-affairs.md');
    expect(link.closest('article')).toHaveTextContent('短篇科幻小说');
    expect(link.closest('article')).toHaveTextContent('发光石头');
    expect(link.closest('article')?.querySelector('.byline img')).toBeInTheDocument();
  });

  it('renders the complete novel with chapter navigation and no PDF download', async () => {
    renderWithRouter('/article/human-affairs.md');

    expect(await screen.findByRole('heading', { level: 1, name: '人类事务部' })).toBeInTheDocument();
    expect(document.querySelector('.md-article-page')).toHaveClass('md-article-page--serif');
    expect(screen.getByText('发光石头', { selector: '.author-label strong' })).toBeInTheDocument();
    expect(screen.getByText('文章目录 (10)')).toBeInTheDocument();
    expect(screen.getByText('二〇六一年春天，亚历山大·帕克斯收到了一封来自公司的解雇通知。')).toBeInTheDocument();
    expect(screen.getByText('也没有任何系统因此受到影响。')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /PDF/ })).not.toBeInTheDocument();
  });

  it('extracts multi-level TOC and copyable code blocks on long articles', async () => {
    renderWithRouter('/article/c_pointers.md');

    expect(await screen.findByRole('heading', { level: 1, name: 'C系列指针剖析' })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText('文章目录 (18)')).toBeInTheDocument();
      expect(document.querySelectorAll('.md-copy-code-btn').length).toBeGreaterThan(0);
    });
    expect(await screen.findByText(/累计浏览人次: 1337/)).toBeInTheDocument();
  });

  it('filters projects by role and keyword on ProjectsPage', async () => {
    renderWithRouter('/projects');
    await screen.findByText(/累计浏览人次: 1337/);

    expect(screen.getByRole('heading', { level: 1, name: '开源项目' })).toBeInTheDocument();
    expect(screen.getByText('lamp-vm')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /参与/ }));
    expect(screen.getByText('KasugaLibNext')).toBeInTheDocument();
    expect(screen.queryByText('lamp-vm')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /全部/ }));
    const searchInput = screen.getByRole('searchbox');
    fireEvent.change(searchInput, { target: { value: 'mnemos' } });
    expect(screen.getByText('mnemos')).toBeInTheDocument();
    expect(screen.queryByText('lamp-vm')).not.toBeInTheDocument();
  });

  it('shows bandwidth warning dialog on GalleryPage, opens grid, and navigates lightbox', async () => {
    renderWithRouter('/gallery');
    await screen.findByText(/累计浏览人次: 1337/);

    expect(screen.getByRole('heading', { name: '该页面含有大量图片' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '继续浏览' }));
    expect(screen.getByRole('heading', { level: 1, name: '画廊' })).toBeInTheDocument();

    const firstPhotoBtn = screen.getByRole('button', { name: /Instant Blue背景图/ });
    fireEvent.click(firstPhotoBtn);

    expect(screen.getByText('1 / 8')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '下一张' }));
    expect(screen.getByText('2 / 8')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '关闭预览' }));
    expect(screen.queryByText('2 / 8')).not.toBeInTheDocument();
  });

  it('renders AboutPage, AnnouncementPage, MobilePage, and NotFoundPage', async () => {
    const first = renderWithRouter('/about');
    expect(await screen.findByRole('heading', { level: 1, name: '关于发光石头' })).toBeInTheDocument();
    expect(screen.getByText('React 19 + TypeScript + Vite')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '切换到下一张音乐收藏' }));
    expect(screen.getByText('Animals')).toBeInTheDocument();
    expect(await screen.findByText(/累计浏览人次: 1337/)).toBeInTheDocument();
    first.unmount();

    const second = renderWithRouter('/announcement');
    expect(await screen.findByRole('heading', { level: 1, name: '特别声明' })).toBeInTheDocument();
    second.unmount();

    const third = renderWithRouter('/mobile');
    expect(await screen.findByRole('heading', { level: 1, name: 'Glowingstone 发光石头' })).toBeInTheDocument();
    expect(await screen.findByText(/累计浏览人次: 1337/)).toBeInTheDocument();
    third.unmount();

    renderWithRouter('/nonexistent-route-xyz');
    expect(await screen.findByRole('heading', { level: 1, name: /404/ })).toBeInTheDocument();
  });

  it('opens SearchDialog via Ctrl+K shortcut in AppShell and shows live results', async () => {
    render(
      <MaterialThemeProvider>
        <MemoryRouter initialEntries={['/']}>
          <AppShell />
        </MemoryRouter>
      </MaterialThemeProvider>,
    );

    expect(await screen.findByText(/累计浏览人次: 1337/)).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(screen.getByRole('heading', { name: '搜索文章' })).toBeInTheDocument();

    const searchDialog = screen.getByRole('heading', { name: '搜索文章' }).closest('dialog')!;
    const modalSearch = within(searchDialog).getByRole('searchbox');
    fireEvent.change(modalSearch, { target: { value: '协程' } });
    const previewRegion = within(searchDialog).getByLabelText('即时搜索结果');
    expect(within(previewRegion).getByRole('link', { name: /浅谈协程/ })).toBeInTheDocument();
  });
});
