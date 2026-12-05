import { useEffect, useState } from 'react';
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
  Pause,
  Play,
  Terminal,
} from 'lucide-react';
import { SDK_EXAMPLES, SdkExample } from '../data/siteContent';
import { Reveal } from './Reveal';

const FLOW_STAGES = [
  { id: 'consumers', label: '01 // APPS & ENTERPRISE DATA AUTHENTICATED (mTLS + OIDC)' },
  { id: 'req', label: 'REQ // STREAMING PAYLOAD TO CONTROL PLANE' },
  { id: 'rbac', label: '02.1 // IDENTITY & RBAC VALIDATED (1.2ms)' },
  { id: 'context', label: '02.2 // ROW-LEVEL CONTEXT GROUNDING (4.1ms)' },
  { id: 'guardrails', label: '02.3 // PII GUARDRAILS & AUDIT HASH WRITTEN (3.1ms)' },
  { id: 'route', label: 'ROUTE // DISPATCHING TO TARGET MODEL PROVIDER' },
  { id: 'providers', label: '03 // PROVIDER-AGNOSTIC INFERENCE COMPLETE' },
] as const;

const GATEWAY_CHECKS = [
  { stageIndex: 2, label: '1. Identity & RBAC', latency: '1.2ms', accent: 'primary' as const },
  { stageIndex: 3, label: '2. Context Grounding', latency: '4.1ms', accent: 'secondary' as const },
  { stageIndex: 4, label: '3. Guardrails & Audit', latency: '3.1ms', accent: 'primary' as const },
];

interface ArchitectureSectionProps {
  hideHeader?: boolean;
}

