import { useEffect } from 'react';
import lgbtImg from '@/assets/lgbt.png';

export function AnnouncementPage() {
  useEffect(() => {
    document.title = '特别声明 · Glowingstone';
  }, []);

  return (
    <div className="md-announcement-page">
      <div className="narrow-container">
        <header className="page-header">
          <h1 id="main-heading" tabIndex={-1} className="md-display-small page-title">
            特别声明
          </h1>
        </header>

        <section className="announcement-card md-card-tonal">
          <div className="title-row">
            <h2 className="md-headline-small">Say NO to</h2>
            <img src={lgbtImg} alt="No LGBT" className="anno-img" height={36} />
          </div>

          <div className="anno-callout">
            <p className="md-title-medium lead-strong">我旗帜鲜明地反对一切LGBT。</p>
            <p className="md-body-medium lead-sub">
              简单来说，如果你打算成为/现在就是LGBT群体中的一员，那么别和我沾边。
            </p>
          </div>

          <div className="anno-body md-body-medium">
            <p>
              言论自由是相对的，每个人都有发表自己意见和看法的权利。既然有LGBT自由，Anti-LGBT自由也是必不可缺少的一部分。
            </p>
            <p>
              本人反对，不支持，不赞同，不参与任何形式的跨性别活动，不使用来自跨性别者的Github项目，不引导任何用户至跨性别者的网页github仓库等，不引用跨性别者的任何文档，数据，代码等互联网资源。
            </p>
            <p>
              本人尊重跨性别者对于他们生理性别的合法权益，但是不尊重不赞同跨性别带来的第二性别/无性别特权。本人仅认同Male/Female两种生理性别和对应的He/She称呼。
            </p>

            <hr className="md-divider anno-divider" />

            <p lang="en">
              Freedom of speech is relative, and everyone has the right to express their opinions and views.
            </p>
            <p lang="en">
              Since there is freedom for LGBT individuals, anti-LGBT freedom is also an essential part.
            </p>
            <p lang="en">
              I oppose, do not support, do not endorse, and do not participate in any form of transgender activities.
            </p>
            <p lang="en">
              I do not use GitHub projects from transgender individuals, do not direct any users to transgender web pages or GitHub repositories, and do not cite any documents, data, code, or other internet resources from transgender individuals.
            </p>
            <p lang="en">
              I respect transgender individuals&apos; legitimate rights regarding their biological gender, but I do not respect or endorse the privileges brought by transgenderism.
            </p>
            <p lang="en">
              I only recognize the two biological genders of Male/Female and the corresponding He/She pronouns.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
