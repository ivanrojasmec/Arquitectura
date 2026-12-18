import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroTriptych } from './components/hero/HeroTriptych';
import { TeamSection } from './components/TeamSection';
import { ServicesSection } from './components/ServicesSection';
import { IdeologySection } from './components/IdeologySection';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { ArchitectModal } from './components/ArchitectModal';
import type { Architect } from './data/studioData';

export function App() {
  const [selectedArchitect, setSelectedArchitect] = useState<Architect | null>(null);

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#17191A]">
      <Navbar />

      <main>
        <HeroTriptych />
        <TeamSection onSelectArchitect={setSelectedArchitect} />
        <ServicesSection onSelectArchitect={setSelectedArchitect} />
        <IdeologySection />
        <QuoteSection onSelectArchitect={setSelectedArchitect} />
      </main>

      <Footer />

      <ArchitectModal
        architect={selectedArchitect}
        onClose={() => setSelectedArchitect(null)}
      />
    </div>
  );
}

export default App;
