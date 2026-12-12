import { beyond, facts } from '../data/profile';
import { SHOW_TODOS } from '../lib/shared';

export default function About() {
  const shown = facts.filter(f => !f.todo || SHOW_TODOS);
  return (
    <section id="about" className="sec">
      <div className="about">
        <div className="story">
          <h2>About me</h2>
          <p className="big">I’m Lee, a full-stack software engineer drawn to machine learning and AI.</p>
          <p>I started with React because I liked seeing an idea take shape on screen. Then I wanted to know where the data came from, who could change it and what happened when something went wrong. Those questions led me to backend development.</p>
          <p>What fascinates me about machine learning is that a model can learn patterns from examples. I want to bring that together with my full-stack experience, from training and evaluating a model to building the interface where someone uses its predictions.</p>
          <p>I’ve also coached young volleyball players in Bataan. One skill I value on the court and on an engineering team is explaining an idea in a way that makes sense to the person listening.</p>
        </div>
        <aside className="card facts-card">
          <h3>Quick facts</h3>
          <dl>
            {shown.map(f => [
              <dt key={f.k + 't'}>{f.k}</dt>,
              <dd key={f.k + 'd'} className={f.todo ? 'todo' : undefined}>{f.v}</dd>,
            ])}
          </dl>
        </aside>
      </div>

      <div className="beyond">
        <h3>Leadership &amp; teamwork</h3>
        <div className="beyond-row">
          {beyond.map(b => (
            <div className="card" key={b.title}><p className="label">{b.when}</p><h4>{b.url ? <a className="plain-link" href={b.url} target="_blank" rel="noopener noreferrer">{b.title}</a> : b.title}</h4><ul className="points">{b.points.map(p => <li key={p}>{p}</li>)}</ul></div>
          ))}
        </div>
      </div>
    </section>
  );
}
