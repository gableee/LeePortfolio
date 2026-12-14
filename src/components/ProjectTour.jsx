import { useId, useRef, useState } from 'react';
import { reducedMotion } from '../lib/shared';
import './ProjectTour.css';

export default function ProjectTour({ tour }) {
  const { name, directory, note, chapters } = tour;
  const id = useId();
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
        Explore {name}
      </button>
      <dialog ref={dialog} className="project-tour" aria-labelledby={id}
        onClose={() => setIndex(null)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}>
        <div className="tour-inner">
          <header>
            <h2 id={id}>{name} <span>Product tour</span></h2>
            <button className="tour-close" type="button" aria-label="Close tour"
              onClick={() => dialog.current.close()}>×</button>
          </header>
          {index !== null && (
            <div className="tour-layout">
              <nav aria-label="Tour chapters">
                {chapters.map(([id, name], i) => (
                  <button key={id} type="button" aria-current={index === i ? 'step' : undefined}
                    onClick={() => setIndex(i)}>
                    <span className="mono">0{i + 1}</span>{' '}<span>{name}</span>
                  </button>
                ))}
              </nav>
              <div className="tour-stage">
                <video key={file} src={`${directory}/${file}.mp4`} poster={`${directory}/${file}.jpg`}
                  aria-label={title} aria-describedby={id + '-caption'} controls muted playsInline
                  autoPlay={!reducedMotion()} preload="metadata" />
                <div aria-live="polite" aria-atomic="true">
                  <div key={file}>
                    <h3>{title}</h3>
                    <p id={id + '-caption'}>{caption}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <footer>
            <span className="label">{note}</span>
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
