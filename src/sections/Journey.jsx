import { earlierJourney, journey, upNext } from '../data/profile';
import { SHOW_TODOS } from '../lib/shared';

function Milestones({ entries }) {
  return (
    <ul className="log">
      {entries.filter(j => !j.todo || SHOW_TODOS).map(j => (
        <li key={j.title} className={j.todo ? 'todo' : undefined}>
          <time>{j.when}</time>
          <b>{j.title}</b>
          <span>{j.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="sec">
      <div className="sec-head">
        <h2>Journey</h2>
        <p className="intro">I started with interfaces, took on the backend, and now build applications around machine learning models.</p>
      </div>
      <div className="journey">
        <div>
          <Milestones entries={journey} />
          <details className="earlier">
            <summary>Earlier milestones · 2023–2025</summary>
            <Milestones entries={earlierJourney} />
          </details>
        </div>
        <aside className="card upnext-card">
          <h3>Up next</h3>
          <ul>{upNext.map(u => <li key={u.title}><b>{u.title}</b><span>{u.text}</span></li>)}</ul>
        </aside>
      </div>
    </section>
  );
}
