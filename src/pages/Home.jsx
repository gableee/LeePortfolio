import { useEffect } from 'react';
import { profile } from '../data/profile';
import useGitHub from '../lib/useGitHub';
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
  const { calendar, commits, updated } = useGitHub(profile.github);
  const roadmap = useEryysyn();
  useEffect(() => { document.title = `${profile.name} · CS student, ML and full-stack`; }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav links={LINKS} spy />
      <main className="wrap" id="main">
        <Hero roadmap={roadmap} />
        <Projects roadmap={roadmap} />
        <Skills />
        <Journey />
        <About />
        <GitHubActivity calendar={calendar} commits={commits} updated={updated} />
        <Certificates />
      </main>
      <Footer home />
    </>
  );
}
