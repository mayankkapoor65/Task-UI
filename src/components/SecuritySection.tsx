import { ArrowRight, CloudCog, Gavel, History, ShieldAlert } from 'lucide-react';
import { COMPLIANCE_BADGES, SECURITY_PILLARS, SecurityPillar } from '../data/siteContent';
import { Reveal } from './Reveal';

interface SecuritySectionProps {
  onViewSecurityDetails?: () => void;
}

function renderPillarIcon(iconName: SecurityPillar['iconName'], accentClass: string) {
  const cls = `w-5 h-5 shrink-0 ${accentClass}`;
  switch (iconName) {
    case 'cloud_lock':
      return <CloudCog className={cls} aria-hidden="true" />;
    case 'admin_panel_settings':
      return <ShieldAlert className={cls} aria-hidden="true" />;
    case 'gavel':
      return <Gavel className={cls} aria-hidden="true" />;
    case 'history_edu':
      return <History className={cls} aria-hidden="true" />;
  }
}

export function SecuritySection({ onViewSecurityDetails }: SecuritySectionProps) {
  return (
    <section className="py-16 lg:py-24 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface dark:bg-dark-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Security Posture Summary */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary">
              SECURITY &amp; COMPLIANCE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Governance built to pass a CISO&apos;s architecture review.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Ritvam AI is engineered as an inline enforcement plane—never an optional SDK. Every prompt,
              tool call, and response is inspected, logged, and cryptographically verifiable.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {COMPLIANCE_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/70 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-2 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/70 dark:border-dark-outline-variant/60 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  AUDIT_RECORD // #9F8A-22C
                </span>
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  VERIFIED
                </span>
              </div>
              <pre className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant overflow-x-auto leading-relaxed">
{`{
  "actor": "agent.underwriting_v3",
  "policy": "bfsi.pii_redact.strict",
  "action": "MASK_SSN_ACCOUNT",
  "retention": "7_YEARS_IMMUTABLE"
}`}
              </pre>
            </div>

            {onViewSecurityDetails && (
              <button
                type="button"
                onClick={onViewSecurityDetails}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
              >
                <span>View full compliance matrix</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Right Column: 4 Security & Compliance Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SECURITY_PILLARS.map((pillar) => {
              const accentClass =
                pillar.accent === 'secondary'
                  ? 'text-light-secondary dark:text-dark-secondary'
                  : 'text-light-primary dark:text-dark-primary';
              return (
                <div
                  key={pillar.id}
                  className="p-6 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/70 dark:border-dark-outline-variant/60 transition-[transform,border-color,background-color] duration-surface-enter ease-surface-enter hover:-translate-y-0.5 hover:border-light-outline dark:hover:border-dark-outline flex flex-col gap-3"
                >
                  <div className="flex items-center gap-3">
                    {renderPillarIcon(pillar.iconName, accentClass)}
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

