import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { eryysyn, fraud, smaller, votex, voteXTour, liwanagTour } from '../data/projects';
import { certItem, hackathonCert } from '../data/certificates';
import { useLightbox } from '../lib/shared';
import Logo from '../components/Logo';
import Todo from '../components/Todo';
import Schematic from './Schematic';
import ProjectTour from '../components/ProjectTour';

function VoteX() {
  const open = useLightbox();
  return (
    <article className="vx">
      <div className="project-overview">
        <div>
          <p className="label">{votex.label}</p>
          <h3>VoteX</h3>
          <p>{votex.line}</p>
          <p className="project-result"><b>4.06 / 5</b> from 100 students and 10 IT professionals</p>
          <div className="project-actions">
            <ProjectTour tour={voteXTour} />
            <Link className="pen" to="/votex">Read case study</Link>
          </div>
          <p className="project-access">Sign-in requires a school-issued account. <a href={votex.url} target="_blank" rel="noopener noreferrer">Visit VoteX ↗</a></p>
        </div>
        <button type="button" className="frame zoom" onClick={() => open(votex.dashboard)}
          aria-label="Enlarge the VoteX election dashboard">
          <img src={votex.dashboard.img} alt={votex.dashboard.title} width="1280" height="720" loading="lazy" />
        </button>
      </div>
      <div className="vx-architecture" id="votex-architecture" tabIndex={-1}>
        <h4>How VoteX works</h4>
        <p className="label">React → Node.js REST API → PostgreSQL</p>
      </div>
      <Schematic />
    </article>
  );
}

function Liwanag() {
  const open = useLightbox();
  const map = {
    img: '/liwanag/tour/street-illumination.jpg',
    title: 'LIWANAG street map with light poles coloured by brightness',
    meta: 'Balanga City · Demo data',
    figure: true,
  };
  return (
    <article className="feat project-overview" id="liwanag">
      <div>
        <p className="label">Kahanga-Hackathon · Oct 2025</p>
        <h3>LIWANAG</h3>
        <p>I built our team’s React dashboard to help Balanga City crews find poorly lit streets. It maps readings from our API down to individual light poles.</p>
        <p className="project-result"><b>Finalist</b> · 10 of 22 teams selected to present</p>
        <div className="project-actions">
          <ProjectTour tour={liwanagTour} />
          <Link className="pen" to="/liwanag">Read case study</Link>
        </div>
        <p className="project-access">We tested the <Link to="/liwanag#numbers">ESP32 sensor</Link> on a short stretch of road. The citywide map uses demo data.</p>
      </div>
      <button type="button" className="frame zoom" onClick={() => open(map)}
        aria-label="Enlarge the LIWANAG street lighting map">
        <img src={map.img} alt={map.title} width="1248" height="650" loading="lazy" />
      </button>
    </article>
  );
}

// 1 red dot among 578: the real fraud rate (492 of 284,807)
const WAFFLE = Array.from({ length: 578 }, (_, i) => i === 337);

