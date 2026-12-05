import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Cloud, GitFork, ShieldCheck, X } from 'lucide-react';

interface DemoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  deployment: string;
  message: string;
  website: string; // Honeypot field for automated bots
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
}

const MAX_LENGTHS = {
  name: 100,
  email: 150,
  company: 120,
  message: 1000,
} as const;

const DEPLOYMENT_OPTIONS = [
  {
    value: 'vpc',
    label: 'Private VPC (AWS / Azure / GCP)',
    shortLabel: 'Private VPC',
    tag: 'VPC_ISOLATED',
    icon: Cloud,
  },
  {
    value: 'hybrid',
    label: 'Hybrid Control Plane',
    shortLabel: 'Hybrid Control Plane',
    tag: 'HYBRID_MESH',
    icon: GitFork,
  },
  {
    value: 'airgapped',
    label: 'Air-Gapped On-Premises',
    shortLabel: 'Air-Gapped On-Prem',
    tag: 'AIR_GAPPED',
    icon: ShieldCheck,
  },
] as const;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  company: '',
  deployment: 'vpc',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function DemoRequestModal({ isOpen, onClose }: DemoRequestModalProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeploymentOpen, setIsDeploymentOpen] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setErrors({});
    setIsDeploymentOpen(false);
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 10);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isDeploymentOpen) {
          setIsDeploymentOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isDeploymentOpen, onClose]);

  useEffect(() => {
    if (!isDeploymentOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDeploymentOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isDeploymentOpen]);

  if (!isOpen) return null;

  const selectedDeployment =
    DEPLOYMENT_OPTIONS.find((opt) => opt.value === values.deployment) ?? DEPLOYMENT_OPTIONS[0];

  const validate = (trimmed: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!trimmed.name) {
      nextErrors.name = 'Please enter your full name.';
    } else if (trimmed.name.length > MAX_LENGTHS.name) {
      nextErrors.name = `Full name must be ${MAX_LENGTHS.name} characters or fewer.`;
    }
    if (!trimmed.email) {
      nextErrors.email = 'Please enter your work email.';
    } else if (trimmed.email.length > MAX_LENGTHS.email || !EMAIL_PATTERN.test(trimmed.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!trimmed.company) {
      nextErrors.company = 'Please enter your company name.';
    } else if (trimmed.company.length > MAX_LENGTHS.company) {
      nextErrors.company = `Company name must be ${MAX_LENGTHS.company} characters or fewer.`;
    }
    if (trimmed.message.length > MAX_LENGTHS.message) {
      nextErrors.message = `Message must be ${MAX_LENGTHS.message} characters or fewer.`;
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    // Silently reject automated bot submissions that populate the hidden honeypot field
    if (values.website.trim().length > 0) {
      return;
    }

    const normalized: FormValues = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      message: values.message.trim(),
    };

    const validationErrors = validate(normalized);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      setValues(normalized);
      setIsDeploymentOpen(false);
      setSubmitted(true);
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
    setIsDeploymentOpen(false);
    onClose();
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded bg-light-surface-container dark:bg-dark-surface-container-lowest border px-3.5 py-2.5 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-1 ${
      hasError
        ? 'border-light-error dark:border-dark-error focus:border-light-error dark:focus:border-dark-error focus:ring-light-error dark:focus:ring-dark-error'
        : 'border-light-outline-variant dark:border-dark-outline-variant focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary'
    }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface-container-lowest/80 backdrop-blur-sm"
    >
      <div className="animate-modal-in w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-6 md:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
              ENTERPRISE WALKTHROUGH
            </span>
            <h3
              id="demo-modal-title"
              className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface"
            >
              Request a Demo
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close demo request modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {/* Hidden honeypot field to trap automated form spam */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="demo-website">Website</label>
              <input
                id="demo-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="demo-name" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Full Name
              </label>
              <input
                ref={nameInputRef}
                id="demo-name"
                name="name"
                type="text"
                maxLength={MAX_LENGTHS.name}
                autoComplete="name"
                value={values.name}
                onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                aria-invalid={Boolean(errors.name)}
                placeholder="Priya Nair"
                className={inputClass(Boolean(errors.name))}
              />
              {errors.name && (
                <p role="alert" className="font-body text-body-sm text-light-error dark:text-dark-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="demo-email" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Work Email
              </label>
              <input
                id="demo-email"
                name="email"
                type="email"
                maxLength={MAX_LENGTHS.email}
                autoComplete="email"
                value={values.email}
                onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                aria-invalid={Boolean(errors.email)}
                placeholder="priya@enterprise.com"
                className={inputClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p role="alert" className="font-body text-body-sm text-light-error dark:text-dark-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="demo-company" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Company Name
                </label>
                <input
                  id="demo-company"
                  name="company"
                  type="text"
                  maxLength={MAX_LENGTHS.company}
                  autoComplete="organization"
                  value={values.company}
                  onChange={(e) => setValues((prev) => ({ ...prev, company: e.target.value }))}
                  aria-invalid={Boolean(errors.company)}
                  placeholder="Acme Financial Corp"
                  className={inputClass(Boolean(errors.company))}
                />
                {errors.company && (
                  <p role="alert" className="font-body text-body-sm text-light-error dark:text-dark-error">
                    {errors.company}
                  </p>
                )}
              </div>

              <div ref={dropdownRef} className="relative flex flex-col gap-1.5">
                <label
                  id="demo-deployment-label"
                  htmlFor="demo-deployment"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Deployment Model
                </label>
                <button
                  id="demo-deployment"
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={isDeploymentOpen}
                  aria-labelledby="demo-deployment-label demo-deployment"
                  onClick={() => setIsDeploymentOpen((prev) => !prev)}
                  className={`group w-full rounded bg-light-surface-container dark:bg-dark-surface-container-lowest border pl-3.5 pr-2 py-2 flex items-center justify-between gap-2 text-left transition-colors duration-state-change focus:outline-none focus:ring-1 ${
                    isDeploymentOpen
                      ? 'border-light-primary dark:border-dark-primary ring-1 ring-light-primary dark:ring-dark-primary'
                      : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-outline dark:hover:border-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary'
                  }`}
                >
                  <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface truncate">
                    {selectedDeployment.shortLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 w-7 h-7 rounded flex items-center justify-center border transition-colors duration-state-change ${
                      isDeploymentOpen
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                        : 'bg-light-surface-container-high dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border-light-outline-variant/70 dark:border-dark-outline-variant/60 group-hover:border-primary-60/60'
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-surface-enter ease-surface-enter ${
                        isDeploymentOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {isDeploymentOpen && (
                  <ul
                    role="listbox"
                    aria-labelledby="demo-deployment-label"
                    className="animate-panel-swap absolute left-0 right-0 top-full mt-1.5 z-20 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-xl p-1.5 flex flex-col gap-1"
                  >
                    {DEPLOYMENT_OPTIONS.map((option) => {
                      const Icon = option.icon;
                      const isSelected = option.value === values.deployment;
                      return (
                        <li key={option.value} role="option" aria-selected={isSelected}>
                          <button
                            type="button"
                            onClick={() => {
                              setValues((prev) => ({ ...prev, deployment: option.value }));
                              setIsDeploymentOpen(false);
                            }}
                            className={`w-full rounded px-2.5 py-2 flex items-center justify-between gap-2 text-left transition-colors duration-state-change ${
                              isSelected
                                ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <Icon
                                className={`w-4 h-4 shrink-0 ${
                                  isSelected
                                    ? 'text-light-primary dark:text-dark-primary'
                                    : 'text-light-outline dark:text-dark-outline'
                                }`}
                                aria-hidden="true"
                              />
                              <div className="flex flex-col min-w-0">
                                <span className="font-label text-label-md truncate">{option.label}</span>
                                <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline">
                                  {option.tag}
                                </span>
                              </div>
                            </div>
                            {isSelected && (
                              <Check className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="demo-message" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Short Message
              </label>
              <textarea
                id="demo-message"
                name="message"
                rows={3}
                maxLength={MAX_LENGTHS.message}
                value={values.message}
                onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                aria-invalid={Boolean(errors.message)}
                placeholder="Tell us about your AI governance, VPC deployment, or compliance requirements..."
                className={inputClass(Boolean(errors.message))}
              />
              {errors.message && (
                <p role="alert" className="font-body text-body-sm text-light-error dark:text-dark-error">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="group mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <span>Submit Demo Request</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-start gap-3 py-4">
            <span className="px-2.5 py-1 rounded-sm bg-success-container text-on-success-container font-mono text-mono-sm">
              REQUEST CONFIRMED (PROTOTYPE)
            </span>
            <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              Thank you, {values.name}. Your demo request for {values.company} ({selectedDeployment.label}) has
              been validated.
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Note: This frontend prototype validates inputs locally and does not transmit data to an external
              CRM or backend server.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 px-4 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
