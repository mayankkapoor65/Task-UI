import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  FolderCog,
  Network,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { HERO_TELEMETRY } from '../data/siteContent';

interface HeroSectionProps {
  onOpenDemoModal: () => void;
}

const TOPOLOGY_STEPS = [
  'LAYER 01 // ENTERPRISE DATA & APPS',
  'GATE // MANDATORY CHOKEPOINT',
  'LAYER 02 // GOVERNANCE & POLICY PLANE',
  'GRAPH // SCOPED CONTEXT GRAPH',
  'LAYER 03 // CONTEXT ENGINEERING',
  'LAYER 04 // UNIFIED INFERENCE ROUTING',
] as const;

export function HeroSection({ onOpenDemoModal }: HeroSectionProps) {
  const [activeStep, setActiveStep] = useState<number>(2);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % TOPOLOGY_STEPS.length);
    }, 1300);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const selectLayer = (step: number) => {
    setActiveStep(step);
    setIsPlaying(false);
  };

  const isLayer1Active = activeStep === 0;
  const isChokepointActive = activeStep === 1;
  const isLayer2Active = activeStep === 2;
  const isContextGraphActive = activeStep === 3;
  const isLayer3Active = activeStep === 4;
  const isLayer4Active = activeStep === 5;

  return (
    <section className="relative overflow-hidden border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 bg-light-surface dark:bg-dark-surface">
      <div className="pointer-events-none absolute inset-0 infra-grid-bg opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 right-0 w-1/2 h-96 bg-primary-50/10 blur-3xl rounded-full"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 w-1/3 h-80 bg-secondary-50/10 blur-3xl rounded-full"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6 animate-fade-up">
            <span
              role="status"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant/80 dark:border-dark-outline-variant/70 text-light-primary dark:text-dark-primary font-mono"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-status-dot" aria-hidden="true" />
              <span className="text-mono-sm">ENTERPRISE AI CONTROL PLANE</span>
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              The Governed Control Plane for Enterprise AI
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              Enforce deterministic guardrails, ground every model in permission-aware context, and capture an
              immutable audit trail across every agent and LLM call—without slowing engineering velocity.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface dark:focus-visible:ring-offset-dark-surface"
              >
                <span>Request a Demo</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#platform"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest hover:border-light-outline dark:hover:border-dark-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <span>Explore Platform</span>
              </a>
            </div>

            <div className="w-full pt-6 mt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/40 grid grid-cols-3 gap-3 sm:gap-4">
              {HERO_TELEMETRY.map((item) => (
                <div key={item.label} className="flex flex-col gap-1 min-w-0">
                  <span className="font-mono text-title-sm sm:text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {item.value}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Live Control-Plane Topology Visualization */}
          <div className="lg:col-span-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
            <div className="relative rounded-2xl bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/90 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant/70 p-5 md:p-6 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/40">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    role="status"
                    aria-label="Control plane active"
                    className={`inline-block w-2 h-2 rounded-full bg-success shrink-0 ${
                      isPlaying ? 'animate-status-dot' : ''
                    }`}
                  />
                  <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface truncate">
                    RITVAM_CONTROL_PLANE // LIVE_TOPOLOGY
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                    8.4ms P99
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause topology flow' : 'Play topology flow'}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/60 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                  >
                    {isPlaying ? (
                      <Pause className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Play className="w-3 h-3" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3" aria-label={TOPOLOGY_STEPS[activeStep]}>
                {/* Layer 1 */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => selectLayer(0)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectLayer(0);
                    }
                  }}
                  className={`cursor-pointer rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low/90 border p-3.5 transition-all duration-surface-enter ease-surface-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                    isLayer1Active
                      ? 'border-light-primary dark:border-dark-primary ring-2 ring-primary-60/25 -translate-y-0.5'
                      : 'border-light-outline-variant/70 dark:border-dark-outline-variant/60 hover:border-light-outline dark:hover:border-dark-outline'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      01 // ENTERPRISE DATA &amp; APPS
                    </span>
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary shrink-0">
                      TLS 1.3 + RBAC
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 px-3 py-2 flex items-center gap-2">
                      <Database className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        Snowflake / ERP
                      </span>
                    </div>
                    <div className="rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 px-3 py-2 flex items-center gap-2">
                      <Bot className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        Internal Agents
                      </span>
                    </div>
                    <div className="rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 px-3 py-2 flex items-center gap-2">
                      <FolderCog className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        Policy Docs
                      </span>
                    </div>
                  </div>
                </div>

                {/* Flow connector 1 */}
                <div className="flex items-center justify-center gap-6 py-0.5" aria-hidden="true">
                  <div className="relative h-5 w-px bg-primary-60/50 overflow-hidden">
                    <span className="flow-packet absolute top-0 left-0 w-px h-2 bg-primary-60" />
                  </div>
                  <span
                    className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-full border transition-all duration-surface-enter ${
                      isChokepointActive
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary scale-105'
                        : 'text-light-primary dark:text-dark-primary bg-light-surface-container dark:bg-dark-surface-container border-primary-60/40'
                    }`}
                  >
                    Mandatory Chokepoint
                  </span>
                  <div className="relative h-5 w-px bg-secondary-60/50 overflow-hidden">
                    <span className="flow-packet flow-packet-delayed absolute top-0 left-0 w-px h-2 bg-secondary-60" />
                  </div>
                </div>

                {/* Layer 2 */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => selectLayer(2)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectLayer(2);
                    }
                  }}
                  className={`cursor-pointer rounded-xl bg-light-surface-container dark:bg-dark-surface-container/90 border p-4 transition-all duration-surface-enter ease-surface-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                    isLayer2Active
                      ? 'border-light-primary dark:border-dark-primary ring-2 ring-primary-60/25 -translate-y-0.5'
                      : 'border-primary-60/50 hover:border-light-primary dark:hover:border-dark-primary'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                      <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                        Governance &amp; Policy Plane
                      </span>
                    </div>
                    <span
                      role="status"
                      className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-success-container text-on-success-container font-mono text-mono-sm"
                    >
                      FAIL-CLOSED
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {['PII Redaction', 'Injection Guard', 'Tool ACLs'].map((control) => (
                      <div
                        key={control}
                        className={`rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border px-2.5 py-1.5 flex items-center justify-between transition-colors duration-surface-enter ${
                          isLayer2Active
                            ? 'border-primary-60/60'
                            : 'border-light-outline-variant/60 dark:border-dark-outline-variant/50'
                        }`}
                      >
                        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {control}
                        </span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Flow connector 2 */}
                <div className="flex items-center justify-center gap-6 py-0.5" aria-hidden="true">
                  <div className="relative h-5 w-px bg-secondary-60/50 overflow-hidden">
                    <span className="flow-packet absolute top-0 left-0 w-px h-2 bg-secondary-60" />
                  </div>
                  <span
                    className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-full border transition-all duration-surface-enter ${
                      isContextGraphActive
                        ? 'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary border-light-secondary dark:border-dark-secondary scale-105'
                        : 'text-light-secondary dark:text-dark-secondary bg-light-surface-container dark:bg-dark-surface-container border-secondary-60/40'
                    }`}
                  >
                    Scoped Context Graph
                  </span>
                  <div className="relative h-5 w-px bg-primary-60/50 overflow-hidden">
                    <span className="flow-packet flow-packet-delayed absolute top-0 left-0 w-px h-2 bg-primary-60" />
                  </div>
                </div>

                {/* Layer 3 */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => selectLayer(4)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectLayer(4);
                    }
                  }}
                  className={`cursor-pointer rounded-xl bg-light-surface-container dark:bg-dark-surface-container/90 border p-4 transition-all duration-surface-enter ease-surface-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary ${
                    isLayer3Active
                      ? 'border-light-secondary dark:border-dark-secondary ring-2 ring-secondary-60/25 -translate-y-0.5'
                      : 'border-secondary-60/50 hover:border-light-secondary dark:hover:border-dark-secondary'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3">
                    <div className="flex items-center gap-2">
                      <Network className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" aria-hidden="true" />
                      <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                        Context Engineering
                      </span>
                    </div>
                    <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums shrink-0">
                      ACL-FILTERED RAG
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div
                      className={`rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border p-2.5 transition-colors duration-surface-enter ${
                        isLayer3Active
                          ? 'border-secondary-60/60'
                          : 'border-light-outline-variant/60 dark:border-dark-outline-variant/50'
                      }`}
                    >
                      <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary block mb-0.5">
                        GROUNDING
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                        Row-level document permissions
                      </span>
                    </div>
                    <div
                      className={`rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border p-2.5 transition-colors duration-surface-enter ${
                        isLayer3Active
                          ? 'border-primary-60/60'
                          : 'border-light-outline-variant/60 dark:border-dark-outline-variant/50'
                      }`}
                    >
                      <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary block mb-0.5">
                        AUDIT STREAM
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                        Immutable hash-chained logs
                      </span>
                    </div>
                  </div>
                </div>

                {/* Flow connector 3 */}
                <div className="flex items-center justify-center py-0.5" aria-hidden="true">
                  <div className="relative h-4 w-px bg-light-outline-variant/60 dark:bg-dark-outline-variant/60 overflow-hidden">
                    <span className="flow-packet absolute top-0 left-0 w-px h-2 bg-primary-60" />
                  </div>
                </div>

                {/* Layer 4 */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => selectLayer(5)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectLayer(5);
                    }
                  }}
                  className={`cursor-pointer rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low/90 border p-3.5 transition-all duration-surface-enter ease-surface-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                    isLayer4Active
                      ? 'border-light-primary dark:border-dark-primary ring-2 ring-primary-60/25 -translate-y-0.5'
                      : 'border-light-outline-variant/70 dark:border-dark-outline-variant/60 hover:border-light-outline dark:hover:border-dark-outline'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      04 // UNIFIED INFERENCE ROUTING
                    </span>
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                      99.99% SLA
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 px-2.5 py-2 sm:text-center flex sm:block items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface sm:block">
                        Frontier APIs
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Zero-Retention
                      </span>
                    </div>
                    <div className="rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 px-2.5 py-2 sm:text-center flex sm:block items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface sm:block">
                        Private VPC
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Llama / Mistral
                      </span>
                    </div>
                    <div className="rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 px-2.5 py-2 sm:text-center flex sm:block items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface sm:block">
                        Air-Gapped
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        On-Prem GPU
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
