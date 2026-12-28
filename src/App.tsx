import { useCallback, useState } from 'react';
import './lib/gsap';
import { ProjectItem } from './data/portfolio';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { OpeningVoyageAct } from './components/OpeningVoyageAct';
import { SelectedWorkDeck } from './components/SelectedWorkDeck';
import { SkillsSection } from './components/SkillsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDetailDrawer } from './components/ProjectDetailDrawer';
import { ParallaxSeaPassage } from './components/ParallaxSeaPassage';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <div className="relative min-h-screen bg-[#F4EFE1] text-[#151B26]">
      <CustomCursor />
      <Navbar />

      <main>
        {/* Chapters 00 -> 00.5 -> 01: Windmill Village -> East Blue -> Harbour Village */}
        <OpeningVoyageAct />

        <ParallaxSeaPassage topColor="#EFE5CE" bottomColor="#0F1B2B" />

        {/* 02: Archipelago of Creations (Sticky Projects Deck) */}
        <SelectedWorkDeck onSelectProject={setSelectedProject} />

        <ParallaxSeaPassage topColor="#0B1420" bottomColor="#153B50" />

        {/* 03: The Training Grounds (RPG Skills Screen) */}
        <SkillsSection />

        <ParallaxSeaPassage topColor="#E8DEC4" bottomColor="#153B50" />

        {/* 04: The Shipyard (Services Workbench) */}
        <ServicesSection />

        <ParallaxSeaPassage topColor="#F4EFE1" bottomColor="#121F30" />

        {/* 05: Navigation Room (The Voyage Plan) */}
        <ProcessSection />
      </main>

      {/* 06: Final Island — Sunset Harbour (Contact) */}
      <ContactSection />

      <ProjectDetailDrawer
        project={selectedProject}
        onClose={closeProject}
      />
    </div>
  );
}

export default App;
