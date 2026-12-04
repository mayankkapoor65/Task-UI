import { ArrowRight } from 'lucide-react';
import { LANDING_USE_CASES } from '../data/siteContent';
import { Reveal } from './Reveal';

interface UseCasesSectionProps {
  onOpenDemoModal: () => void;
  onViewAllCaseStudies: () => void;
}

export function UseCasesSection({
  onOpenDemoModal,
  onViewAllCaseStudies,
}: UseCasesSectionProps) {
  return (
    <section
      id="solutions"
      className="py-16 lg:py-24 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface dark:bg-dark-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary">
              ENTERPRISE USE CASES
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Built for regulated teams shipping production AI
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              From financial underwriting to platform engineering, Ritvam AI gives every stakeholder the
              controls they need.
            </p>
          </div>
          <button
            type="button"
            onClick={onViewAllCaseStudies}
            className="self-start md:self-auto shrink-0 inline-flex items-center gap-1.5 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
          >
            <span>Explore detailed case studies</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {LANDING_USE_CASES.map((item) => {
            const badgeColor =
              item.accent === 'secondary'
                ? 'text-light-secondary dark:text-dark-secondary'
                : 'text-light-primary dark:text-dark-primary';

            return (
              <article
                key={item.id}
                className="h-full flex flex-col justify-between gap-5 p-6 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/70 dark:border-dark-outline-variant/60 transition-[transform,border-color,background-color] duration-surface-enter ease-surface-enter hover:-translate-y-0.5 hover:border-light-outline dark:hover:border-dark-outline"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {item.title}
                    </h3>
                    <span className={`font-mono text-mono-sm shrink-0 ${badgeColor}`}>
                      {item.badge}
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </div>
                <footer className="pt-4 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.footerTag}
                  </span>
                  {item.ctaType === 'anchor' ? (
                    <a
                      href={item.ctaHref ?? '#architecture'}
                      className="font-label text-label-md text-light-primary dark:text-dark-primary inline-flex items-center gap-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenDemoModal}
                      className="font-label text-label-md text-light-primary dark:text-dark-primary inline-flex items-center gap-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
        </Reveal>
      </div>
    </section>
  );
}

