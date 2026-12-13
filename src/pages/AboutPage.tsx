import { useEffect, useState } from 'react';
import { profileUrl } from '@/components/Contributions';
import { TransitionLink } from '@/components/TransitionLink';
import { VisitCounter } from '@/components/VisitCounter';
import signature from '@/assets/me.svg';

const records = [
  ['Pink Floyd', 'The Wall'],
  ['Pink Floyd', 'Animals'],
  ['万能青年旅店', '冀西南林路行'],
  ['Led Zeppelin', 'Hard Rock & Blues'],
];

const contacts = [
  ['GitHub', '@glowingstone124', profileUrl],
  ['邮箱', 'hanseroffcial@outlook.com', 'mailto:hanseroffcial@outlook.com'],
  ['X', '@QuantumOriginal', 'https://x.com/QuantumOriginal'],
  ['Steam', '个人资料库', 'https://steamcommunity.com/profiles/76561199236874427/'],
];

export function AboutPage() {
  const [index, setIndex] = useState(0);
  const [artist, title] = records[index];

  useEffect(() => {
    document.title = '关于发光石头 · Glowingstone';
  }, []);

  return (
    <div className="page-container">
      <div className="profile">
        <header className="identity">
          <div className="profile-label">Glowingstone <span>中国 · 上海</span></div>
          <h1 id="main-heading" tabIndex={-1} aria-label="关于发光石头">
            发光石头
          </h1>
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={signature + '#still'} />
            <img src={signature} width="420" height="109" alt="" />
          </picture>
          <p>我写虚拟机，也弹电吉他。<br />在上海生活，偶尔带着相机出门。</p>
        </header>

        <section className="vinyl">
          <div className="profile-label">我的唱片架 <span>0{index + 1} / 0{records.length}</span></div>
          <button type="button" onClick={() => setIndex(current => (current + 1) % records.length)}
            aria-label="切换到下一张音乐收藏">
            <span key={index} className="disc" aria-hidden="true" />
            <span className="next-record" aria-hidden="true">↻</span>
          </button>
          <div aria-live="polite" className="sleeve">
            <div><h2>{artist}</h2><p>{title}</p></div>
          </div>
        </section>

        <section className="systems">
          <div className="profile-label">系统编程 <span>JVM / Linux</span></div>
          <h2>从一条指令开始。</h2>
          <p>我想弄懂代码在机器里是怎么跑起来的。为此，我写了一个 32 位虚拟机 lamp-vm，也一直在研究 JVM 的垃圾回收、即时编译和内存模型。</p>
          <p>在 Linux 上，我关注高并发网络服务和性能调优。空闲时也参与 Minecraft 模组框架 KasugaLibNext 的开发。</p>
          <TransitionLink to="/projects">我的开源项目 →</TransitionLink>
        </section>

        <section className="music">
          <div className="profile-label">代码之外 <span>Fender Stratocaster</span></div>
          <h2>关掉编辑器，<br />插上吉他。</h2>
          <p>我喜欢七八十年代的前卫摇滚和布鲁斯，常听 Pink Floyd、Led Zeppelin 和万能青年旅店。平时用一把 Fender Stratocaster Vintage 练琴。</p>
          <TransitionLink to="/gallery">翻翻我的相册 →</TransitionLink>
        </section>

        <section className="contact-sheet">
          <h2>找到我</h2>
          {contacts.map(([label, handle, url]) => (
            <a key={label} href={url} target="_blank" rel="noreferrer">
              <strong>{label}</strong><span>{handle}</span>↗
            </a>
          ))}
        </section>

        <section className="site-info">
          <h2>关于本站</h2>
          <p>React 19 + TypeScript + Vite</p>
          <p>Markdown · KaTeX · DOMPurify</p>
          <p>Cloudflare Pages &amp; Workers</p>
          <a href={profileUrl + '/glowingstone-vue'} target="_blank" rel="noreferrer">查看本站源码 ↗</a>
        </section>
      </div>
      <VisitCounter />
    </div>
  );
}
