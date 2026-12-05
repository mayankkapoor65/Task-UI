import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { ActiveView, Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SecuritySection } from './components/SecuritySection';
import { UseCasesSection } from './components/UseCasesSection';
import { useAuth } from './hooks/useAuth';
import { useTheme } from './hooks/useTheme';

const PlatformView = lazy(() =>
  import('./pages/PlatformView').then((m) => ({ default: m.PlatformView }))
);
const UseCasesView = lazy(() =>
  import('./pages/UseCasesView').then((m) => ({ default: m.UseCasesView }))
);
const ArchitectureView = lazy(() =>
  import('./pages/ArchitectureView').then((m) => ({ default: m.ArchitectureView }))
);
const SecurityComplianceView = lazy(() =>
  import('./pages/SecurityComplianceView').then((m) => ({ default: m.SecurityComplianceView }))
);
const AuthView = lazy(() =>
  import('./pages/AuthView').then((m) => ({ default: m.AuthView }))
);
const DemoRequestModal = lazy(() =>
  import('./components/DemoRequestModal').then((m) => ({ default: m.DemoRequestModal }))
);

function getViewFromLocation(): ActiveView {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.endsWith('/platform') || hash === '#platform-view') return 'platform';
  if (path.endsWith('/solutions') || hash === '#solutions-view') return 'solutions';
  if (path.endsWith('/architecture') || hash === '#architecture-view') return 'architecture';
  if (path.endsWith('/security') || hash === '#security-view') return 'security';
  if (path.endsWith('/login') || path.endsWith('/signin') || hash === '#login-view') return 'login';
  if (path.endsWith('/signup') || path.endsWith('/register') || hash === '#signup-view') return 'signup';
  return 'home';
}

const VIEW_TITLES: Record<ActiveView, string> = {
  home: 'Ritvam AI — Enterprise AI Infrastructure & Governance Control Plane',
  platform: 'Ritvam AI — Platform Capabilities & Control Plane',
  solutions: 'Ritvam AI — Customer Use Cases & Case Studies',
  architecture: 'Ritvam AI — System Architecture & Control Plane',
  security: 'Ritvam AI — Enterprise Security & Compliance',
  login: 'Ritvam AI — Sign In to Control Plane',
  signup: 'Ritvam AI — Create Customer Account',
};

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[60vh] flex items-center justify-center bg-light-surface dark:bg-dark-surface px-gutter-lg"
    >
      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        LOADING_VIEW // RITVAM_CONTROL_PLANE
      </span>
    </div>
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { currentUser, signIn, signOut } = useAuth();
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
      view === 'platform'
        ? '/platform'
        : view === 'solutions'
          ? '/solutions'
          : view === 'architecture'
            ? '/architecture'
            : view === 'security'
              ? '/security'
              : view === 'login'
                ? '/login'
                : view === 'signup'
                  ? '/signup'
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
        currentUser={currentUser}
        onSignOut={signOut}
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

        {activeView !== 'home' && (
          <Suspense fallback={<RouteFallback />}>
            {activeView === 'platform' && (
              <PlatformView
                onBackHome={() => handleNavigateView('home', 'top')}
                onOpenDemoModal={openDemoModal}
              />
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

            {(activeView === 'login' || activeView === 'signup') && (
              <AuthView
                mode={activeView}
                currentUser={currentUser}
                onSignInSuccess={signIn}
                onSignOut={signOut}
                onSwitchMode={(nextMode) => handleNavigateView(nextMode)}
                onBackHome={() => handleNavigateView('home', 'top')}
                onOpenDemoModal={openDemoModal}
              />
            )}
          </Suspense>
        )}
      </main>

      <Footer
        activeView={activeView}
        onNavigateView={handleNavigateView}
        onOpenDemoModal={openDemoModal}
        isSignedIn={Boolean(currentUser)}
      />

      {isDemoModalOpen && (
        <Suspense fallback={null}>
          <DemoRequestModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
