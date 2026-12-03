import { lazy, Suspense } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ConsentProvider } from './context/ConsentContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { TechStack } from './sections/TechStack';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Resume } from './sections/Resume';
import { Contact } from './sections/Contact';

const PrivacyPolicyModal = lazy(() => import('./components/PrivacyPolicyModal'));

export function App() {
  return (
    <ThemeProvider>
      <ConsentProvider>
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
              <CookieConsent />
              <Suspense fallback={null}>
                <PrivacyPolicyModal />
              </Suspense>
            </div>
          </MotionConfig>
        </LazyMotion>
      </ConsentProvider>
    </ThemeProvider>
  );
}

export default App;
