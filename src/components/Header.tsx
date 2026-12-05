import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Theme } from '../hooks/useTheme';
import { BrandMark } from './BrandMark';

export type ActiveView =
  | 'home'
  | 'platform'
  | 'solutions'
  | 'architecture'
  | 'security'
  | 'login'
  | 'signup';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeView: ActiveView;
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
  onOpenDemoModal: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  activeView,
  onNavigateView,
  onOpenDemoModal,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLinkClick = (view: ActiveView, sectionId?: string) => {
    setIsMobileMenuOpen(false);
    onNavigateView(view, sectionId);
  };

  const navLinkClass = (isCurrent: boolean) =>
    `font-label text-label-lg transition-colors duration-state-change ease-state-change ${
      isCurrent
        ? 'text-light-primary dark:text-dark-primary'
        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md border-b border-light-outline-variant/60 dark:border-dark-outline-variant/50">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', 'top');
          }}
          className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded shrink-0"
        >
          <BrandMark size={28} />
          <span className="font-display text-title-lg text-light-on-surface dark:text-dark-on-surface tracking-tight">
            Ritvam AI
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary Navigation">
          <a
            href="/platform"
            aria-current={activeView === 'platform' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('platform');
            }}
            className={navLinkClass(activeView === 'platform')}
          >
            Platform
          </a>
          <a
            href="/solutions"
            aria-current={activeView === 'solutions' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('solutions');
            }}
            className={navLinkClass(activeView === 'solutions')}
          >
            Solutions
          </a>
          <a
            href="/architecture"
            aria-current={activeView === 'architecture' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('architecture');
            }}
            className={navLinkClass(activeView === 'architecture')}
          >
            Architecture
          </a>
          <a
            href="/security"
            aria-current={activeView === 'security' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('security');
            }}
            className={navLinkClass(activeView === 'security')}
          >
            Security
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <a
            href="/login"
            aria-current={activeView === 'login' || activeView === 'signup' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('login');
            }}
            className={`hidden sm:inline-flex shrink-0 items-center justify-center px-3.5 py-2 rounded border font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
              activeView === 'login' || activeView === 'signup'
                ? 'border-light-primary dark:border-dark-primary bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary'
                : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
            }`}
          >
            Sign In
          </a>

          <button
            type="button"
            onClick={onOpenDemoModal}
            className="hidden sm:inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface dark:focus-visible:ring-offset-dark-surface"
          >
            <span>Request a Demo</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            {isMobileMenuOpen ? (
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-light-outline-variant/60 dark:border-dark-outline-variant/50 bg-light-surface-container-low dark:bg-dark-surface-container-low px-gutter-lg py-4"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            <a
              href="/platform"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('platform');
              }}
              className={`py-2 ${navLinkClass(activeView === 'platform')}`}
            >
              Platform
            </a>
            <a
              href="/solutions"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('solutions');
              }}
              className={`py-2 ${navLinkClass(activeView === 'solutions')}`}
            >
              Solutions
            </a>
            <a
              href="/architecture"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('architecture');
              }}
              className={`py-2 ${navLinkClass(activeView === 'architecture')}`}
            >
              Architecture
            </a>
            <a
              href="/security"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('security');
              }}
              className={`py-2 ${navLinkClass(activeView === 'security')}`}
            >
              Security
            </a>
            <a
              href="/login"
              aria-current={activeView === 'login' || activeView === 'signup' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('login');
              }}
              className={`py-2 ${navLinkClass(activeView === 'login' || activeView === 'signup')}`}
            >
              Sign In
            </a>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenDemoModal();
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
            >
              <span>Request a Demo</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

