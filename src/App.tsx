import { useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ProjectItem } from './data/portfolio';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EastBlueTransition } from './components/EastBlueTransition';
import { AboutSection } from './components/AboutSection';
import { SelectedWorkDeck } from './components/SelectedWorkDeck';
import { SkillsSection } from './components/SkillsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDetailDrawer } from './components/ProjectDetailDrawer';
import { OceanWaveDivider } from './components/PixelArt';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="relative min-h-screen bg-[#F4EFE1] text-[#151B26]">
      <CustomCursor />
      <Navbar />

      <main>
        {/* 00: Windmill Village (East Blue) */}
        <HeroSection />

        {/* Leaving East Blue Open Sea Passage */}
        <EastBlueTransition />

        {/* 01: First Island — Harbour Village (About Me) */}
        <AboutSection />

        <OceanWaveDivider topColor="#EFE5CE" bottomColor="#0F1B2B" />

        {/* 02: Archipelago of Creations (Pinned Projects Deck) */}
        <SelectedWorkDeck onSelectProject={setSelectedProject} />

        <OceanWaveDivider topColor="#0F1B2B" bottomColor="#E8DEC4" />

        {/* 03: The Training Grounds (RPG Skills Screen) */}
        <SkillsSection />

        <OceanWaveDivider topColor="#E8DEC4" bottomColor="#F4EFE1" />

        {/* 04: The Shipyard (Services Workbench) */}
        <ServicesSection />

        <OceanWaveDivider topColor="#F4EFE1" bottomColor="#121F30" />

        {/* 05: Navigation Room (The Voyage Plan) */}
        <ProcessSection />
      </main>

      {/* 06: Final Island — Sunset Harbour (Contact) */}
      <ContactSection />

      <ProjectDetailDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
