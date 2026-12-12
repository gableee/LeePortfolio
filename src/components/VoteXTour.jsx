import { useRef, useState } from 'react';
import { reducedMotion } from '../lib/shared';
import './VoteXTour.css';

const chapters = [
  ['01-platform', 'Discover VoteX', 'Follow the voter path from the homepage to the school sign-in screen.'],
  ['02-candidates', 'Compare candidates', 'Browse both offices, then compare the presidential candidates’ proposals for library hours and budget transparency.'],
  ['03-cast-ballot', 'Cast a ballot', 'Choose a president and vice president, review both selections and submit a simulated ballot.'],
  ['04-receipt-verification', 'Verify a receipt', 'Follow one sample receipt from pending to confirmed on a local Hardhat test network. The public record keeps ballot choices private.'],
  ['05-results', 'Review results', 'Filter the rankings by office. Turnout still covers the entire election, with 280 of 400 eligible voters participating.'],
  ['06-sentiment', 'Analyse feedback', 'Explore 120 fictional responses, then filter for negative feedback about the voting experience.'],
  ['07-forecast', 'Compare forecasts', 'Compare candidate momentum across four practice rounds. Forecast scores are separate from official vote counts.'],
];

export default function VoteXTour() {
  const dialog = useRef(null);
  const [index, setIndex] = useState(null);
  const [file, title, caption] = chapters[index] ?? [];
  const last = index === chapters.length - 1;

  function start() {
    setIndex(0);
    dialog.current.showModal();
  }

  return (
    <>
      <button className="pen solid" type="button" aria-haspopup="dialog" onClick={start}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path fill="currentColor" d="M2 1v12L13 7z" />
        </svg>
        Explore VoteX
      </button>
      <dialog ref={dialog} className="vx-tour" aria-labelledby="tour-title"
        onClose={() => setIndex(null)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}>
        <div className="tour-inner">
          <header>
            <h2 id="tour-title">VoteX <span>Product tour</span></h2>
            <button className="tour-close" type="button" aria-label="Close tour"
              onClick={() => dialog.current.close()}>×</button>
          </header>
          {index !== null && (
            <div className="tour-layout">
              <nav aria-label="Tour chapters">
                {chapters.map(([id, name], i) => (
                  <button key={id} type="button" aria-current={index === i ? 'step' : undefined}
                    aria-label={`${i + 1}. ${name}`} onClick={() => setIndex(i)}>
                    <span className="mono">0{i + 1}</span><span>{name}</span>
                  </button>
                ))}
              </nav>
              <div className="tour-stage">
                <video key={file} src={`/votex/tour/${file}.mp4`} poster={`/votex/tour/${file}.jpg`}
                  aria-label={title} aria-describedby="tour-caption" controls muted playsInline
                  autoPlay={!reducedMotion()} preload="metadata" />
                <div aria-live="polite" aria-atomic="true">
                  <h3>{title}</h3>
                  <p id="tour-caption">{caption}</p>
                </div>
              </div>
            </div>
          )}
          <footer>
            <span className="label">Simulated election · Fictional data</span>
            <div>
              <button className="pen" type="button" disabled={!index}
                onClick={() => setIndex(index - 1)}>← Previous</button>
              <button className="pen solid" type="button"
                onClick={() => last ? dialog.current.close() : setIndex(index + 1)}>
                {last ? 'Finish tour' : 'Next →'}
              </button>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}
