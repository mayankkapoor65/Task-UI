import { ActiveView } from './Header';
import { BrandMark } from './BrandMark';

interface FooterProps {
  activeView: ActiveView;
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
  onOpenDemoModal: () => void;
  isSignedIn?: boolean;
}

export function Footer({ activeView, onNavigateView, onOpenDemoModal, isSignedIn }: FooterProps) {
  if (activeView !== 'home') {
    const allSubLinks: { view: ActiveView; label: string; href: string }[] = [
      { view: 'platform', label: 'Platform', href: '/platform' },
      { view: 'solutions', label: 'Use Cases', href: '/solutions' },
      { view: 'architecture', label: 'Architecture', href: '/architecture' },
      { view: 'security', label: 'Security', href: '/security' },
      { view: 'login', label: isSignedIn ? 'Account' : 'Sign In', href: '/login' },
    ];
    const subLinks = allSubLinks.filter((item) => item.view !== activeView);

    return (
      <footer className="bg-light-surface dark:bg-dark-surface-container-lowest py-12 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-light-outline dark:text-dark-outline">
            © 2026 Ritvam AI. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateView('home', 'top');
              }}
              className="font-body text-body-sm text-light-outline dark:text-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              Home
            </a>
            {subLinks.map((link) => (
              <a
                key={link.view}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateView(link.view);
                }}
                className="font-body text-body-sm text-light-outline dark:text-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenDemoModal}
              className="font-body text-body-sm text-light-primary dark:text-dark-primary hover:underline"
            >
              Request a Demo
            </button>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="resources" className="bg-light-surface dark:bg-dark-surface-container-lowest py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-x-6 gap-y-8 lg:gap-10 pb-8 lg:pb-12 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4 flex flex-col gap-3">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigateView('home', 'top');
              }}
              className="inline-flex items-center gap-2.5 w-fit"
            >
              <BrandMark size={26} />
              <span className="font-display text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Ritvam AI
              </span>
            </a>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xs text-pretty">
              The enterprise AI control plane for governance, observability, context engineering, and
              deterministic inference.
            </p>
            <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline">
              A venture of THQ.Digital
            </span>
          </div>

          {/* Platform Links */}
          <div className="col-span-1 lg:col-span-2 flex flex-col gap-3">
            <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Platform
            </h4>
            <ul className="flex flex-col gap-2">
              {['Governance', 'Observability', 'Context Engineering', 'Inference Gateway'].map((label) => (
                <li key={label}>
                  <a
                    href="/platform"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateView('platform');
                    }}
                    className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="col-span-1 lg:col-span-2 flex flex-col gap-3">
            <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Company
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#solutions-view"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('solutions');
                  }}
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  Solutions
                </a>
              </li>
              <li>
                <a
                  href="/architecture"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('architecture');
                  }}
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  Architecture
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('security')}
                  className="text-left font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  Security Review
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDemoModal}
                  className="text-left font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="col-span-1 lg:col-span-2 flex flex-col gap-3">
            <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Resources
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#architecture"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('home', 'architecture');
                  }}
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#security-view"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('security');
                  }}
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  Trust Center
                </a>
              </li>
              <li>
                <a
                  href="#architecture"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('home', 'architecture');
                  }}
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  API Reference
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('home', 'faq');
                  }}
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="col-span-1 lg:col-span-2 flex flex-col gap-3">
            <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Connect
            </h4>
            <div className="flex items-center gap-2.5">
              <a
                href="#resources"
                aria-label="Ritvam AI on LinkedIn"
                className="w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/60 flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#resources"
                aria-label="Ritvam AI on X"
                className="w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/60 flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#resources"
                aria-label="Ritvam AI on GitHub"
                className="w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/60 flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 lg:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body text-body-sm text-light-outline dark:text-dark-outline">
            © 2026 Ritvam AI. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#resources"
              className="font-body text-body-sm text-light-outline dark:text-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              Privacy Policy
            </a>
            <a
              href="#resources"
              className="font-body text-body-sm text-light-outline dark:text-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              Terms of Service
            </a>
            <a
              href="#security-view"
              onClick={(e) => {
                e.preventDefault();
                onNavigateView('security');
              }}
              className="font-body text-body-sm text-light-outline dark:text-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

