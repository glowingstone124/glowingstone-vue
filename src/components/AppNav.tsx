import { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { useMaterialTheme } from '@/lib/themeContext';
import { MaterialIcon } from './MaterialIcon';
import { MobileNavDrawer, type MobileNavDrawerHandle, type NavDestination } from './MobileNavDrawer';
import { SearchDialog } from './SearchDialog';
import { ThemePopover } from './ThemePopover';
import { TransitionLink } from './TransitionLink';

const NAV_ITEMS: readonly NavDestination[] = [
  { path: '/', name: '首页', icon: 'home' },
  { path: '/archive', name: '文章', icon: 'article' },
  { path: '/projects', name: '项目', icon: 'code' },
  { path: '/gallery', name: '画廊', icon: 'photo_library' },
  { path: '/about', name: '关于', icon: 'person' },
  { path: '/announcement', name: '声明', icon: 'campaign' },
] as const;

export function AppNav() {
  const { effectiveDark, toggleMode } = useMaterialTheme();
  const drawerId = useId();
  const drawerRef = useRef<MobileNavDrawerHandle>(null);

  const { pathname } = useLocation();
  const [drawerExpanded, setDrawerExpanded] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const modeToggleLabel = effectiveDark ? '切换到浅色模式' : '切换到深色模式';

  return (
    <>
      <header className="md-top-app-bar">
        <div className="topbar-leading">
          <button
            type="button"
            className="md-icon-btn"
            aria-label="打开导航菜单"
            aria-expanded={drawerExpanded}
            aria-controls={drawerId}
            onClick={() => drawerRef.current?.open()}
          >
            <MaterialIcon name="menu" />
          </button>
          <TransitionLink to="/" className="topbar-title">
            Glowingstone
          </TransitionLink>
        </div>
        <nav aria-label="主导航" className="site-nav">
          {NAV_ITEMS.map(item => (
            <TransitionLink key={item.path} to={item.path}
              aria-current={pathname === item.path ? 'page' : undefined}>
              {item.name}
            </TransitionLink>
          ))}
        </nav>

        <div className="topbar-actions">
          <ThemePopover buttonLabel="切换主题配色" />
          <button
            type="button"
            className="md-icon-btn"
            aria-label={modeToggleLabel}
            onClick={toggleMode}
          >
            <MaterialIcon name={effectiveDark ? 'light_mode' : 'dark_mode'} />
          </button>
          <button
            type="button"
            className="md-icon-btn"
            aria-label="搜索文章"
            onClick={() => setSearchOpen(true)}
          >
            <MaterialIcon name="search" />
          </button>
        </div>
      </header>

      <MobileNavDrawer
        ref={drawerRef}
        id={drawerId}
        navItems={NAV_ITEMS}
        onExpandedChange={setDrawerExpanded}
      />

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
