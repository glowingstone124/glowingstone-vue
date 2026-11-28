import { useEffect } from 'react';
import { MaterialIcon } from '@/components/MaterialIcon';
import { TransitionLink } from '@/components/TransitionLink';

export function NotFoundPage() {
  useEffect(() => {
    document.title = '页面未找到 · Glowingstone';
  }, []);

  return (
    <div className="narrow-container">
      <div className="empty-state md-card-tonal">
        <MaterialIcon name="explore_off" className="empty-icon" />
        <h1 id="main-heading" tabIndex={-1} className="md-headline-medium">
          404 · 页面未找到
        </h1>
        <p className="md-body-medium empty-desc">
          你访问的页面可能已移动或不存在。可以返回首页或浏览全部文章归档。
        </p>
        <div className="welcome-actions">
          <TransitionLink to="/" className="md-btn md-btn--filled">
            <MaterialIcon name="home" small />
            <span>回到首页</span>
          </TransitionLink>
          <TransitionLink to="/archive" className="md-btn md-btn--tonal">
            <MaterialIcon name="article" small />
            <span>文章归档</span>
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
