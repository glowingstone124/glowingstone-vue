import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import { MaterialThemeProvider } from '@/lib/theme';
import { initMaterialRipple } from '@/lib/ripple';
import { initConditionalPolyfills } from '@/lib/polyfills';
import { AppNav } from '@/components/AppNav';
import { AppFooter } from '@/components/AppFooter';
import { HomePage } from '@/pages/HomePage';

const ArchivePage = lazy(() =>
  import('@/pages/ArchivePage').then((m) => ({ default: m.ArchivePage })),
);
const ArticlePage = lazy(() =>
  import('@/pages/ArticlePage').then((m) => ({ default: m.ArticlePage })),
);
const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
);
const GalleryPage = lazy(() =>
  import('@/pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const AnnouncementPage = lazy(() =>
  import('@/pages/AnnouncementPage').then((m) => ({ default: m.AnnouncementPage })),
);
const MobilePage = lazy(() =>
  import('@/pages/MobilePage').then((m) => ({ default: m.MobilePage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function ScrollManager() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search]);

  return null;
}

function PageFallback() {
  return (
    <div className="narrow-container">
      <div className="empty-state md-card-tonal" role="status" aria-label="页面加载中">
        <span className="md-icon lb-spin-icon" aria-hidden="true">
          progress_activity
        </span>
        <span className="md-body-medium">正在加载内容...</span>
      </div>
    </div>
  );
}

export function AppShell() {
  return (
    <div className="md-app">
      <a href="#main-heading" className="skip-link visually-hidden">
        跳转到主要内容
      </a>

      <AppNav />

      <div className="md-content-shell">
        <main id="main-content" className="main-frame">
          <Suspense fallback={<PageFallback />}>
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
          </Suspense>
        </main>

        <AppFooter />
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    initConditionalPolyfills();
    return initMaterialRipple();
  }, []);

  return (
    <MaterialThemeProvider>
      <BrowserRouter>
        <ScrollManager />
        <AppShell />
      </BrowserRouter>
    </MaterialThemeProvider>
  );
}
