import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface"
    >
      <div className="max-w-4xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <Reveal>
          <div className="text-center mb-12 flex flex-col items-center gap-3">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Architecture, security &amp; deployment answers
            </h2>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="flex flex-col divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/50 rounded-2xl border border-light-outline-variant/70 dark:border-dark-outline-variant/60 bg-light-surface-container-lowest dark:bg-dark-surface-container-low overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isExpanded = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    id={`faq-trigger-${item.id}`}
                    aria-expanded={isExpanded}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                  >
                    <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-surface-enter ease-surface-enter ${
                        isExpanded
                          ? 'rotate-180 text-light-primary dark:text-dark-primary'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-surface-enter ease-surface-enter ${
                      isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

