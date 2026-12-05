import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { capabilities, CapabilityId } from '../data/capabilities';
import { CapabilityIllustration } from './CapabilityIllustrations';
import { Reveal } from './Reveal';

interface CapabilitiesSectionProps {
  onOpenDemoModal: () => void;
  hideHeader?: boolean;
}

export function CapabilitiesSection({
  onOpenDemoModal,
  hideHeader = false,
}: CapabilitiesSectionProps) {
  const [activeId, setActiveId] = useState<CapabilityId>('governance');

  const activeCapability =
    capabilities.find((cap) => cap.id === activeId) ?? capabilities[0];

  return (
    <section
      id="platform"
      className="py-16 lg:py-24 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        {!hideHeader && (
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl flex flex-col gap-3">
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
                  PLATFORM CAPABILITIES
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  Four infrastructure pillars. One unified control plane.
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Select a capability card below to inspect how Ritvam AI enforces policy, traces execution,
                  grounds context, and routes inference.
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                CLICK ANY PILLAR TO INSPECT
              </span>
            </div>
          </Reveal>
        )}

        {/* 2x2 Grid on Desktop/Tablet, 1-Column on Mobile */}
        <Reveal delayMs={80}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {capabilities.map((cap) => {
            const isActive = cap.id === activeId;
            const isSecondary = cap.accent === 'secondary';
            const borderClass = isActive
              ? isSecondary
                ? 'border-secondary-60/70'
                : 'border-primary-60/70'
              : 'border-light-outline-variant/70 dark:border-dark-outline-variant/60';
            const hoverBorderClass = isSecondary
              ? 'hover:border-secondary-60/60 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary'
              : 'hover:border-primary-60/60 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary';
            const accentTextClass = isSecondary
              ? 'text-light-secondary dark:text-dark-secondary'
              : 'text-light-primary dark:text-dark-primary';

            return (
              <button
                key={cap.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(cap.id)}
                className={`group text-left h-full flex flex-col justify-between gap-6 p-6 lg:p-7 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border ${borderClass} ${hoverBorderClass} transition-[transform,background-color,border-color] duration-surface-enter ease-surface-enter hover:-translate-y-0.5 hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2`}
              >
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="flex flex-col gap-2">
                    <span className={`font-mono text-mono-sm ${accentTextClass}`}>{cap.code}</span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                      {cap.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
                      {cap.description}
                    </p>
                  </div>
                  <div
                    className="shrink-0 w-16 h-16 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <CapabilityIllustration id={cap.id} />
                  </div>
                </div>
                <div className="w-full pt-4 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40 flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {cap.footerTags}
                  </span>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${accentTextClass}`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
          </div>
        </Reveal>

        {/* Interactive Capability Detail Inspector */}
        <div
          aria-live="polite"
          className="mt-6 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/60 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div key={activeCapability.id} className="flex flex-col gap-1 animate-panel-swap">
            <span
              className={`font-mono text-mono-sm ${
                activeCapability.accent === 'secondary'
                  ? 'text-light-secondary dark:text-dark-secondary'
                  : 'text-light-primary dark:text-dark-primary'
              }`}
            >
              {activeCapability.inspectorTag}
            </span>
            <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              {activeCapability.detail}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="px-3 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container-lowest border border-light-outline-variant/60 dark:border-dark-outline-variant/50 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {activeCapability.metric}
            </span>
            <button
              type="button"
              onClick={onOpenDemoModal}
              className="group font-label text-label-md text-light-primary dark:text-dark-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
            >
              <span>See in live demo</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