export function ArchitectureSection({ hideHeader = false }: ArchitectureSectionProps) {
  const [activeTab, setActiveTab] = useState<SdkExample['id']>('openai');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState<number>(2);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % FLOW_STAGES.length);
    }, 1250);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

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

  const selectStage = (stage: number) => {
    setActiveStage(stage);
    setIsPlaying(false);
  };

  const isTier1Active = activeStage === 0;
  const isReqActive = activeStage === 1;
  const isTier2Active = activeStage >= 2 && activeStage <= 4;
  const isRouteActive = activeStage === 5;
  const isTier3Active = activeStage === 6;

  return (
    <section
      id="architecture"
      className="py-16 lg:py-24 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        {!hideHeader && (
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
        )}

        {/* 3-Tier Horizontal Architecture Diagram */}
        <Reveal delayMs={80}>
          <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/80 dark:border-dark-outline-variant/70 p-6 lg:p-8">
            {/* Live Request Trace Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isPlaying ? 'bg-success animate-status-dot' : 'bg-primary-60'
                  }`}
                />
                <span
                  aria-live="polite"
                  className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate"
                >
                  {FLOW_STAGES[activeStage].label}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="hidden sm:flex items-center gap-1" aria-label="Pipeline step indicators">
                  {FLOW_STAGES.map((stage, idx) => (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => selectStage(idx)}
                      aria-label={`Inspect step ${idx + 1}: ${stage.label}`}
                      className={`h-1.5 rounded-full transition-all duration-surface-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                        idx === activeStage
                          ? 'w-5 bg-light-primary dark:bg-dark-primary'
                          : 'w-1.5 bg-light-outline-variant dark:bg-dark-outline-variant hover:bg-light-outline dark:hover:bg-dark-outline'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause request flow animation' : 'Play request flow animation'}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/60 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3 h-3" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>Trace</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 items-stretch">
              {/* Tier 1 */}
              <div
                onClick={() => selectStage(0)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectStage(0);
                  }
                }}
                className={`lg:col-span-3 cursor-pointer rounded-xl bg-light-surface-container dark:bg-dark-surface-container border p-5 flex flex-col justify-between gap-4 transition-all duration-surface-enter ease-surface-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                  isTier1Active
                    ? 'border-light-primary dark:border-dark-primary ring-2 ring-primary-60/25 -translate-y-0.5'
                    : 'border-light-outline-variant/70 dark:border-dark-outline-variant/60 hover:border-light-outline dark:hover:border-dark-outline'
                }`}
              >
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
                <div className="pt-3 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                    mTLS + OIDC Identity
                  </span>
                  {isTier1Active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-light-primary dark:bg-dark-primary shrink-0" />
                  )}
                </div>
              </div>

              {/* Connector: REQ */}
              <div className="lg:col-span-1 flex items-center justify-center" aria-hidden="true">
                <div className="hidden lg:flex flex-col items-center gap-1.5">
                  <div className="relative w-10 h-px bg-light-outline-variant/60 dark:bg-dark-outline-variant/60 overflow-hidden">
                    <span
                      className={`flow-packet-x absolute top-0 left-0 h-px w-3 ${
                        isReqActive ? 'bg-light-primary dark:bg-dark-primary opacity-100' : 'bg-primary-60/70'
                      }`}
                    />
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-surface-enter ${
                      isReqActive
                        ? 'translate-x-1 text-light-primary dark:text-dark-primary scale-110'
                        : 'text-light-primary dark:text-dark-primary'
                    }`}
                  />
                  <span
                    className={`font-mono text-mono-sm transition-colors duration-state-change ${
                      isReqActive
                        ? 'text-light-primary dark:text-dark-primary font-semibold'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    REQ
                  </span>
                </div>
                <div className="flex lg:hidden flex-col items-center gap-1">
                  <div className="relative h-5 w-px bg-primary-60/40 overflow-hidden">
                    <span className="flow-packet absolute top-0 left-0 w-px h-2 bg-primary-60" />
                  </div>
                  <ArrowDown
                    className={`w-4 h-4 transition-transform duration-surface-enter ${
                      isReqActive
                        ? 'translate-y-0.5 text-light-primary dark:text-dark-primary scale-110'
                        : 'text-light-primary dark:text-dark-primary'
                    }`}
                  />
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    REQ
                  </span>
                </div>
              </div>

              {/* Tier 2 */}
              <div
                className={`lg:col-span-3 rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border p-5 flex flex-col justify-between gap-4 transition-all duration-surface-enter ease-surface-enter ${
                  isTier2Active
                    ? 'border-light-primary dark:border-dark-primary ring-2 ring-primary-60/25 -translate-y-0.5'
                    : 'border-primary-60/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                      TIER 02 // CONTROL PLANE
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full bg-success ${isTier2Active ? 'animate-status-dot' : ''}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mb-3">
                    Ritvam AI Gateway
                  </h3>
                  <div className="flex flex-col gap-2">
                    {GATEWAY_CHECKS.map((check) => {
                      const isRowActive = activeStage === check.stageIndex;
                      const isSecondary = check.accent === 'secondary';
                      return (
                        <button
                          key={check.label}
                          type="button"
                          onClick={() => selectStage(check.stageIndex)}
                          className={`w-full text-left rounded border px-3 py-2 flex items-center justify-between transition-all duration-surface-enter ease-surface-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                            isRowActive
                              ? isSecondary
                                ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-secondary dark:border-dark-secondary shadow-sm translate-x-0.5'
                                : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-primary dark:border-dark-primary shadow-sm translate-x-0.5'
                              : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-light-outline-variant/60 dark:border-dark-outline-variant/50 hover:border-light-outline dark:hover:border-dark-outline'
                          }`}
                        >
                          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                            {check.label}
                          </span>
                          <span
                            className={`font-mono text-mono-sm tabular-nums ${
                              isSecondary
                                ? 'text-light-secondary dark:text-dark-secondary'
                                : 'text-light-primary dark:text-dark-primary'
                            }`}
                          >
                            {check.latency}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="pt-3 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                    Zero-Bypass Enforcement
                  </span>
                  {isTier2Active && (
                    <span className="font-mono text-mono-sm text-success">ACTIVE</span>
                  )}
                </div>
              </div>

              {/* Connector: ROUTE */}
              <div className="lg:col-span-1 flex items-center justify-center" aria-hidden="true">
                <div className="hidden lg:flex flex-col items-center gap-1.5">
                  <div className="relative w-10 h-px bg-light-outline-variant/60 dark:bg-dark-outline-variant/60 overflow-hidden">
                    <span
                      className={`flow-packet-x flow-packet-delayed absolute top-0 left-0 h-px w-3 ${
                        isRouteActive
                          ? 'bg-light-secondary dark:bg-dark-secondary opacity-100'
                          : 'bg-secondary-60/70'
                      }`}
                    />
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-surface-enter ${
                      isRouteActive
                        ? 'translate-x-1 text-light-secondary dark:text-dark-secondary scale-110'
                        : 'text-light-secondary dark:text-dark-secondary'
                    }`}
                  />
                  <span
                    className={`font-mono text-mono-sm transition-colors duration-state-change ${
                      isRouteActive
                        ? 'text-light-secondary dark:text-dark-secondary font-semibold'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    ROUTE
                  </span>
                </div>
                <div className="flex lg:hidden flex-col items-center gap-1">
                  <div className="relative h-5 w-px bg-secondary-60/40 overflow-hidden">
                    <span className="flow-packet flow-packet-delayed absolute top-0 left-0 w-px h-2 bg-secondary-60" />
                  </div>
                  <ArrowDown
                    className={`w-4 h-4 transition-transform duration-surface-enter ${
                      isRouteActive
                        ? 'translate-y-0.5 text-light-secondary dark:text-dark-secondary scale-110'
                        : 'text-light-secondary dark:text-dark-secondary'
                    }`}
                  />
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    ROUTE
                  </span>
                </div>
              </div>

              {/* Tier 3 */}
              <div
                onClick={() => selectStage(6)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectStage(6);
                  }
                }}
                className={`lg:col-span-3 cursor-pointer rounded-xl bg-light-surface-container dark:bg-dark-surface-container border p-5 flex flex-col justify-between gap-4 transition-all duration-surface-enter ease-surface-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary ${
                  isTier3Active
                    ? 'border-light-secondary dark:border-dark-secondary ring-2 ring-secondary-60/25 -translate-y-0.5'
                    : 'border-light-outline-variant/70 dark:border-dark-outline-variant/60 hover:border-light-outline dark:hover:border-dark-outline'
                }`}
              >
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
                <div className="pt-3 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
                    Provider-Agnostic API
                  </span>
                  {isTier3Active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-light-secondary dark:bg-dark-secondary shrink-0" />
                  )}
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
