import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Menu, Moon, Sun, UserCheck, X } from 'lucide-react';
import { AuthUser } from '../hooks/useAuth';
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
  currentUser: AuthUser | null;
  onSignOut: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  activeView,
  onNavigateView,
  onOpenDemoModal,
  currentUser,
  onSignOut,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAccountMenuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) {
        setIsAccountMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAccountMenuOpen]);

  const handleLinkClick = (view: ActiveView, sectionId?: string) => {
    setIsMobileMenuOpen(false);
    setIsAccountMenuOpen(false);
    onNavigateView(view, sectionId);
  };

  const handleSignOutClick = () => {
    setIsAccountMenuOpen(false);
    setIsMobileMenuOpen(false);
    onSignOut();
  };

  const shortName = currentUser?.name.split(/\s+/)[0] || 'Account';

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

          {currentUser ? (
            <div ref={accountMenuRef} className="relative hidden sm:block">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isAccountMenuOpen}
                onClick={() => setIsAccountMenuOpen((prev) => !prev)}
                className="inline-flex shrink-0 items-center gap-2 pl-2 pr-3 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <span
                  aria-hidden="true"
                  className="w-6 h-6 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm flex items-center justify-center shrink-0"
                >
                  {currentUser.initials}
                </span>
                <span className="font-label text-label-lg max-w-[110px] truncate">{shortName}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-state-change ${
                    isAccountMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isAccountMenuOpen && (
                <div
                  role="menu"
                  aria-label="Account menu"
                  className="animate-panel-swap absolute right-0 top-full mt-2 w-72 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-2xl p-3 flex flex-col gap-2.5 z-50"
                >
                  <div className="px-2 py-1.5 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/50 flex flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-success">
                        <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                        SIGNED IN
                      </span>
                      <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline truncate">
                        {currentUser.provider}
                      </span>
                    </div>
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate mt-0.5">
                      {currentUser.name}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {currentUser.email}
                    </span>
                    <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline truncate">
                      {currentUser.company}
                    </span>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleLinkClick('login')}
                    className="w-full rounded-xl px-3 py-2 flex items-center gap-2.5 text-left font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change"
                  >
                    <UserCheck className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                    <span>Account Overview</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSignOutClick}
                    className="w-full rounded-xl px-3 py-2 flex items-center gap-2.5 text-left font-label text-label-md text-light-error dark:text-dark-error hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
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
          )}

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
            {currentUser ? (
              <div className="mt-1 p-3 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/60 flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md flex items-center justify-center shrink-0"
                  >
                    {currentUser.initials}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {currentUser.name}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {currentUser.email}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('login')}
                    className="flex-1 py-1.5 px-3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Account
                  </button>
                  <button
                    type="button"
                    onClick={handleSignOutClick}
                    className="flex-1 py-1.5 px-3 rounded border border-light-error/50 dark:border-dark-error/50 font-label text-label-md text-light-error dark:text-dark-error"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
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
            )}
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

