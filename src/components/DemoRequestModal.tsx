import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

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
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  company: '',
  deployment: 'vpc',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DemoRequestModal({ isOpen, onClose }: DemoRequestModalProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setErrors({});
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your work email.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.company.trim()) {
      nextErrors.company = 'Please enter your company name.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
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
            <div className="flex flex-col gap-1.5">
              <label htmlFor="demo-name" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Full Name
              </label>
              <input
                ref={nameInputRef}
                id="demo-name"
                name="name"
                type="text"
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

              <div className="flex flex-col gap-1.5">
                <label htmlFor="demo-deployment" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Deployment Model
                </label>
                <select
                  id="demo-deployment"
                  name="deployment"
                  value={values.deployment}
                  onChange={(e) => setValues((prev) => ({ ...prev, deployment: e.target.value }))}
                  className={inputClass(false)}
                >
                  <option value="vpc">Private VPC (AWS / Azure / GCP)</option>
                  <option value="hybrid">Hybrid Control Plane</option>
                  <option value="airgapped">Air-Gapped On-Premises</option>
                </select>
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
                value={values.message}
                onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Tell us about your AI governance, VPC deployment, or compliance requirements..."
                className={inputClass(false)}
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <span>Submit Demo Request</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-start gap-3 py-4">
            <span className="px-2.5 py-1 rounded-sm bg-success-container text-on-success-container font-mono text-mono-sm">
              REQUEST CONFIRMED (PROTOTYPE)
            </span>
            <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              Thank you, {values.name}. Your demo request for {values.company} has been validated.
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

