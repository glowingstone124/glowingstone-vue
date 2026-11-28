import { useEffect, useRef } from 'react';
import { journals } from 'virtual:blog-manifest';
import { renderSanitizedMarkdown } from '@/lib/markdown';
import type { JournalEntry } from '@/types/blog';

function JournalCard({ journal }: { journal: JournalEntry }) {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    let active = true;
    void renderSanitizedMarkdown(el, journal.body).then(() => {
      if (!active && bodyRef.current) {
        bodyRef.current.textContent = '';
      }
    });
    return () => {
      active = false;
    };
  }, [journal.body]);

  return (
    <article className="md-note-card md-card-tonal interactive md-card-interactive md-state-layer">
      <div className="note-top-bar">
        <span className="md-assist-chip primary">#{String(journal.id).padStart(2, '0')}</span>
        <span className="md-label-small note-time">{journal.time}</span>
      </div>
      <h3 className="md-title-large">{journal.title}</h3>
      <div ref={bodyRef} className="note-content md-body-medium" />
    </article>
  );
}

export function JournalsSection() {
  return (
    <section className="md-journals-section below-fold-section" aria-labelledby="journals-heading">
      <header className="journals-header">
        <h2 id="journals-heading" className="md-headline-medium section-heading">
          小记与便签
        </h2>
        <span className="md-assist-chip secondary">{journals.length} 则</span>
      </header>

      <div className="journals-grid">
        {journals.map((journal) => (
          <JournalCard key={journal.filename} journal={journal} />
        ))}
      </div>
    </section>
  );
}
