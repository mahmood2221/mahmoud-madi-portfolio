import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { TechStack } from './sections/TechStack';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Resume } from './sections/Resume';
import { Contact } from './sections/Contact';

export function App() {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
            <Navbar />
            <main>
              <Hero />
              <About />
              <TechStack />
              <Skills />
              <Projects />
              <Resume />
              <Contact />
            </main>
            <Footer />
          </div>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}

export default App;
