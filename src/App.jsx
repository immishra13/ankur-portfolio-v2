import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Hero from './components/Hero';
import About from './components/About';
import TechProjects from './components/TechProjects';
import EventExperience from './components/EventExperience';
import Timeline from './components/Timeline';
import Counters from './components/Counters';
import Gallery from './components/Gallery';
import Skills from './components/Skills';
import FutureVision from './components/FutureVision';
import PersonalityQuiz from './components/PersonalityQuiz';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Cinematic intro duration
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 5500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-container">
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: '#010103',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div style={{ textAlign: 'center', width: '100%', padding: '0 20px' }}>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                style={{
                  color: 'white',
                  fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                  fontWeight: 300,
                  letterSpacing: '1px',
                  marginBottom: '1rem'
                }}
              >
                Some people build software.
              </motion.h2>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.0, duration: 1 }}
                style={{
                  color: 'white',
                  fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                  fontWeight: 300,
                  letterSpacing: '1px',
                  marginBottom: '1rem'
                }}
              >
                Some manage real-world experiences.
              </motion.h2>
              <motion.h1
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ delay: 3.5, duration: 2, ease: "easeOut" }}
                className="text-gradient-tech"
                style={{
                  fontSize: 'clamp(2rem, 6vw, 4rem)',
                  fontWeight: 900,
                  letterSpacing: '6px',
                  marginTop: '3rem',
                  textTransform: 'uppercase'
                }}
              >
                Few do both.
              </motion.h1>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showIntro && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <Hero />
          <About />
          <Timeline />
          <Counters />
          <TechProjects />
          <EventExperience />
          <Gallery />
          <Skills />
          <PersonalityQuiz />
          <FutureVision />
          <Contact />
          <Footer />
          <Chatbot />
        </motion.div>
      )}
    </div>
  );
}

export default App;
