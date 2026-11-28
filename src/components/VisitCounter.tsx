import { useEffect, useState } from 'react';

const COUNTER_BASE = 'https://blog-visit-counter.hanserofficial.workers.dev';
let sessionIncremented = false;

export function VisitCounter() {
  const [visitCount, setVisitCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function syncVisitCounter() {
      try {
        const res = await fetch(`${COUNTER_BASE}/count`, { signal: controller.signal });
        if (res.ok) {
          const data = (await res.json()) as { visit_count?: number };
          if (typeof data.visit_count === 'number') {
            setVisitCount(data.visit_count);
          }
        }
      } catch {
        // Ignore transient network errors for optional analytics counter
      }

      if (!sessionIncremented) {
        sessionIncremented = true;
        try {
          await fetch(`${COUNTER_BASE}/increment`, { signal: controller.signal });
        } catch {
          // Ignore transient network errors
        }
      }
    }

    void syncVisitCounter();
    return () => controller.abort();
  }, []);

  return (
    <div className="counter-wrap">
      <span className="md-assist-chip counter-chip">
        <span className="live-dot" aria-hidden="true" />
        <span>累计浏览人次: {visitCount ?? '...'}</span>
      </span>
    </div>
  );
}
