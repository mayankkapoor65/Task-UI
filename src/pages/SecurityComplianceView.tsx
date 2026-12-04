import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  SECURITY_CONTROLS,
  SECURITY_POSTURE_METRICS,
} from '../data/pagesData';

const SECURITY_HERO_BADGES = [
  'SOC 2 Type II',
  'ISO 27001',
  'HIPAA BAA',
  'GDPR Zero Retention',
];

interface SecurityComplianceViewProps {
  onBackHome: () => void;
  onOpenDemoModal: () => void;
}

export function SecurityComplianceView({
  onBackHome,
  onOpenDemoModal,
}: SecurityComplianceViewProps) {
  return (
    <>
      {/* Security Hero */}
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
                <span>TRUST &amp; SECURITY ARCHITECTURE</span>
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Zero-trust AI governance built for CISO sign-off.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                Every prompt, retrieved chunk, tool call, and model response passes through an inline
                enforcement chokepoint—isolated in your VPC with cryptographic auditability.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {SECURITY_HERO_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/70 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/80 dark:border-dark-outline-variant/70 p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 pb-3">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  SECURITY POSTURE SUMMARY
                </span>
                <span className="font-mono text-mono-sm text-success">VERIFIED</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SECURITY_POSTURE_METRICS.map((item) => (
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
                <span>Request Security Whitepaper &amp; Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Control Matrix Table */}
      <section className="py-16 lg:py-20 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="max-w-2xl mb-10 flex flex-col gap-2">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              ENFORCEMENT MATRIX
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Architectural controls &amp; compliance mapping
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-light-outline-variant/70 dark:border-dark-outline-variant/60 bg-light-surface-container-lowest dark:bg-dark-surface-container-low">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant/60 dark:border-dark-outline-variant/50 bg-light-surface-container dark:bg-dark-surface-container">
                  <th className="py-3.5 px-5 font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Control Domain
                  </th>
                  <th className="py-3.5 px-5 font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Enforcement Mechanism
                  </th>
                  <th className="py-3.5 px-5 font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Overhead
                  </th>
                  <th className="py-3.5 px-5 font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Compliance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant/40">
                {SECURITY_CONTROLS.map((row) => (
                  <tr key={row.domain}>
                    <td className="py-4 px-5 font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                      {row.domain}
                    </td>
                    <td className="py-4 px-5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {row.mechanism}
                    </td>
                    <td className="py-4 px-5 font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                      {row.overhead}
                    </td>
                    <td className="py-4 px-5 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {row.compliance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

