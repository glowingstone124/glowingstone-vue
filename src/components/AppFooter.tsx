import { TransitionLink } from './TransitionLink';

export function AppFooter() {
  return (
    <footer className="md-footer">
      <div className="footer-container">
        <div className="footer-directory">
          <div className="directory-col">
            <h2 className="col-title md-title-small">栏目</h2>
            <ul className="col-links md-body-medium">
              <li>
                <TransitionLink to="/">最新文章</TransitionLink>
              </li>
              <li>
                <TransitionLink to="/archive?category=技术">技术架构</TransitionLink>
              </li>
              <li>
                <TransitionLink to="/archive?category=闲聊">个人随笔</TransitionLink>
              </li>
              <li>
                <TransitionLink to="/archive?category=时事">最新动态</TransitionLink>
              </li>
            </ul>
          </div>

          <div className="directory-col">
            <h2 className="col-title md-title-small">探索与发现</h2>
            <ul className="col-links md-body-medium">
              <li>
                <TransitionLink to="/projects">开源项目</TransitionLink>
              </li>
              <li>
                <TransitionLink to="/gallery">画廊</TransitionLink>
              </li>
              <li>
                <TransitionLink to="/about">关于萤石</TransitionLink>
              </li>
              <li>
                <TransitionLink to="/announcement">特别声明</TransitionLink>
              </li>
            </ul>
          </div>

          <div className="directory-col">
            <h2 className="col-title md-title-small">工程与开源</h2>
            <ul className="col-links md-body-medium">
              <li>
                <a href="https://github.com/glowingstone124" target="_blank" rel="noopener noreferrer">
                  GitHub 个人主页
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/glowingstone124/glowingstone-vue"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  博客仓库源码
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/glowingstone124/lamp-vm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  lamp-vm
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/KasugaLibGroup/KasugaLibNext"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  KasugaLibNext
                </a>
              </li>
              <li>
                <a href="https://bucket.glowingstone.cn" target="_blank" rel="noopener noreferrer">
                  静态资源存储桶
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="md-divider" />

        <div className="footer-bottom md-body-small">
          <div className="copyright-line">
            Copyright &copy; 2026 glowingstone. React 19 + Material Design 3.
          </div>
          <div className="legal-links">
            <TransitionLink to="/about">关于</TransitionLink>
            <span className="sep" aria-hidden="true">·</span>
            <TransitionLink to="/projects">项目</TransitionLink>
            <span className="sep" aria-hidden="true">·</span>
            <TransitionLink to="/archive">文章归档</TransitionLink>
            <span className="sep" aria-hidden="true">·</span>
            <a href="https://github.com/glowingstone124" target="_blank" rel="noopener noreferrer">
              反馈交流
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