function Compare() {
  const max = { caught: 98, alarms: Math.max(...fraud.models.map(m => m.alarms)) };
  const row = (label, k) => (
    <div className="cmp-row">
      <span className="cmp-l">{label}</span>
      <div className="cmp-bars">
        {fraud.models.map(m => (
          <span key={m.key} className={`cmp-${m.key}`} style={{ '--w': `${(m[k] / max[k]) * 100}%` }}>
            <i /><em>{m.chosen ? <b>{m[k]}</b> : m[k]}</em>
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div className="cmp" role="group" aria-label="Three versions of the model on the test set">
      <div className="cmp-key">
        {fraud.models.map(m => <span key={m.key} className={`k-${m.key}`}>{m.name}{m.chosen ? ', chosen' : ''}</span>)}
      </div>
      {row('Frauds caught, of 98', 'caught')}
      {row('False alarms', 'alarms')}
    </div>
  );
}

// How the test set stayed untouched: 5-fold CV on the training data for every choice.
function CrossValidation() {
  return (
    <div className="card cv">
      <div className="cv-fig" role="img" aria-label="Data split: 80% training data used in five folds, each fold held out once for validation; 20% test data used once at the end.">
        <div className="cv-cols"><span>Training data · 80%</span><span>Test · 20%</span></div>
        {[0, 1, 2, 3, 4].map(f => (
          <div className="cv-row" key={f}>
            <span className="cv-n">Fold {f + 1}</span>
            <div className="cv-train">{[0, 1, 2, 3, 4].map(k => <i key={k} className={k === f ? 'val' : undefined} />)}</div>
            <div className="cv-test" />
          </div>
        ))}
        <div className="cv-key"><span className="k-tr">train</span><span className="k-val">validate</span><span className="k-te">test, used once at the end</span></div>
      </div>
      <div className="cv-text">
        <p className="label">How I kept the test honest</p>
        <h4>Every decision was made with 5-fold cross-validation</h4>
        <ul>
          <li><b>Hyperparameters:</b> a grid search over 8 settings, each trained 5 times on different folds (40 fits), scored on AUPRC.</li>
          <li><b>Threshold:</b> picked from out-of-fold predictions, as the highest cutoff that still catches 85% of fraud.</li>
          <li><b>Test set:</b> 56,962 transactions the model never saw until the final evaluation.</li>
        </ul>
      </div>
    </div>
  );
}

function Fraud() {
  const open = useLightbox();
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 640px)').matches);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 640px)');
    const update = () => setMobile(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const chart = (
    <figure className="card fx-card">
      <p className="label">What the data showed</p>
      <h4>Fraud peaks at 2 AM</h4>
      <img src="/fraud/fraud-rate-by-hour.jpg" width="1400" height="494" alt="Bar chart of fraud rate by hour of day from my EDA notebook. The rate peaks at 2 AM at about 1.7 percent." loading="lazy" />
      <figcaption className="fx-note">From my EDA notebook. The fraud rate hits 1.71% at 2 AM against 0.17% overall, so I engineered an hour-of-day feature.</figcaption>
    </figure>
  );
  const methodology = (
    <>
      <CrossValidation />
      <ol className="pipeline" aria-label="Pipeline steps">
        {fraud.pipeline.map(p => <li key={p.step}><Logo name={p.icon} /><b>{p.step}</b><span>{p.how}</span></li>)}
      </ol>
    </>
  );

  return (
    <article className="feat" id="fraud">
      <div className="vx-head">
        <div>
          <h3>Credit card fraud detection</h3>
          <p className="label">{fraud.label} · <a href={fraud.repo} target="_blank" rel="noopener noreferrer">GitHub</a></p>
          <p className="line">{fraud.line}</p>
        </div>
        <a className="pen" href={fraud.repo} target="_blank" rel="noopener noreferrer">View the code</a>
      </div>
      <div className="fx">
        <div className="card fx-card">
          <p className="label">The challenge</p>
          <h4>Only 1 in 578 transactions is fraud</h4>
          <div className="waffle" role="img" aria-label="578 dots, one of them red: 492 frauds among 284,807 transactions">
            {WAFFLE.map((hit, i) => <i key={i} className={hit ? 'hit' : undefined} />)}
          </div>
          <p className="fx-note">492 frauds in 284,807 transactions. A model that always says "legit" is 99.83% accurate and catches nothing, so I optimised for AUPRC instead of accuracy.</p>
        </div>
        {!mobile && chart}
        <div className="card fx-card">
          <p className="label">The trade-off</p>
          <h4>Where to draw the line</h4>
          <Compare />
          <p className="fx-note">Tuning cut false alarms from 168 to 15 but missed 4 more frauds. So I picked a lower threshold, 0.037, using cross-validation. It catches all 86 again, with fewer false alarms than the baseline.</p>
          <p className="fx-auprc">Tuning raised AUPRC from <b>{fraud.auprc.baseline.toFixed(3)}</b> to <b>{fraud.auprc.tuned.toFixed(3)}</b>.</p>
          <button className="linkbtn" onClick={() => open({ ...fraud.prCurve, figure: true })}>See the precision-recall curve</button>
        </div>
      </div>
      {mobile ? (
        <details className="fraud-details">
          <summary>Data, validation and deployment</summary>
          {chart}
          {methodology}
        </details>
      ) : methodology}
    </article>
  );
}

function Eryysyn({ roadmap }) {
  return (
    <article className="feat" id="eryysyn">
      <div className="vx-head">
        <div>
          <h3>Eryysyn <span className="badge">in progress</span></h3>
          <p className="label">{eryysyn.label} · <a href={eryysyn.repo} target="_blank" rel="noopener noreferrer">GitHub</a></p>
          <p className="line">{eryysyn.line}</p>
        </div>
        <a className="pen" href={eryysyn.repo} target="_blank" rel="noopener noreferrer">Follow the build</a>
      </div>
      <ol className="phases">
        {roadmap.phases.map(p => (
          <li key={p.n} className={p.state} aria-current={p.state === 'now' ? 'step' : undefined} title={p.status}>
            <span className="n">{p.n}</span><b>{p.name}</b>
            {p.state === 'now' && <em>in progress</em>}
            {p.state === 'skipped' && <em>folded into phase 3</em>}
          </li>
        ))}
      </ol>
      {roadmap.note && <p className="phase-note"><b>Latest:</b> {roadmap.note}</p>}
      <p className="phase-src">Progress is read live from the project's <a href={eryysyn.roadmap} target="_blank" rel="noopener noreferrer">roadmap notes</a>{roadmap.live ? '' : ' (showing the last saved copy)'}.</p>
    </article>
  );
}

function More() {
  const open = useLightbox();
  return (
    <div className="more">
      <div className="tile">
        <img src={`/certs/${hackathonCert.img}.jpg`} alt="SiKAPTala 2026 certificate of participation" loading="lazy" />
        <div className="body">
          <p className="label">SiKAPTala 2026 · Top 10 of 70+ teams</p>
          <h3>AGAPAY</h3>
          <p>Our team enhanced this medication companion app for SiKAPTala. I helped prioritise features that fit the competition theme.</p>
          <button className="linkbtn go" onClick={() => open(certItem(hackathonCert))}>View certificate</button>
        </div>
      </div>
      <div className="smaller">
        <h4>Also built</h4>
        <ul>
          {smaller.map(s => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer"><b>{s.name}</b></a>
              <span>{s.todo ? <Todo fallback={s.meta}>{s.text} · {s.meta}</Todo> : `${s.text} · ${s.meta}`}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Projects({ roadmap }) {
  return (
    <section id="projects" className="sec">
      <div className="sec-head">
        <h2>Projects</h2>
        <p className="intro">Explore the apps I’ve built, the decisions behind them and the code I’ve shared.</p>
      </div>
      <VoteX />
      <Liwanag />
      <Fraud />
      <Eryysyn roadmap={roadmap} />
      <More />
    </section>
  );
}
