import { useState, type CSSProperties } from 'react';
import signatureSvg from '@/assets/me.svg';
import { MaterialIcon } from './MaterialIcon';

interface SpecsSectionProps {
  quote?: string;
}

const DEFAULT_QUOTE_LINES = [
  'I got electric light, and I got second sight.',
  'Got amazing powers of observation.',
  'And that is how I know,',
  'When I try to get through on the telephone to you,',
  "There'll be nobody home.",
];

const TECH_TAGS = ['Java', 'Kotlin', 'Rust', 'Linux', 'JVM Internal', 'Spring Boot'] as const;

const CODE_METRICS = [
  { label: 'Java (Core & JVM)', lines: '≥ 25,000 行', width: '95%', variant: '' },
  { label: 'Kotlin (JVM & Coroutines)', lines: '~9,000 行', width: '70%', variant: 'tertiary' },
  { label: 'JavaScript / TypeScript', lines: '~3,000 行', width: '45%', variant: 'secondary' },
  { label: 'C / C++ / Systems', lines: '~2,000 行', width: '35%', variant: '' },
] as const;

export function SpecsSection({ quote }: SpecsSectionProps) {
  const [signatureKey, setSignatureKey] = useState(0);
  const lines = quote ? quote.split('\n').filter(Boolean) : DEFAULT_QUOTE_LINES;

  return (
    <section className="md-specs-section below-fold-section" aria-labelledby="specs-heading">
      <header className="specs-header">
        <h2 id="specs-heading" className="md-headline-medium section-heading">
          Designed by Glowingstone
        </h2>
      </header>

      <div className="specs-bento-grid">
        <button
          type="button"
          className="bento-card col-span-12 signature-card md-card-filled interactive md-card-interactive md-state-layer"
          onClick={() => setSignatureKey((k) => k + 1)}
          aria-label="点击重播 Glowingstone 手写签名动画"
        >
          <span className="signature-wrapper">
            <img
              key={signatureKey}
              src={`${signatureSvg}?replay=${signatureKey}`}
              className="signature-svg"
              alt="Glowingstone 手写签名"
              width={480}
              height={125}
              loading="lazy"
            />
          </span>
          <span className="signature-caption md-label-large">
            <span className="caption-brand">GLOWSTONE 萤石</span>
            <span className="caption-divider" aria-hidden="true">·</span>
            <span className="caption-desc">JVM &amp; System Architecture Engineer</span>
          </span>
        </button>

        <div className="bento-card col-span-7 md-card-tonal quote-card">
          <h3 className="md-title-medium">随想</h3>
          <blockquote className="md-quote md-body-large">
            {lines.map((line, idx) => (
              <span key={idx}>
                {line}
                {idx < lines.length - 1 ? <br /> : null}
              </span>
            ))}
          </blockquote>
          <div className="quote-cite md-label-medium">
            — Pink Floyd <cite>《The Wall》</cite>
          </div>
        </div>

        <div className="bento-card col-span-5 md-card-tonal focus-card">
          <div>
            <h3 className="md-title-large focus-title">系统级程序设计与虚拟机演进</h3>
            <p className="md-body-medium">
              深入研究 JVM 垃圾回收器、即时编译技术、内存模型以及 Linux 原生高性能网络 IO 栈。
            </p>
          </div>
          <div className="md-tags-row">
            {TECH_TAGS.map((tag) => (
              <span key={tag} className="md-assist-chip">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="bento-card col-span-12 md-card-tonal github-card">
          <div className="card-inner-header">
            <h3 className="md-title-large">GitHub 贡献图</h3>
            <a
              href="https://github.com/glowingstone124"
              target="_blank"
              rel="noopener noreferrer"
              className="md-btn md-btn--text inline-link-btn"
            >
              <span>GitHub @glowingstone124</span>
              <MaterialIcon name="open_in_new" small />
            </a>
          </div>
          <div className="github-scroll-box">
            <iframe
              className="github-frame"
              loading="lazy"
              src="https://git-graph.vercel.app/embed/glowingstone124?showColorLegend=true&showWeekdayLabels=true&showMonthLabels=true&showTotalCount=true&blockMargin=6&blockRadius=4&blockSize=17&fontSize=14&weekStart=0&year=2024"
              title="Glowingstone 的 GitHub 贡献图"
            />
          </div>
        </div>

        <div className="bento-card col-span-6 md-card-tonal workstation-card">
          <h3 className="md-title-large">硬件环境</h3>
          <div className="spec-rows">
            <div className="spec-row md-body-medium">
              <span className="spec-key">便携终端</span>
              <span className="spec-value">MacBook Pro 16&quot; (M3 Max · 36GB 统一内存)</span>
            </div>
            <div className="spec-row md-body-medium">
              <span className="spec-key">主力工作站</span>
              <span className="spec-value">AMD Ryzen 9 9900X + 192GB DDR5 平台</span>
            </div>
            <div className="spec-row md-body-medium">
              <span className="spec-key">系统偏好</span>
              <span className="spec-value">Debian / Rocky Linux / macOS Sequoia</span>
            </div>
          </div>
        </div>

        <div className="bento-card col-span-6 md-card-tonal metrics-card">
          <h3 className="md-title-large">代码统计</h3>
          <div className="metric-bars">
            {CODE_METRICS.map((metric) => (
              <div key={metric.label} className="metric-item">
                <div className="metric-labels md-body-small">
                  <span>{metric.label}</span>
                  <span className="lang-lines">{metric.lines}</span>
                </div>
                <div className="md-progress-track">
                  <div
                    className={`md-progress-fill${metric.variant ? ` ${metric.variant}` : ''}`}
                    style={{ '--metric-width': metric.width } as CSSProperties}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
