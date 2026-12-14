import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import useNearViewport from '../lib/useNearViewport';
import useGitHub, { ago } from '../lib/useGitHub';

const Failed = ({ what }) => (
  <p className="gh-empty">Couldn't load {what} right now. <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">See it on GitHub</a>.</p>
);

function Checked({ updated }) {
  const [, tick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => tick(n => n + 1), 30000);
    return () => clearInterval(timer);
  }, []);
  return <span className="gh-live">{updated.cached ? 'Cached' : 'Fetched'} · {ago(updated.at)}</span>;
}

const fullDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

function Heatmap({ data }) {
  const scroller = useRef(null);
  const [selected, setSelected] = useState(null);
  const last = data.cells.length - 1;
  const first = data.cells.length - data.dayCount;
  const index = selected ?? last;
  const day = data.cells[index];
  const label = `${day.count} contribution${day.count === 1 ? '' : 's'} on ${fullDate.format(new Date(day.date + 'T00:00:00'))}`;

  useEffect(() => {
    const el = scroller.current;
    el.scrollLeft = el.scrollWidth;
  }, []);

  function navigate(event) {
    const next = {
      ArrowRight: index + 7, ArrowLeft: index - 7, ArrowUp: index - 1, ArrowDown: index + 1,
      Home: first, End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = Math.max(first, Math.min(last, next));
    setSelected(target);
    scroller.current.querySelector('.gh-grid').children[target].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  return (
    <>
      <div className="gh-scroll" ref={scroller} role="slider" tabIndex={0}
        aria-label="Contributions by date. Up and down move by day, left and right by week."
        aria-valuemin={1} aria-valuemax={data.dayCount} aria-valuenow={index - first + 1}
        aria-valuetext={label} onKeyDown={navigate}>
        <div data-cal style={{ '--weeks': data.weeks }}>
          <div className="gh-months">{data.months.map(m => <span key={m.w} style={{ gridColumn: m.w + 1 }}>{m.name}</span>)}</div>
          <div className="gh-grid">
            {data.cells.map((d, i) => d
              ? <i key={d.date} data-l={d.level} className={d.date === data.busiest.date ? 'peak' : undefined}
                  data-selected={i === index || undefined} onMouseEnter={() => setSelected(i)} onClick={() => setSelected(i)} />
              : <i key={i} className="pad" />)}
          </div>
        </div>
      </div>
      <div className="gh-foot">
        <span className="gh-day">{label}</span>
        <span><i className="peak-key" aria-hidden="true" /> busiest day</span>
        <span className="gh-legend" aria-hidden="true">Less {[0, 1, 2, 3, 4].map(l => <i key={l} data-l={l} />)} More</span>
      </div>
    </>
  );
}

function Calendar({ data, updated }) {
  return (
    <div className="card gh-cal">
      <div className="gh-top"><span className="mono">&gt;_ github.com/{profile.github}</span>{updated && <Checked updated={updated} />}<a className="pen" href={profile.githubUrl} target="_blank" rel="noopener noreferrer">View profile</a></div>
      {data && data !== 'error' && (
        <dl className="gh-stats">
          <div><dt>Contributions</dt><dd>{data.total.toLocaleString()}</dd><span>in the last year</span></div>
          <div><dt>Active days</dt><dd>{data.active}</dd><span>of {data.dayCount} shown</span></div>
          <div><dt>Longest streak</dt><dd>{data.longest} days</dd><span>{data.current > 1 ? `current streak: ${data.current} days` : 'in a row'}</span></div>
          <div className="peak"><dt>Busiest day</dt><dd>{data.busiest.count}</dd><span>contributions on {data.busiest.label}</span></div>
        </dl>
      )}
      {data === undefined ? <p className="gh-empty">Loading contributions…</p>
        : data === 'error' ? <Failed what="the contribution calendar" />
        : <Heatmap key={data.cells.at(-1).date} data={data} />}
    </div>
  );
}

function Feed({ commits }) {
  let body;
  if (commits === undefined) body = <li className="gh-empty">Loading…</li>;
  else if (commits === 'error') body = <li className="gh-empty"><Failed what="recent commits" /></li>;
  else if (!commits.length) body = <li className="gh-empty">No recent public commits to display.</li>;
  else body = commits.map(c => (
    <li key={c.repo + c.sha}>
      <time dateTime={c.when} title={fullDate.format(new Date(c.when))}>{shortDate.format(new Date(c.when))}</time>
      <a className="gh-repo" href={c.pullUrl || `https://github.com/${c.repo}`} target="_blank" rel="noopener noreferrer">
        {c.repo.split('/')[1]}{c.number && ` #${c.number}`}
      </a>
      <a className="gh-subject" href={c.pullUrl || c.url} target="_blank" rel="noopener noreferrer">{c.msg}</a>
      <a className="gh-sha" href={c.url} aria-label={`View commit ${c.sha.slice(0, 7)}`} target="_blank" rel="noopener noreferrer">{c.sha.slice(0, 7)} ↗</a>
    </li>
  ));
  return (
    <div className="card gh-feedcard">
      <h3>{Array.isArray(commits) && commits.length > 0 && commits.every(c => c.pullUrl) ? 'Recently merged' : 'Recent activity'}</h3>
      <ul className="gh-feed">{body}</ul>
    </div>
  );
}

export default function GitHubActivity() {
  const [section, ready] = useNearViewport();
  const { calendar, commits, updated } = useGitHub(profile.github, ready);
  return (
    <section id="github" ref={section} className="sec">
      <div className="sec-head">
        <h2>On GitHub</h2>
        <p className="intro">A year of contributions and the latest changes I’ve pushed to public repositories.</p>
      </div>
      <div className="gh">
        <Calendar data={calendar} updated={updated} />
        <Feed commits={commits} />
      </div>
    </section>
  );
}
