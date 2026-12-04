import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface FinalCtaSectionProps {
  onOpenDemoModal: () => void;
}

export function FinalCtaSection({ onOpenDemoModal }: FinalCtaSectionProps) {
  return (
    <section
      id="demo"
      className="py-16 lg:py-24 bg-light-surface-container-low dark:bg-dark-surface-container-lowest border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40"
    >
      <div className="max-w-5xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <Reveal>
          <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-primary-60/40 p-8 md:p-12 text-center flex flex-col items-center gap-6">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              DEPLOY WITH CONFIDENCE
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance max-w-2xl">
              Ship enterprise AI your security team can sign off on.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              Schedule a technical walkthrough with our architecture team to see Ritvam AI running in your VPC
              with your own policies and models.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5" aria-hidden="true" />
              </button>

              <a
                href="#architecture"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <span>Explore Architecture</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

