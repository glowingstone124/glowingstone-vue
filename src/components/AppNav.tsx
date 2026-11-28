import { useEffect, useId, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { useMaterialTheme } from '@/lib/themeContext';
import { navigateWithTransition } from '@/lib/viewTransition';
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
  const navigate = useNavigate();
  const drawerId = useId();
  const drawerRef = useRef<MobileNavDrawerHandle>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerExpanded, setDrawerExpanded] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      {/* Desktop Navigation Rail (>= 960px) */}
      <aside className="md-nav-rail" aria-label="桌面侧边栏">
        <div className="rail-top">
          <TransitionLink to="/" className="rail-avatar-link" aria-label="Glowingstone 首页">
            <img
              src="https://avatars.githubusercontent.com/u/163746181"
              alt="Glowingstone"
              className="rail-avatar"
              width={44}
              height={44}
            />
          </TransitionLink>

          <button
            type="button"
            className="md-fab rail-search-fab"
            aria-label="搜索文章"
            onClick={() => setSearchOpen(true)}
          >
            <MaterialIcon name="search" />
          </button>
        </div>

        <nav aria-label="主导航" className="rail-nav">
          <ul className="rail-destinations">
            {NAV_ITEMS.map((item) => (
              <li key={item.path} className="rail-dest-li">
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className="rail-item"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithTransition(navigate, item.path);
                  }}
                >
                  {({ isActive }) => (
                    <>
                      <span className="rail-indicator md-state-layer">
                        <MaterialIcon name={item.icon} filled={isActive} />
                      </span>
                      <span className="rail-label md-label-medium">{item.name}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rail-bottom">
          <ThemePopover buttonLabel="切换 Material You 主题色与显示模式" />

          <button
            type="button"
            className="md-icon-btn"
            aria-label={modeToggleLabel}
            onClick={toggleMode}
          >
            <MaterialIcon name={effectiveDark ? 'light_mode' : 'dark_mode'} />
          </button>
        </div>
      </aside>

      {/* Mobile Top App Bar (< 960px) */}
      <header className={`md-top-app-bar${isScrolled ? ' scrolled' : ''}`}>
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
          <TransitionLink to="/" className="topbar-title md-title-large">
            Glowingstone
          </TransitionLink>
        </div>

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
