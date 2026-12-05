import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CapabilitiesSection } from '../components/CapabilitiesSection';

interface PlatformViewProps {
  onBackHome: () => void;
  onOpenDemoModal: () => void;
}

const PILLAR_HIGHLIGHTS = [
  { value: '01 // Governance', label: 'Fail-closed guardrails & RBAC' },
  { value: '02 // Observability', label: 'OpenTelemetry traces & cost' },
  { value: '03 // Context', label: 'ACL-filtered enterprise RAG' },
  { value: '04 // Inference', label: 'Hosted, VPC & air-gapped routing' },
];

export function PlatformView({ onBackHome, onOpenDemoModal }: PlatformViewProps) {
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
                <span>PLATFORM CAPABILITIES</span>
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Four infrastructure pillars. One unified control plane.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                Ritvam AI unifies policy enforcement, OpenTelemetry observability, permission-scoped
                context engineering, and multi-model inference routing—working together or independently.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/80 dark:border-dark-outline-variant/70 p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 pb-3">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  CONTROL PLANE MODULES
                </span>
                <span className="font-mono text-mono-sm text-success">MODULAR</span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {PILLAR_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.value}
                    className="p-3.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50"
                  >
                    <span className="font-mono text-label-md text-light-on-surface dark:text-dark-on-surface block">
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
                className="group mt-1 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <span>Request a Platform Demo</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <CapabilitiesSection hideHeader onOpenDemoModal={onOpenDemoModal} />
    </>
  );
}

