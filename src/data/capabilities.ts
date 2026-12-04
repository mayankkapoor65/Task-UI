export type CapabilityId = 'governance' | 'observability' | 'context' | 'inference';

export interface Capability {
  id: CapabilityId;
  code: string;
  title: string;
  description: string;
  footerTags: string;
  accent: 'primary' | 'secondary';
  inspectorTag: string;
  detail: string;
  metric: string;
}

export const capabilities: Capability[] = [
  {
    id: 'governance',
    code: '01 // POLICY_ENGINE',
    title: 'Governance',
    description: 'Secure policies, permissions, compliance, and control over enterprise AI.',
    footerTags: 'RBAC · Fail-closed guardrails · Audit trail',
    accent: 'primary',
    inspectorTag: 'ACTIVE PILLAR // GOVERNANCE',
    detail:
      'Enforces deterministic PII redaction, prompt-injection blocking, and per-agent tool ACLs at a mandatory chokepoint before any payload leaves your VPC.',
    metric: 'SUB-12MS EVAL',
  },
  {
    id: 'observability',
    code: '02 // TELEMETRY_TRACE',
    title: 'Observability',
    description: 'Monitor AI performance, traces, usage, latency, and reliability.',
    footerTags: 'OpenTelemetry · P99 latency · Cost attribution',
    accent: 'primary',
    inspectorTag: 'ACTIVE PILLAR // OBSERVABILITY',
    detail:
      'Streams OpenTelemetry traces for every multi-step agent run, capturing token spend, P99 latency, and policy violation events in real time.',
    metric: '100% TRACE COVERAGE',
  },
  {
    id: 'context',
    code: '03 // GROUNDED_RAG',
    title: 'Context Engineering',
    description: 'Manage enterprise context, retrieval, and relevant data for AI applications.',
    footerTags: 'ACL-filtered RAG · Vector sync · Zero leakage',
    accent: 'secondary',
    inspectorTag: 'ACTIVE PILLAR // CONTEXT ENGINEERING',
    detail:
      'Grounds prompts in enterprise knowledge graphs and vector stores with row-level ACL enforcement so models only retrieve authorized records.',
    metric: 'ROW-LEVEL ACL SYNC',
  },
  {
    id: 'inference',
    code: '04 // MODEL_GATEWAY',
    title: 'Inference',
    description: 'Deploy and run AI models efficiently at enterprise scale.',
    footerTags: 'Multi-region failover · VPC routing · Caching',
    accent: 'primary',
    inspectorTag: 'ACTIVE PILLAR // INFERENCE GATEWAY',
    detail:
      'Routes workloads dynamically across frontier APIs and self-hosted VPC GPUs with automatic regional failover, semantic caching, and rate quotas.',
    metric: '99.99% GATEWAY SLA',
  },
];

