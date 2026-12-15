import { useEffect } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { About } from './sections/About';
import { Achievements } from './sections/Achievements';
import { Blog } from './sections/Blog';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { OpenSource } from './sections/OpenSource';
import { Projects } from './sections/Projects';
import { Resume } from './sections/Resume';
import { Skills } from './sections/Skills';
import { Testimonials } from './sections/Testimonials';

function App() {
  // Deep links (e.g. /#projects): the browser tries to scroll before React has rendered
  // the sections, so scroll to the target once the app has mounted.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        {/* Optional sections – each hides itself when its data array is empty. */}
        <Achievements />
        <OpenSource />
        <Testimonials />
        <Blog />
        <Contact />
        <Resume />
      </main>
      <Footer />
    </>
  );
}

export default App;
