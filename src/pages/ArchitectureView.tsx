import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ArchitectureSection } from '../components/ArchitectureSection';

interface ArchitectureViewProps {
  onBackHome: () => void;
  onOpenDemoModal: () => void;
}

const ARCH_HIGHLIGHTS = [
  { value: 'mTLS + OIDC', label: 'Consumer identity' },
  { value: '8.4ms P99', label: 'Inline gateway path' },
  { value: 'OpenAI v1', label: 'Drop-in compatibility' },
  { value: 'VPC / On-Prem', label: 'Deployment isolation' },
];

export function ArchitectureView({ onBackHome, onOpenDemoModal }: ArchitectureViewProps) {
  return (
    <>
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start animate-fade-up">
            <div className="lg:col-span-7 flex flex-col items-start gap-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant/80 dark:border-dark-outline-variant/70 text-light-primary dark:text-dark-primary font-mono text-mono-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                <span>SYSTEM ARCHITECTURE &amp; GATEWAY</span>
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Connecting enterprise data, AI models, and applications.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                One architectural chokepoint sits between your internal applications and every foundation
                model—unifying identity propagation, row-level context grounding, deterministic guardrails,
                and multi-provider routing.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/80 dark:border-dark-outline-variant/70 p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 pb-3">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  GATEWAY SPECIFICATION
                </span>
                <span className="font-mono text-mono-sm text-success">ZERO-BYPASS</span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {ARCH_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50"
                  >
                    <span className="font-mono text-title-md text-light-on-surface dark:text-dark-on-surface block tabular-nums">
                      {item.value}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="mt-1 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <span>Schedule Architecture Walkthrough</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ArchitectureSection hideHeader />
    </>
  );
}

