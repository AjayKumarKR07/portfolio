import { useState } from 'react';
import { ConnectModal } from './components/ConnectModal';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { Project } from './data/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [connectOpen, setConnectOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100">
      <div aria-hidden="true" className="editorial-grid pointer-events-none fixed inset-0 z-0" />
      <div aria-hidden="true" className="editorial-noise pointer-events-none fixed inset-0 z-0" />

      <div className="relative z-10">
        <Navbar onOpenConnect={() => setConnectOpen(true)} />
        <main>
          <Hero onOpenConnect={() => setConnectOpen(true)} />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceSection />
          <SkillsSection />
          <CredentialsSection />
          <ContactSection onOpenConnect={() => setConnectOpen(true)} />
        </main>
        <Footer />
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ConnectModal isOpen={connectOpen} onClose={() => setConnectOpen(false)} />
    </div>
  );
}

export default App;
