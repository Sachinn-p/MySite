import BackgroundEffects from '../components/effects/BackgroundEffects';
import ScrollEffects from '../components/effects/ScrollEffects';
import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import Credentials from '../components/sections/Credentials';
import Experience from '../components/sections/Experience';
import Hero from '../components/sections/Hero';
import LiveSystems from '../components/sections/LiveSystems';
import Projects from '../components/sections/Projects';
import Skills from '../components/sections/Skills';
import Terminal from '../components/sections/Terminal';

export default function HomePage() {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <BackgroundEffects />
      <Header />
      <main id="main-content" className="page" tabIndex={-1}>
        <Hero />
        <Skills />
        <Experience />
        <LiveSystems />
        <Projects />
        <Credentials />
        <Terminal />
      </main>
      <Footer />
      <ScrollEffects />
    </div>
  );
}
