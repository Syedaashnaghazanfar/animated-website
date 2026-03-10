import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import StatusBar from '@/components/StatusBar';
import AnimatedBackground from '@/components/AnimatedBackground';
import CursorGlow from '@/components/CursorGlow';
import PageLoader from '@/components/PageLoader';
import CommandPalette from '@/components/CommandPalette';
import KonamiEasterEgg from '@/components/KonamiEasterEgg';
import JournalArticle from '@/components/JournalArticle';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import TechStack from '@/components/sections/TechStack';
import Journal from '@/components/sections/Journal';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import { journalEntries } from '@/data/data';

export default function App() {
  const [activeJournal, setActiveJournal] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  const handleLoaderComplete = useCallback(() => setLoaded(true), []);

  const selectedEntry = activeJournal
    ? journalEntries.find((e) => e.id === activeJournal) ?? null
    : null;

  return (
    <>
      {/* Page loader */}
      {!loaded && <PageLoader onComplete={handleLoaderComplete} />}

      <div className={`relative min-h-screen pt-7 ${!loaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}>
        <StatusBar />
        <AnimatedBackground />
        <CursorGlow />
        <CommandPalette onSelectJournal={(id) => setActiveJournal(id)} />
        <KonamiEasterEgg />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <Projects />
          <TechStack />
          <Journal onSelectEntry={(id) => setActiveJournal(id)} />
          <Contact />
        </main>
        <Footer />

        {/* Journal article overlay */}
        <AnimatePresence>
          {selectedEntry && (
            <JournalArticle
              entry={selectedEntry}
              onBack={() => setActiveJournal(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
