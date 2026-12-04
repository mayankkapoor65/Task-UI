export type IndustryFilter = 'all' | 'bfsi' | 'legal' | 'engineering' | 'security';

export interface SecurityControlRow {
  domain: string;
  mechanism: string;
  overhead: string;
  compliance: string;
}

export interface CaseStudy {
  id: string;
  industry: Exclude<IndustryFilter, 'all'>;
  eyebrow: string;
  badge: string;
  badgeVariant: 'success' | 'neutral';
  accent: 'primary' | 'secondary';
  title: string;
  summary: string;
  metrics: { value: string; label: string }[];
}

export const SECURITY_CONTROLS: SecurityControlRow[] = [
  {
    domain: 'PII / PHI Redaction',
    mechanism: 'Deterministic regex + NER masking before external model egress',
    overhead: '2.8ms',
    compliance: 'HIPAA, GDPR',
  },
  {
    domain: 'Prompt Injection Defense',
    mechanism: 'Layered heuristic + semantic classifier blocking jailbreaks',
    overhead: '4.4ms',
    compliance: 'OWASP LLM01',
  },
  {
    domain: 'Identity & Agent RBAC',
    mechanism: 'SAML 2.0 / OIDC identity propagation with tool-level ACLs',
    overhead: '1.2ms',
    compliance: 'SOC 2 CC6.1',
  },
  {
    domain: 'Immutable Audit Stream',
    mechanism: 'Hash-chained WORM ledger with SIEM & Datadog export',
    overhead: 'Async',
    compliance: 'FINRA, ISO 27001',
  },
];

export const SECURITY_POSTURE_METRICS = [
  { value: 'AES-256', label: 'Customer-managed KMS' },
  { value: '7 Years', label: 'Immutable audit logs' },
  { value: '0 Days', label: 'Provider payload retention' },
  { value: 'Fail-Closed', label: 'Critical policy mode' },
];

export const INDUSTRY_FILTERS: { id: IndustryFilter; label: string }[] = [
  { id: 'all', label: 'All Industries' },
  { id: 'bfsi', label: 'BFSI' },
  { id: 'legal', label: 'Legal & Risk' },
  { id: 'engineering', label: 'Platform Engineering' },
  { id: 'security', label: 'Healthcare & Security' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'tier1-bank',
    industry: 'bfsi',
    eyebrow: 'CASE STUDY // BFSI',
    badge: 'SOC 2 + FINRA',
    badgeVariant: 'success',
    accent: 'primary',
    title: 'Global Tier-1 Bank: Governed Underwriting Copilots',
    summary:
      'Deployed Ritvam AI as a mandatory inline chokepoint across 14,000+ wealth advisors and credit analysts—automatically masking SSNs, routing sensitive memos to private VPC models, and logging every decision.',
    metrics: [
      { value: '0', label: 'PII leaks' },
      { value: '9.2ms', label: 'Policy eval' },
      { value: '100%', label: 'Audit trail' },
    ],
  },
  {
    id: 'amlaw-50',
    industry: 'legal',
    eyebrow: 'CASE STUDY // LEGAL',
    badge: 'ETHICAL WALLS',
    badgeVariant: 'neutral',
    accent: 'secondary',
    title: 'AmLaw 50 Firm: Matter-Scoped Contract Intelligence',
    summary:
      'Used Ritvam Context Engineering to enforce row-level ethical walls across 4.2M privileged documents so attorneys only retrieve clauses from matters they are cleared to access.',
    metrics: [
      { value: '68%', label: 'Faster review' },
      { value: '4.2M', label: 'ACL-indexed docs' },
      { value: '0', label: 'Cross-matter leaks' },
    ],
  },
  {
    id: 'f500-fintech',
    industry: 'engineering',
    eyebrow: 'CASE STUDY // ENGINEERING',
    badge: 'MULTI-PROVIDER',
    badgeVariant: 'neutral',
    accent: 'primary',
    title: 'Fortune 500 FinTech: Unified Inference Gateway',
    summary:
      "Consolidated 38 internal AI microservices onto Ritvam's OpenAI-compatible gateway—enabling automatic regional failover, semantic caching, and unified OpenTelemetry cost attribution.",
    metrics: [
      { value: '41%', label: 'Cost reduction' },
      { value: '99.99%', label: 'Gateway uptime' },
      { value: '38', label: 'Prod services' },
    ],
  },
  {
    id: 'health-network',
    industry: 'security',
    eyebrow: 'CASE STUDY // HEALTHCARE & SECOPS',
    badge: 'HIPAA BAA',
    badgeVariant: 'success',
    accent: 'secondary',
    title: 'Enterprise Health Network: Eliminating Shadow AI',
    summary:
      'Replaced unmanaged SaaS AI tools across 9,000 clinicians with a private-VPC Ritvam portal featuring real-time PHI masking, SIEM anomaly streaming, and human approval gates.',
    metrics: [
      { value: '9,000+', label: 'Governed users' },
      { value: '100%', label: 'VPC isolated' },
      { value: '0', label: 'Shadow AI bypass' },
    ],
  },
];

