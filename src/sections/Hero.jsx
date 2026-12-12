import { profile, proof } from '../data/profile';

export default function Hero({ roadmap }) {
  const now = roadmap.now;
  return (
    <>
      <header className="hero">
        <div>
          <div className="who">
            <figure className="photo"><img src={profile.photo} alt={`Portrait of ${profile.name}`} width="320" height="320" /></figure>
            <h1>{profile.name}</h1>
          </div>
          <p className="hero-role">Full-Stack Software Engineer</p>
          <p className="lede">{profile.lede}</p>
          <div className="ctas">
            <a className="pen solid" href="#projects">View projects ↓</a>
            <a className="pen" href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
          </div>
          <div className="hero-links">
            <a href={`mailto:${profile.email}`}>Email me</a>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.cv} target="_blank" rel="noopener noreferrer">Full CV</a>
          </div>
        </div>
        <aside className="card now" aria-label="What I'm doing right now">
          <h4><span className="live-dot" aria-hidden="true" />Right now</h4>
          <dl>
            <dt>Building</dt>
            <dd><a href="#eryysyn">Eryysyn</a>, an AI research platform that answers questions from your documents with citations. {now && <>Current focus: {now.name}.</>}</dd>
            <dt>Studying</dt>
            <dd>Fourth-year Computer Science student at Bataan Peninsula State University.</dd>
            <dt>Looking for</dt>
            <dd>A full-stack role or an ML / AI internship (OJT). <b>Available from December 2026.</b></dd>
            <dt>Based in</dt>
            <dd>Bataan, Philippines. Open to remote work or on-site roles in Metro Manila.</dd>
          </dl>
        </aside>
      </header>

      <ul className="proof" aria-label="Highlights">
        {proof.map(p => <li key={p.big}><b>{p.big}</b><span>{p.small}</span></li>)}
      </ul>
    </>
  );
}
