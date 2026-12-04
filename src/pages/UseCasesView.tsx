import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  CASE_STUDIES,
  INDUSTRY_FILTERS,
  IndustryFilter,
} from '../data/pagesData';

interface UseCasesViewProps {
  onBackHome: () => void;
}

export function UseCasesView({ onBackHome }: UseCasesViewProps) {
  const [filter, setFilter] = useState<IndustryFilter>('all');

  const filteredStudies =
    filter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.industry === filter);

  return (
    <>
      {/* Case Studies Hero */}
      <section className="relative overflow-hidden border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface dark:bg-dark-surface">
        <div className="pointer-events-none absolute inset-0 infra-grid-bg opacity-60" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-14 lg:py-20">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Platform Overview</span>
          </button>

          <div className="max-w-3xl flex flex-col items-start gap-5 animate-fade-up">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant/80 dark:border-dark-outline-variant/70 text-light-secondary dark:text-dark-secondary font-mono text-mono-sm">
              <span>CUSTOMER USE CASES &amp; CASE STUDIES</span>
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Production AI deployments across regulated industries.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              See how global banks, AmLaw firms, and platform engineering teams use Ritvam AI to ship
              governed AI workflows without compromising security or auditability.
            </p>

            <div className="flex flex-wrap gap-2 pt-2" role="group" aria-label="Filter case studies by industry">
              {INDUSTRY_FILTERS.map((item) => {
                const isSelected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setFilter(item.id)}
                    className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                      isSelected
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies 2x2 Grid */}
      <section className="py-16 lg:py-20 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div key={filter} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch animate-panel-swap">
            {filteredStudies.map((study) => (
              <article
                key={study.id}
                className="h-full flex flex-col justify-between gap-6 p-7 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/70 dark:border-dark-outline-variant/60 transition-[transform,border-color,background-color] duration-surface-enter ease-surface-enter hover:-translate-y-0.5 hover:border-light-outline dark:hover:border-dark-outline"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-mono-sm ${
                        study.accent === 'secondary'
                          ? 'text-light-secondary dark:text-dark-secondary'
                          : 'text-light-primary dark:text-dark-primary'
                      }`}
                    >
                      {study.eyebrow}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-sm font-mono text-mono-sm ${
                        study.badgeVariant === 'success'
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {study.badge}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {study.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {study.summary}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40">
                  {study.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span className="font-mono text-title-md text-light-on-surface dark:text-dark-on-surface block tabular-nums">
                        {metric.value}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

