import { useEffect, useState } from 'react';
import snapshot from '@/data/contributions.json';
import { MaterialIcon } from './MaterialIcon';

export const profileUrl = 'https://github.com/glowingstone124';

export function GithubIcon() {
  return (
    <svg width="1.3em" height="1.3em" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.5c-2.23.48-2.7-1.08-2.7-1.08-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.67.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.08-1.88 3.75-3.66 3.95.29.25.54.74.54 1.49v2.33c0 .22.15.47.55.39A8 8 0 0 0 8 0Z"/>
    </svg>
  );
}

interface Day {
  date: string;
  count: number;
  level: number;
}

function dateAt(start: string, index: number) {
  return new Date(Date.parse(start) + index * 86400000).toISOString().slice(0, 10);
}

// Public calendar snapshot from the same endpoint, available before the first request.
const fallback = snapshot.counts.map((count, index) => ({
  date: dateAt(snapshot.start, index), count, level: snapshot.levels[index],
}));

function validCalendar(days: Day[]) {
  return Array.isArray(days) && [365, 366].includes(days.length)
    && days[0].date >= snapshot.start
    && days.every(({ date, count, level }, i) =>
      date === dateAt(days[0].date, i) && Number.isInteger(count) && count >= 0
      && Number.isInteger(level) && level >= 0 && level <= 4);
}

export function Contributions() {
  const [days, setDays] = useState(fallback);
  const [selected, setSelected] = useState<Day>();
  useEffect(() => {
    const controller = new AbortController();
    fetch('https://github-contributions-api.jogruber.de/v4/glowingstone124?y=last', {
      signal: controller.signal,
    }).then(response => response.json()).then(({ contributions }) => {
      if (!controller.signal.aborted && validCalendar(contributions)) setDays(contributions);
    }).catch(() => { /* Keep the dated snapshot when offline. */ });
    return () => controller.abort();
  }, []);

  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const end = days[days.length - 1].date;
  return (
    <section className="calendar home-section" aria-labelledby="calendar-title">
      <header>
        <h2 id="calendar-title"><GithubIcon /> GitHub 贡献</h2>
        <a href={profileUrl} target="_blank" rel="noreferrer">@glowingstone124 <MaterialIcon name="north_east" small /></a>
      </header>
      <div className="calendar-scroll" dir="rtl">
        <div className="year" dir="ltr" style={{gridTemplateColumns: 'repeat(' + weeks + ', minmax(0, 1fr))'}}
          onPointerLeave={() => setSelected(undefined)}>
          {['一','三','五'].map((label,i) => (
            <span key={label} className="weekday" style={{gridRow: 3 + i * 2}}>{label}</span>
          ))}
          {days.map(({date}, i) => {
            const week = Math.floor((i + offset) / 7);
            if (!date.endsWith('-01') || week >= weeks - 1) return null;
            return <span key={date} style={{gridColumn: week + 1, gridRow: 1}}>{Number(date.slice(5,7))}月</span>;
          })}
          {days.map((day,i) => (
            <i key={day.date} data-level={day.level}
              style={{gridColumn: Math.floor((i + offset) / 7) + 1, gridRow: (i + offset) % 7 + 2}}
              onPointerEnter={() => setSelected(day)}
              onPointerDown={() => setSelected(day)}
              title={day.date + ' · ' + day.count + ' 次贡献'} />
          ))}
        </div>
      </div>
      <footer>
        <span>{selected ? selected.date : '过去一年'} <b>{(selected?.count ?? total).toLocaleString('en-US')}</b> 次贡献
          {!selected && <small>截至 {end}</small>}
        </span>
        <span className="legend">少 {[0,1,2,3,4].map(level => <i key={level} data-level={level} />)} 多</span>
      </footer>
    </section>
  );
}
