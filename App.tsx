
import React, { useState, useEffect, Suspense } from 'react';
import Hero from './components/Hero';
import ThreeBackground from './components/ThreeBackground';
import Skills from './components/Skills';
import ChatTerminal from './components/ChatTerminal';
import Projects from './components/Projects';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'terminal'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-cyan-500 selection:text-black">
      {/* 3D Background - Fixed */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <Suspense fallback={<div className="w-full h-full bg-black" />}>
          <ThreeBackground />
        </Suspense>
      </div>

      <Navigation activeSection={activeSection} />

      <main className="relative z-10">
        <section id="home" className="min-h-screen">
          <Hero />
        </section>

        <section id="skills" className="py-20 px-4 md:px-20 bg-black/40 backdrop-blur-sm border-y border-white/5">
          <Skills />
        </section>

        <section id="projects" className="py-20 px-4 md:px-20">
          <Projects />
        </section>

        <section id="terminal" className="py-20 px-4 md:px-20 bg-black/60">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-mono font-bold mb-8 text-cyan-400 border-l-4 border-cyan-400 pl-4">
              SECURE_COMMS_V3.0
            </h2>
            <ChatTerminal />
          </div>
        </section>
      </main>

      <footer className="relative z-10 py-10 text-center text-sm font-mono text-gray-500 border-t border-white/5">
        <p>&copy; {new Date().getFullYear()} SUDHANSHU_SHEKHAR // ENCRYPTED_PORTFOLIO</p>
        <p className="mt-2 text-[10px] uppercase tracking-widest opacity-30">Status: System Operational // Signal: Green</p>
      </footer>
    </div>
  );
};

export default App;
