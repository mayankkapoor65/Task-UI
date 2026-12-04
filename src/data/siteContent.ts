export interface SdkExample {
  id: 'openai' | 'python' | 'policy';
  label: string;
  code: string;
}

export interface UseCaseSummary {
  id: string;
  title: string;
  badge: string;
  accent: 'primary' | 'secondary';
  description: string;
  footerTag: string;
  ctaLabel: string;
  ctaType: 'modal' | 'anchor';
  ctaHref?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SecurityPillar {
  id: string;
  title: string;
  description: string;
  accent: 'primary' | 'secondary';
  iconName: 'cloud_lock' | 'admin_panel_settings' | 'gavel' | 'history_edu';
}

export const HERO_TELEMETRY = [
  { value: '< 12ms', label: 'Policy evaluation' },
  { value: '100%', label: 'Audited inference' },
  { value: 'SOC 2 II', label: 'HIPAA & ISO 27001' },
];

export const COMPLIANCE_BADGES = [
  'SOC 2 Type II',
  'ISO 27001',
  'HIPAA Ready',
  'GDPR / Zero Retention',
];

export const SECURITY_PILLARS: SecurityPillar[] = [
  {
    id: 'deployment',
    title: 'Secure AI Deployment',
    description:
      'Deploy inside your private VPC, hybrid cloud, or air-gapped data center. Sensitive payloads never leave your network boundary or train external models.',
    accent: 'primary',
    iconName: 'cloud_lock',
  },
  {
    id: 'access',
    title: 'Access Control',
    description:
      'Enforce SAML SSO, SCIM provisioning, and fine-grained RBAC across teams and autonomous agents—controlling which models, tools, and datasets each identity can invoke.',
    accent: 'primary',
    iconName: 'admin_panel_settings',
  },
  {
    id: 'policy',
    title: 'Policy Enforcement',
    description:
      'Combine deterministic regex rules with semantic classifiers to block prompt injection, data exfiltration, and unauthorized bulk actions in fail-closed mode.',
    accent: 'secondary',
    iconName: 'gavel',
  },
  {
    id: 'audit',
    title: 'Auditability',
    description:
      'Every policy decision, human approval, and model output writes an immutable record with 7-year retention, queryable via API or SIEM export for regulators.',
    accent: 'secondary',
    iconName: 'history_edu',
  },
];

export const SDK_EXAMPLES: SdkExample[] = [
  {
    id: 'openai',
    label: 'OpenAI Drop-In',
    code: `from openai import OpenAI

client = OpenAI(
    base_url="https://gateway.ritvam.internal/v1",
    default_headers={"X-Ritvam-Policy": "bfsi.strict", "X-Ritvam-Tenant": "wealth-advisory"}
)
response = client.chat.completions.create(model="gpt-4o", messages=[{"role": "user", "content": prompt}])`,
  },
  {
    id: 'python',
    label: 'Python SDK',
    code: `from ritvam import ControlPlane

ritvam = ControlPlane(vpc_endpoint="https://cp.ritvam.internal")
result = ritvam.invoke(
    agent_id="underwriting-v3",
    context_scope=["credit-policies", "client-tier-1"],
    input=request_payload
)`,
  },
  {
    id: 'policy',
    label: 'Policy YAML',
    code: `policy: bfsi.pii_redact.strict
mode: fail_closed
controls:
  - pii_redaction: [SSN, ACCOUNT_NUMBER, IBAN]
  - prompt_injection: block_and_alert
  - audit_retention: 7_years_immutable`,
  },
];

export const LANDING_USE_CASES: UseCaseSummary[] = [
  {
    id: 'bfsi',
    title: 'Banking, Financial Services & Insurance',
    badge: 'BFSI',
    accent: 'primary',
    description:
      'Automate claims triage, credit memos, and advisor copilots with deterministic PII redaction, human-in-the-loop sign-off for high-value actions, and regulator-ready audit logs.',
    footerTag: 'Zero customer PII exposure',
    ctaLabel: 'Request BFSI brief',
    ctaType: 'modal',
  },
  {
    id: 'legal',
    title: 'Legal, Risk & Compliance',
    badge: 'LEGAL',
    accent: 'secondary',
    description:
      'Power contract review and regulatory research with permission-scoped context engineering that enforces matter-level ethical walls and prevents cross-client data leakage.',
    footerTag: 'Matter-level isolation',
    ctaLabel: 'Explore compliance controls',
    ctaType: 'modal',
  },
  {
    id: 'engineering',
    title: 'Platform & AI Engineering',
    badge: 'ENGINEERING',
    accent: 'primary',
    description:
      "Give product teams a single OpenAI-compatible endpoint with built-in multi-model fallback, token budget caps, semantic caching, and unified OpenTelemetry tracing.",
    footerTag: '1-line SDK integration',
    ctaLabel: 'View architecture',
    ctaType: 'anchor',
    ctaHref: '#architecture',
  },
  {
    id: 'security',
    title: 'CISO & Security Operations',
    badge: 'SECURITY',
    accent: 'secondary',
    description:
      'Eliminate shadow AI across the enterprise by routing every employee and agent workflow through a single governed gateway with real-time anomaly alerts.',
    footerTag: 'SIEM & SOAR streaming',
    ctaLabel: 'Schedule security review',
    ctaType: 'modal',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'bypass',
    question: 'Can an AI agent or application bypass Ritvam AI?',
    answer:
      'No. Ritvam AI is deployed at the network egress and API gateway chokepoint—not as an optional client library. Egress firewalls and VPC routing ensure model providers only accept traffic authenticated by the control plane.',
  },
  {
    id: 'unreachable',
    question: 'What happens when the governance server is unreachable?',
    answer:
      'Critical security policies (PII exfiltration, prompt injection, restricted tool execution) operate in fail-closed mode by default, blocking unverified requests while multi-region gateway replicas maintain 99.99% availability.',
  },
  {
    id: 'audit',
    question: 'How does the immutable audit trail work?',
    answer:
      'Every policy evaluation, redaction event, human approval, and model response is hash-chained into an append-only WORM ledger with 7-year retention, queryable via API or streamed to Splunk, Datadog, and S3.',
  },
  {
    id: 'regulated',
    question: 'Is Ritvam AI suitable for BFSI, legal, and healthcare?',
    answer:
      'Yes. Ritvam AI is SOC 2 Type II and ISO 27001 certified, supports HIPAA BAAs, and deploys inside private VPCs or air-gapped data centers with zero data retention at external model providers.',
  },
  {
    id: 'custom-policies',
    question: 'Can we define custom governance and approval workflows?',
    answer:
      'Yes. Policies are authored as version-controlled YAML or Rego rules, and high-risk agent actions can pause for human-in-the-loop sign-off via Slack, Microsoft Teams, or your internal approval API.',
  },
];

