import { certificateGroups, certItem, featuredCertificates } from '../data/certificates';
import { useLightbox } from '../lib/shared';

function Certificate({ certificate }) {
  const open = useLightbox();
  const item = certItem(certificate);
  return (
    <button
      type="button"
      className={certificate.label ? 'card' : undefined}
      aria-haspopup="dialog"
      onClick={() => open(item)}
    >
      {certificate.label && <span className="label">{certificate.label}</span>}
      <img src={item.img} alt="" loading="lazy" />
      <b>{item.title}</b>
      <small>{item.meta}</small>
      {certificate.label && <span className="view">View certificate →</span>}
    </button>
  );
}

export default function Certificates() {
  return (
    <section id="certificates" className="sec">
      <div className="sec-head">
        <h2>Certificates</h2>
        <p className="intro">Selected credentials in software development, machine learning and AI. Open a certificate to view its PDF or verify it where available.</p>
      </div>
      <div className="cert-featured">
        {featuredCertificates.map(c => <Certificate key={c.pdf} certificate={c} />)}
      </div>
      <div className="cert-groups">
        {certificateGroups.map(({ name, certificates }) => (
          <details key={name}>
            <summary>{name}<small>{certificates.length} more</small></summary>
            {certificates.map(c => <Certificate key={c.pdf} certificate={c} />)}
          </details>
        ))}
      </div>
    </section>
  );
}
