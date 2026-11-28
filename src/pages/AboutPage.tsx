import { useEffect } from 'react';
import { MaterialIcon } from '@/components/MaterialIcon';
import { TransitionLink } from '@/components/TransitionLink';
import { VisitCounter } from '@/components/VisitCounter';

export function AboutPage() {
  useEffect(() => {
    document.title = '关于萤石 · Glowingstone';
  }, []);

  return (
    <div className="md-about-page">
      <div className="page-container">
        <header className="page-header">
          <h1 id="main-heading" tabIndex={-1} className="md-display-small page-title">
            关于萤石
          </h1>
        </header>

        <div className="about-bento-grid">
          {/* 1. Operator Bio Card */}
          <section className="bento-tile col-span-7 md-card-primary">
            <div>
              <div className="bio-avatar-row">
                <img
                  src="https://avatars.githubusercontent.com/u/163746181"
                  alt="Glowingstone 头像"
                  className="bio-avatar"
                  width={68}
                  height={68}
                />
                <div>
                  <h2 className="bio-title md-headline-small">
                    glowingstone <span className="sub-name md-title-medium">萤石</span>
                  </h2>
                  <p className="bio-subtitle md-body-medium">现居上海 · JVM &amp; 系统级架构设计</p>
                </div>
              </div>
              <p className="bio-paragraph md-body-large">
                主要专注于研究 JVM 虚拟机内部机制、Linux/POSIX 规范环境下的高并发网络服务与底层程序架构。业余时间在持续弹奏与研习吉他音乐。
              </p>
            </div>
            <div className="bio-badges">
              <span className="md-assist-chip">性能调优</span>
              <span className="md-assist-chip secondary">JVM 痴子</span>
              <span className="md-assist-chip tertiary">开源探索</span>
            </div>
          </section>

          {/* 2. Infrastructure & Site Architecture */}
          <section className="bento-tile col-span-5 md-card-tonal">
            <div>
              <h2 className="md-title-large tile-heading">关于本站</h2>
              <div className="infra-list">
                <div className="infra-item md-body-small">
                  <span className="i-key">前端框架</span>
                  <span className="i-val">React 19 + TypeScript + Vite</span>
                </div>
                <div className="infra-item md-body-small">
                  <span className="i-key">视觉风格</span>
                  <span className="i-val">Material Design 3 (Material You)</span>
                </div>
                <div className="infra-item md-body-small">
                  <span className="i-key">网络架构</span>
                  <span className="i-val">Cloudflare Pages &amp; Workers</span>
                </div>
                <div className="infra-item md-body-small">
                  <span className="i-key">排版引擎</span>
                  <span className="i-val">Marked + KaTeX + Sanitizer API</span>
                </div>
              </div>
            </div>

            <a
              href="https://github.com/glowingstone124/glowingstone-vue"
              target="_blank"
              rel="noopener noreferrer"
              className="github-repo-card md-card-interactive md-state-layer"
              aria-label="在 GitHub 查看博客仓库源码"
            >
              <img
                src="https://socialify.git.ci/glowingstone124/glowingstone-vue/image?description=1&descriptionEditable=%E5%9C%A8github%E4%B8%8A%E6%89%BE%E5%88%B0%E6%88%91&font=Inter&language=1&name=1&owner=1&pattern=Plus&stargazers=1&theme=Light"
                alt="glowingstone124/glowingstone-vue GitHub 仓库卡片"
                className="github-banner-img"
                loading="lazy"
              />
            </a>
          </section>

          {/* 3. Music & Guitar */}
          <section className="bento-tile col-span-7 md-card-tonal">
            <div>
              <h2 className="md-title-large tile-heading">音乐与吉他</h2>
              <p className="music-intro md-body-medium">
                前卫摇滚与布鲁斯忠实拥趸，热爱 70 至 80 年代经典欧美摇滚乐，最崇尚 Pink Floyd 与 Led Zeppelin。国内摇滚偏好万能青年旅店等厚重叙事乐队。日常使用 Fender Stratocaster Vintage 练习。
              </p>
            </div>
            <div className="music-cards-grid">
              <div className="music-mini-card">
                <span className="md-title-small">Pink Floyd</span>
                <span className="md-body-small">《The Wall》, 《Animals》</span>
              </div>
              <div className="music-mini-card">
                <span className="md-title-small">Led Zeppelin</span>
                <span className="md-body-small">Hard Rock &amp; Blues</span>
              </div>
              <div className="music-mini-card">
                <span className="md-title-small">万能青年旅店</span>
                <span className="md-body-small">《冀西南林路行》</span>
              </div>
              <div className="music-mini-card">
                <span className="md-title-small">Fender Stratocaster</span>
                <span className="md-body-small">Vintage Reissue</span>
              </div>
            </div>
          </section>

          {/* 4. Social Uplink & Contact List */}
          <section className="bento-tile col-span-5 contact-tile">
            <h2 className="md-title-large tile-heading">联系方式</h2>
            <div className="contact-list-card">
              <a
                href="https://github.com/glowingstone124"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-list-item md-list-item md-state-layer"
              >
                <MaterialIcon name="code" className="contact-leading" />
                <div className="contact-text">
                  <span className="md-title-small">GitHub</span>
                  <span className="md-body-small contact-handle">@glowingstone124</span>
                </div>
                <MaterialIcon name="open_in_new" small />
              </a>
              <hr className="md-divider" />
              <a
                href="https://steamcommunity.com/profiles/76561199236874427/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-list-item md-list-item md-state-layer"
              >
                <MaterialIcon name="sports_esports" className="contact-leading" />
                <div className="contact-text">
                  <span className="md-title-small">Steam</span>
                  <span className="md-body-small contact-handle">个人资料库</span>
                </div>
                <MaterialIcon name="open_in_new" small />
              </a>
              <hr className="md-divider" />
              <a
                href="https://x.com/QuantumOriginal"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-list-item md-list-item md-state-layer"
              >
                <MaterialIcon name="alternate_email" className="contact-leading" />
                <div className="contact-text">
                  <span className="md-title-small">X / Twitter</span>
                  <span className="md-body-small contact-handle">@QuantumOriginal</span>
                </div>
                <MaterialIcon name="open_in_new" small />
              </a>
              <hr className="md-divider" />
              <a
                href="mailto:hanseroffcial@outlook.com"
                className="contact-list-item md-list-item md-state-layer"
              >
                <MaterialIcon name="mail" className="contact-leading" />
                <div className="contact-text">
                  <span className="md-title-small">Email</span>
                  <span className="md-body-small contact-handle">hanseroffcial@outlook.com</span>
                </div>
                <MaterialIcon name="open_in_new" small />
              </a>
            </div>
          </section>

          {/* 5. Open Source Projects Banner */}
          <section className="bento-tile col-span-12 projects-banner-tile">
            <div className="projects-banner-left">
              <h2 className="md-title-large projects-banner-title">开源项目</h2>
              <p className="md-body-medium projects-banner-desc">
                查看我发起与参与的 lamp-vm、QAPI3、QPlugin-Survival2、KasugaLibNext 等开源项目。
              </p>
            </div>
            <TransitionLink to="/projects" className="md-btn md-btn--filled">
              <MaterialIcon name="code" small />
              <span>浏览开源项目</span>
            </TransitionLink>
          </section>
        </div>

        <VisitCounter />
      </div>
    </div>
  );
}
