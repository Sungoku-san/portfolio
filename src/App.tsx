import { useCallback, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolio, type ProjectItem } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useCopyToClipboard } from './hooks/useCopyToClipboard';
import { useCommandPaletteShortcut } from './hooks/useGlobalShortcut';
import { AmbientBackground } from './components/AmbientBackground';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ArsenalBento } from './components/ArsenalBento';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDrawer } from './components/ProjectDrawer';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ToastProvider, useToast } from './components/ToastProvider';

function PortfolioShell() {
  const sectionIds = useMemo(() => portfolio.navigation.map((n) => n.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const { copy, copiedValue } = useCopyToClipboard(2200);
  const { showToast } = useToast();

  const togglePalette = useCallback(() => {
    setPaletteOpen((prev) => !prev);
  }, []);

  useCommandPaletteShortcut(togglePalette);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copy(portfolio.identity.email);
    showToast(
      ok ? 'Email copied to clipboard' : 'Could not access clipboard',
      portfolio.identity.email,
      ok ? 'emerald' : 'cyan'
    );
  }, [copy, showToast]);

  const handleCopyPhone = useCallback(async () => {
    const ok = await copy(portfolio.identity.phone);
    showToast(
      ok ? 'Phone number copied' : 'Could not access clipboard',
      portfolio.identity.phone,
      ok ? 'emerald' : 'cyan'
    );
  }, [copy, showToast]);

  const handleCopyCredential = useCallback(
    async (id: string) => {
      const ok = await copy(id);
      showToast(
        ok ? 'Credential ID copied' : 'Could not access clipboard',
        `ID: ${id}`,
        ok ? 'emerald' : 'cyan'
      );
    },
    [copy, showToast]
  );

  return (
    <div className="relative min-h-screen bg-[#05060A] text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-[#F8FAFC] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#05060A]"
      >
        Skip to main content
      </a>

      <AmbientBackground />
      <ScrollProgress />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          activeSection={activeSection}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main id="main-content" className="flex-1">
          <Hero
            onSelectProject={setSelectedProject}
            onCopyEmail={handleCopyEmail}
            emailCopied={copiedValue === portfolio.identity.email}
          />
          <ArsenalBento />
          <ExperienceTimeline
            onCopyCredential={handleCopyCredential}
            copiedValue={copiedValue}
          />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ContactSection
            onCopyEmail={handleCopyEmail}
            onCopyPhone={handleCopyPhone}
            emailCopied={copiedValue === portfolio.identity.email}
            phoneCopied={copiedValue === portfolio.identity.phone}
          />
        </main>

        <Footer onOpenPalette={() => setPaletteOpen(true)} />
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
        onCopyPhone={handleCopyPhone}
        onCopyCredential={handleCopyCredential}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <PortfolioShell />
      </ToastProvider>
    </MotionConfig>
  );
}
