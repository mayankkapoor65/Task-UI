import { useCallback, useEffect, useState } from 'react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { DemoRequestModal } from './components/DemoRequestModal';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { ActiveView, Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SecuritySection } from './components/SecuritySection';
import { UseCasesSection } from './components/UseCasesSection';
import { useTheme } from './hooks/useTheme';
import { ArchitectureView } from './pages/ArchitectureView';
import { SecurityComplianceView } from './pages/SecurityComplianceView';
import { UseCasesView } from './pages/UseCasesView';

function getViewFromLocation(): ActiveView {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.endsWith('/solutions') || hash === '#solutions-view') return 'solutions';
  if (path.endsWith('/architecture') || hash === '#architecture-view') return 'architecture';
  if (path.endsWith('/security') || hash === '#security-view') return 'security';
  return 'home';
}

const VIEW_TITLES: Record<ActiveView, string> = {
  home: 'Ritvam AI — Enterprise AI Infrastructure & Governance Control Plane',
  solutions: 'Ritvam AI — Customer Use Cases & Case Studies',
  architecture: 'Ritvam AI — System Architecture & Control Plane',
  security: 'Ritvam AI — Enterprise Security & Compliance',
};

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeView, setActiveView] = useState<ActiveView>(getViewFromLocation);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  useEffect(() => {
    document.title = VIEW_TITLES[activeView];
  }, [activeView]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveView(getViewFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigateView = useCallback((view: ActiveView, sectionId?: string) => {
    setActiveView(view);
    const nextUrl =
      view === 'solutions'
        ? '/solutions'
        : view === 'architecture'
          ? '/architecture'
          : view === 'security'
            ? '/security'
            : sectionId && sectionId !== 'top'
              ? `/#${sectionId}`
              : '/';
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    window.setTimeout(() => {
      if (sectionId && sectionId !== 'top') {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 10);
  }, []);

  const openDemoModal = useCallback(() => setIsDemoModalOpen(true), []);
  const closeDemoModal = useCallback(() => setIsDemoModalOpen(false), []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        activeView={activeView}
        onNavigateView={handleNavigateView}
        onOpenDemoModal={openDemoModal}
      />

      <main id="top" className="flex-1">
        {activeView === 'home' && (
          <>
            <HeroSection onOpenDemoModal={openDemoModal} />
            <CapabilitiesSection onOpenDemoModal={openDemoModal} />
            <SecuritySection onViewSecurityDetails={() => handleNavigateView('security')} />
            <ArchitectureSection />
            <UseCasesSection
              onOpenDemoModal={openDemoModal}
              onViewAllCaseStudies={() => handleNavigateView('solutions')}
            />
            <FaqSection />
            <FinalCtaSection onOpenDemoModal={openDemoModal} />
          </>
        )}

        {activeView === 'solutions' && (
          <UseCasesView onBackHome={() => handleNavigateView('home', 'top')} />
        )}

        {activeView === 'architecture' && (
          <ArchitectureView
            onBackHome={() => handleNavigateView('home', 'top')}
            onOpenDemoModal={openDemoModal}
          />
        )}

        {activeView === 'security' && (
          <SecurityComplianceView
            onBackHome={() => handleNavigateView('home', 'top')}
            onOpenDemoModal={openDemoModal}
          />
        )}
      </main>

      <Footer
        activeView={activeView}
        onNavigateView={handleNavigateView}
        onOpenDemoModal={openDemoModal}
      />

      <DemoRequestModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />
    </div>
  );
}

export default App;

