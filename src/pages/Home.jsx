import { useEffect } from 'react';
import useEryysyn from '../lib/useEryysyn';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import Projects from '../sections/Projects';
import Skills from '../sections/Skills';
import Journey from '../sections/Journey';
import About from '../sections/About';
import GitHubActivity from '../sections/GitHubActivity';
import Certificates from '../sections/Certificates';

const LINKS = ['Projects', 'Skills', 'Journey', 'About', 'GitHub', 'Certificates', 'Contact']
  .map(label => ({ label, href: '#' + label.toLowerCase() }));

export default function Home() {
  const roadmap = useEryysyn();
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const card = entry.target;
        if (card.matches('h2')) {
          card.classList.add('draw-rule');
        } else {
          const order = [...card.parentElement.children].indexOf(card);
          card.style.setProperty('--reveal-delay', order * 65 + 'ms');
          card.classList.add('reveal-card');
        }
        observer.unobserve(card);
      }
    }, { rootMargin: '0px 0px -7% 0px' });
    document.querySelectorAll('.sec-head h2, .about .story > h2, footer.site.home h2, .skill-group, .cert-featured button')
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav links={LINKS} spy />
      <main className="wrap" id="main" tabIndex={-1}>
        <Hero roadmap={roadmap} />
        <Projects roadmap={roadmap} />
        <Skills />
        <Journey />
        <About />
        <GitHubActivity />
        <Certificates />
      </main>
      <Footer home />
    </>
  );
}
