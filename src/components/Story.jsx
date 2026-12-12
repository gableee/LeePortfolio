import { Children, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import AutoVideo from './AutoVideo';
import Footer from './Footer';
import Nav from './Nav';

// Frame for a project story page: nav with reading progress, hero, facts, footer.
export function StoryPage({ title, lede, heroVideo, facts, readTime, links, footer, children }) {
  useEffect(() => { document.title = `${title} · ${profile.name}`; }, [title]);
  const chapters = Children.toArray(children).filter(child => child.type === Chapter);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav links={links} progress />
      <main className="wrap" id="main">
        <header className="story-hero">
          <Link className="back" to="/#projects">Back to projects</Link>
          <div className="story-top">
            <div>
              <h1>{title}</h1>
              <p className="lede" style={{ marginTop: 18, maxWidth: '40ch' }}>{lede}</p>
            </div>
            <div className="frame"><AutoVideo name={heroVideo} label={`${title} overview`} eager /></div>
          </div>
          <dl className="facts">
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <nav className="chapters" id="chapters" aria-label={`${title} chapters`} tabIndex={-1}>
            <div className="toolbar">
              <h2>In this case study</h2>
              <span className="label">{readTime} · {chapters.length} chapters</span>
            </div>
            <ol>
              {chapters.map(({ props }) => (
                <li key={props.id}>
                  <a href={`#${props.id}`}>
                    <span aria-hidden="true">{String(props.n).padStart(2, '0')}</span>
                    {props.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </header>
        {children}
      </main>
      <Footer title={footer.title} text={footer.text} />
    </>
  );
}

export function Chapter({ id, n, of, title, children }) {
  return (
    <section className="chapter" id={id} aria-labelledby={`${id}-heading`} tabIndex={-1}>
      <div className="ch-head">
        <span className="label">Chapter {n} of {of}</span>
        <h2 id={`${id}-heading`}>{title}</h2>
        <a href="#chapters">↑ Chapters</a>
      </div>
      {children}
    </section>
  );
}

export function NextStory({ to, title, text, frame }) {
  return (
    <Link className="next-story" to={to}>
      <div><span className="label">Next story</span><h3>{title}</h3><p>{text}</p></div>
      <img src={`/frames/${frame}.jpg`} alt="" loading="lazy" />
    </Link>
  );
}
