import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#07080C] text-[#F3F4F6] light:bg-[#FAF6F1] light:text-[#1C120C] flex flex-col overflow-x-clip transition-[background-color,color] duration-300 ease-in-out motion-reduce:transition-none">
          {/* Skip to Main Content for Keyboard / Screen Reader Accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#EA580C] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" className="flex-1">
            <Hero />
            <About />
            <Education />
            <Skills />
            <Projects />
            <Journey />
            <Contact />
          </main>

          <Footer />
          <BackToTop />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
