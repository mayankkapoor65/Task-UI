import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  Bot,
  Check,
  Cloud,
  Copy,
  Cpu,
  HardDrive,
  Terminal,
} from 'lucide-react';
import { SDK_EXAMPLES, SdkExample } from '../data/siteContent';
import { Reveal } from './Reveal';

export function ArchitectureSection() {
  const [activeTab, setActiveTab] = useState<SdkExample['id']>('openai');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const currentExample =
    SDK_EXAMPLES.find((ex) => ex.id === activeTab) ?? SDK_EXAMPLES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentExample.code);
      setCopiedId(currentExample.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <section
      id="architecture"
      className="py-16 lg:py-24 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center gap-3">
          <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
            SYSTEM ARCHITECTURE
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Connecting enterprise data, AI models, and applications
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            One architectural chokepoint sits between your internal applications and every foundation model,
            unifying security, context, and routing.
          </p>
          </div>
        </Reveal>

        {/* 3-Tier Horizontal Architecture Diagram */}
        <Reveal delayMs={80}>
        <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/80 dark:border-dark-outline-variant/70 p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 items-stretch">
            {/* Tier 1 */}
            <div className="lg:col-span-3 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/60 p-5 flex flex-col justify-between gap-4">
              <div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block mb-1">
                  TIER 01 // CONSUMERS
                </span>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mb-3">
                  Apps &amp; Enterprise Data
                </h3>
                <ul className="flex flex-col gap-2.5">
                  <li className="flex items-center gap-2.5 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <Terminal className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                    <span>Internal Copilots &amp; SDKs</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <Bot className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                    <span>Autonomous Workflows</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <HardDrive className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" aria-hidden="true" />
                    <span>Snowflake, S3, SharePoint</span>
                  </li>
                </ul>
              </div>
              <div className="pt-3 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  mTLS + OIDC Identity
                </span>
              </div>
            </div>

            {/* Connector */}
            <div className="lg:col-span-1 flex items-center justify-center" aria-hidden="true">
              <div className="hidden lg:flex flex-col items-center gap-1">
                <ArrowRight className="w-5 h-5 text-light-primary dark:text-dark-primary" />
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  REQ
                </span>
              </div>
              <div className="flex lg:hidden items-center gap-2">
                <ArrowDown className="w-5 h-5 text-light-primary dark:text-dark-primary" />
              </div>
            </div>

            {/* Tier 2 */}
            <div className="lg:col-span-3 rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border border-primary-60/60 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                    TIER 02 // CONTROL PLANE
                  </span>
                  <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mb-3">
                  Ritvam AI Gateway
                </h3>
                <div className="flex flex-col gap-2">
                  <div className="rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/60 dark:border-dark-outline-variant/50 px-3 py-2 flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      1. Identity &amp; RBAC
                    </span>
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                      1.2ms
                    </span>
                  </div>
                  <div className="rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/60 dark:border-dark-outline-variant/50 px-3 py-2 flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      2. Context Grounding
                    </span>
                    <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">
                      4.1ms
                    </span>
                  </div>
                  <div className="rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/60 dark:border-dark-outline-variant/50 px-3 py-2 flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      3. Guardrails &amp; Audit
                    </span>
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                      3.1ms
                    </span>
                  </div>
                </div>
              </div>
              <div className="pt-3 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  Zero-Bypass Enforcement
                </span>
              </div>
            </div>

            {/* Connector */}
            <div className="lg:col-span-1 flex items-center justify-center" aria-hidden="true">
              <div className="hidden lg:flex flex-col items-center gap-1">
                <ArrowRight className="w-5 h-5 text-light-secondary dark:text-dark-secondary" />
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ROUTE
                </span>
              </div>
              <div className="flex lg:hidden items-center gap-2">
                <ArrowDown className="w-5 h-5 text-light-secondary dark:text-dark-secondary" />
              </div>
            </div>

            {/* Tier 3 */}
            <div className="lg:col-span-3 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/60 p-5 flex flex-col justify-between gap-4">
              <div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block mb-1">
                  TIER 03 // PROVIDERS
                </span>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mb-3">
                  Models &amp; Compute
                </h3>
                <ul className="flex flex-col gap-2.5">
                  <li className="flex items-center gap-2.5 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <Cloud className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" aria-hidden="true" />
                    <span>Azure OpenAI, Bedrock, Vertex</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <Cpu className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                    <span>Self-Hosted vLLM / NIM</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <ArrowLeftRight className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                    <span>Automatic Failover &amp; Quotas</span>
                  </li>
                </ul>
              </div>
              <div className="pt-3 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40">
                <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
                  Provider-Agnostic API
                </span>
              </div>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Developer SDK & Policy-as-Code Quickstart */}
        <div className="mt-8 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/80 dark:border-dark-outline-variant/70 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/50 bg-light-surface-container dark:bg-dark-surface-container">
            <div className="flex items-center gap-2">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                QUICKSTART // 1-LINE INTEGRATION
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="SDK Quickstart Examples">
              {SDK_EXAMPLES.map((example) => {
                const isSelected = example.id === activeTab;
                return (
                  <button
                    key={example.id}
                    type="button"
                    role="tab"
                    id={`sdk-tab-${example.id}`}
                    aria-selected={isSelected}
                    aria-controls={`sdk-panel-${example.id}`}
                    onClick={() => setActiveTab(example.id)}
                    className={`px-3 py-1 rounded-sm font-mono text-mono-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                      isSelected
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {example.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy code snippet"
                className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface border border-light-outline-variant/60 dark:border-dark-outline-variant/50 font-mono text-mono-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                {copiedId === currentExample.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <div
            role="tabpanel"
            id={`sdk-panel-${currentExample.id}`}
            aria-labelledby={`sdk-tab-${currentExample.id}`}
            className="p-5 overflow-x-auto"
          >
            <pre
              key={currentExample.id}
              className="animate-panel-swap font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface leading-relaxed"
            >
              {currentExample.code}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

