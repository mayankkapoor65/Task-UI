import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

export type AuthMode = 'login' | 'signup';

interface AuthViewProps {
  mode: AuthMode;
  onSwitchMode: (mode: AuthMode) => void;
  onBackHome: () => void;
  onOpenDemoModal: () => void;
}

interface AuthFormValues {
  name: string;
  email: string;
  company: string;
  role: string;
  password: string;
  acceptTerms: boolean;
  rememberDevice: boolean;
  website: string; // Honeypot field for automated bots
}

interface AuthFormErrors {
  name?: string;
  email?: string;
  company?: string;
  password?: string;
  acceptTerms?: string;
}

interface AuthenticatedProfile {
  name: string;
  email: string;
  company: string;
  role: string;
  provider: 'Google OAuth 2.0' | 'Work Email & Password';
}

const MAX_LENGTHS = {
  name: 100,
  email: 150,
  company: 120,
  password: 128,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ROLE_OPTIONS = [
  { value: 'platform-eng', label: 'AI / Platform Engineering', tag: 'INFRA_ENG' },
  { value: 'security-gov', label: 'CISO / Security & Governance', tag: 'SEC_GOV' },
  { value: 'architect', label: 'Enterprise Architect', tag: 'SYS_ARCH' },
  { value: 'product-ops', label: 'Product / AI Operations', tag: 'PROD_OPS' },
] as const;

const INITIAL_VALUES: AuthFormValues = {
  name: '',
  email: '',
  company: '',
  role: 'platform-eng',
  password: '',
  acceptTerms: false,
  rememberDevice: true,
  website: '',
};

const SECURITY_ASSURANCES = [
  {
    title: 'Google OAuth 2.0 (PKCE-Ready)',
    desc: 'Federated sign-in flow prepared for Google Identity Services, Supabase Auth, or enterprise SAML/OIDC.',
  },
  {
    title: 'Zero Client-Side Secret Storage',
    desc: 'Passwords are never written to localStorage, cookies, URLs, or browser telemetry.',
  },
  {
    title: 'Tenant & Role Isolation',
    desc: 'New accounts capture organization and engineering role context for RBAC workspace provisioning.',
  },
];

function getPasswordStrength(password: string): { score: number; label: string } {
  if (!password) return { score: 0, label: 'Enter at least 10 characters' };
  let score = 0;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, label: 'Weak — add uppercase, numbers, and symbols' };
  if (score === 2) return { score: 2, label: 'Fair — add numbers or special characters' };
  if (score === 3) return { score: 3, label: 'Strong — enterprise policy compliant' };
  return { score: 4, label: 'Very Strong — hardware/SSO grade entropy' };
}

function GoogleLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4.01 3.1C6.23 6.88 8.88 4.77 12 4.77Z"
      />
    </svg>
  );
}

export function AuthView({ mode, onSwitchMode, onBackHome, onOpenDemoModal }: AuthViewProps) {
  const [values, setValues] = useState<AuthFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<AuthFormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmailInput, setGoogleEmailInput] = useState('');
  const [googleEmailError, setGoogleEmailError] = useState('');
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthenticatedProfile | null>(null);
  const roleDropdownRef = useRef<HTMLDivElement>(null);

  const isSignup = mode === 'signup';
  const googleClientConfigured = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);
  const selectedRole = ROLE_OPTIONS.find((item) => item.value === values.role) ?? ROLE_OPTIONS[0];
  const strength = getPasswordStrength(values.password);

  useEffect(() => {
    setErrors({});
    setIsRoleOpen(false);
    setValues((prev) => ({ ...prev, password: '' }));
  }, [mode]);

  useEffect(() => {
    if (!isRoleOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(event.target as Node)) {
        setIsRoleOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsRoleOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isRoleOpen]);

  const inputClass = (hasError?: boolean) =>
    `w-full rounded bg-light-surface-container dark:bg-dark-surface-container-lowest border px-3.5 py-2.5 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-1 ${
      hasError
        ? 'border-light-error dark:border-dark-error focus:border-light-error dark:focus:border-dark-error focus:ring-light-error dark:focus:ring-dark-error'
        : 'border-light-outline-variant dark:border-dark-outline-variant focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary'
    }`;

  const validate = (): AuthFormErrors => {
    const nextErrors: AuthFormErrors = {};
    const trimmedEmail = values.email.trim();
    const trimmedName = values.name.trim();
    const trimmedCompany = values.company.trim();

    if (isSignup) {
      if (!trimmedName) {
        nextErrors.name = 'Please enter your full name.';
      } else if (trimmedName.length > MAX_LENGTHS.name) {
        nextErrors.name = `Full name must be ${MAX_LENGTHS.name} characters or fewer.`;
      }

      if (!trimmedCompany) {
        nextErrors.company = 'Please enter your company or organization name.';
      } else if (trimmedCompany.length > MAX_LENGTHS.company) {
        nextErrors.company = `Company name must be ${MAX_LENGTHS.company} characters or fewer.`;
      }
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your work email.';
    } else if (trimmedEmail.length > MAX_LENGTHS.email || !EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid work email address.';
    }

    const minPwdLength = isSignup ? 10 : 8;
    if (!values.password) {
      nextErrors.password = 'Please enter your password.';
    } else if (values.password.length < minPwdLength) {
      nextErrors.password = `Password must be at least ${minPwdLength} characters.`;
    } else if (values.password.length > MAX_LENGTHS.password) {
      nextErrors.password = `Password must be ${MAX_LENGTHS.password} characters or fewer.`;
    }

    if (isSignup && !values.acceptTerms) {
      nextErrors.acceptTerms = 'Please acknowledge the enterprise privacy notice to continue.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Silently drop automated bot submissions populating the honeypot field
    if (values.website.trim().length > 0) {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanEmail = values.email.trim();
    const fallbackName = cleanEmail.split('@')[0]?.replace(/[._-]+/g, ' ') || 'Enterprise User';

    setAuthenticatedUser({
      name: isSignup ? values.name.trim() : fallbackName,
      email: cleanEmail,
      company: isSignup ? values.company.trim() : 'Verified Workspace',
      role: isSignup ? selectedRole.label : 'Control Plane Member',
      provider: 'Work Email & Password',
    });
    setValues((prev) => ({ ...prev, password: '' }));
  };

  const handleGoogleContinue = () => {
    setGoogleEmailError('');
    setGoogleEmailInput(values.email.trim());
    setShowGoogleModal(true);
  };

  const handleConfirmGoogleOAuth = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const targetEmail = (googleEmailInput || 'priya.nair@enterprise-ai.com').trim();
    if (targetEmail.length > MAX_LENGTHS.email || !EMAIL_PATTERN.test(targetEmail)) {
      setGoogleEmailError('Enter a valid Google Workspace email address.');
      return;
    }

    const localPart = targetEmail.split('@')[0] ?? 'Google User';
    const formattedName = localPart
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

    setAuthenticatedUser({
      name: values.name.trim() || formattedName || 'Google Workspace User',
      email: targetEmail,
      company: values.company.trim() || targetEmail.split('@')[1] || 'Google Workspace',
      role: selectedRole.label,
      provider: 'Google OAuth 2.0',
    });
    setShowGoogleModal(false);
  };

  const handleSignOut = () => {
    setAuthenticatedUser(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setShowPassword(false);
  };

  return (
    <section className="relative overflow-hidden bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
      <div className="pointer-events-none absolute inset-0 infra-grid-bg opacity-60" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-12 lg:py-20">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Platform Overview</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start animate-fade-up">
          {/* Left Context & Security Column */}
          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant/80 dark:border-dark-outline-variant/70 text-light-primary dark:text-dark-primary font-mono text-mono-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
              <span>IDENTITY PLANE // OAUTH 2.0</span>
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
              {isSignup
                ? 'Provision your governed AI workspace.'
                : 'Sign in to the Ritvam control plane.'}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              {isSignup
                ? 'Register your customer organization profile or onboard instantly with Google OAuth 2.0 to access policy templates, audit telemetry, and VPC guides.'
                : 'Authenticate with Google Workspace OAuth or your registered enterprise credentials to continue.'}
            </p>

            <div className="w-full mt-2 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/70 dark:border-dark-outline-variant/60 p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40 pb-2.5">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  AUTH_SECURITY_POSTURE
                </span>
                <ShieldCheck className="w-4 h-4 text-success" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-3.5">
                {SECURITY_ASSURANCES.map((item) => (
                  <div key={item.title} className="flex flex-col gap-0.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      {item.title}
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-body-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>Need custom SAML 2.0 / Okta SSO?</span>
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
              >
                Request Enterprise Setup
              </button>
            </div>
          </div>

          {/* Right Interactive Auth Card */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-6 md:p-8 shadow-xl">
              {!authenticatedUser ? (
                <>
                  {/* Login / Sign Up Switcher */}
                  <div
                    role="tablist"
                    aria-label="Authentication mode"
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container-lowest border border-light-outline-variant/70 dark:border-dark-outline-variant/60 mb-6"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={!isSignup}
                      onClick={() => onSwitchMode('login')}
                      className={`py-2 px-3 rounded-lg font-label text-label-lg transition-colors duration-state-change ${
                        !isSignup
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSignup}
                      onClick={() => onSwitchMode('signup')}
                      className={`py-2 px-3 rounded-lg font-label text-label-lg transition-colors duration-state-change ${
                        isSignup
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                      }`}
                    >
                      Create Account
                    </button>
                  </div>

                  {/* Google OAuth Button */}
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={handleGoogleContinue}
                      className="w-full rounded bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary px-4 py-3 flex items-center justify-between gap-3 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                    >
                      <span className="inline-flex items-center gap-3">
                        <GoogleLogo />
                        <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                          {isSignup ? 'Sign up with Google' : 'Continue with Google'}
                        </span>
                      </span>
                      <span className="px-2 py-0.5 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                        OAUTH 2.0
                      </span>
                    </button>
                    <p className="font-mono text-mono-sm text-light-outline dark:text-dark-outline">
                      {googleClientConfigured
                        ? 'Google OAuth Client ID detected // ready for Workspace SSO'
                        : 'OAuth 2.0 ready // set VITE_GOOGLE_CLIENT_ID or connect Supabase/Auth0 to go live'}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="relative my-6 flex items-center justify-center">
                    <div className="w-full border-t border-light-outline-variant/70 dark:border-dark-outline-variant/60" />
                    <span className="absolute px-3 bg-light-surface-container-lowest dark:bg-dark-surface-container font-mono text-mono-sm text-light-outline dark:text-dark-outline">
                      OR USE WORK EMAIL
                    </span>
                  </div>

                  {/* Email + Customer Details Form */}
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    {/* Hidden honeypot field */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="auth-website">Website</label>
                      <input
                        id="auth-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
                      />
                    </div>

                    {isSignup && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="auth-name"
                            className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                          >
                            Full Name
                          </label>
                          <input
                            id="auth-name"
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
                          <label
                            htmlFor="auth-company"
                            className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                          >
                            Company Name
                          </label>
                          <input
                            id="auth-company"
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
                      </div>
                    )}

                    <div className={isSignup ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'flex flex-col gap-4'}>
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="auth-email"
                          className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                        >
                          Work Email
                        </label>
                        <input
                          id="auth-email"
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

                      {isSignup && (
                        <div ref={roleDropdownRef} className="relative flex flex-col gap-1.5">
                          <label
                            id="auth-role-label"
                            htmlFor="auth-role"
                            className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                          >
                            Engineering Role
                          </label>
                          <button
                            id="auth-role"
                            type="button"
                            aria-haspopup="listbox"
                            aria-expanded={isRoleOpen}
                            aria-labelledby="auth-role-label auth-role"
                            onClick={() => setIsRoleOpen((prev) => !prev)}
                            className={`group w-full rounded bg-light-surface-container dark:bg-dark-surface-container-lowest border pl-3.5 pr-2 py-2 flex items-center justify-between gap-2 text-left transition-colors duration-state-change focus:outline-none focus:ring-1 ${
                              isRoleOpen
                                ? 'border-light-primary dark:border-dark-primary ring-1 ring-light-primary dark:ring-dark-primary'
                                : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-outline dark:hover:border-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary'
                            }`}
                          >
                            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface truncate">
                              {selectedRole.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`shrink-0 w-7 h-7 rounded flex items-center justify-center border transition-colors duration-state-change ${
                                isRoleOpen
                                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                                  : 'bg-light-surface-container-high dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border-light-outline-variant/70 dark:border-dark-outline-variant/60'
                              }`}
                            >
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-surface-enter ${
                                  isRoleOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </span>
                          </button>

                          {isRoleOpen && (
                            <ul
                              role="listbox"
                              aria-labelledby="auth-role-label"
                              className="animate-panel-swap absolute left-0 right-0 top-full mt-1.5 z-20 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-xl p-1.5 flex flex-col gap-1"
                            >
                              {ROLE_OPTIONS.map((option) => {
                                const isSelected = option.value === values.role;
                                return (
                                  <li key={option.value} role="option" aria-selected={isSelected}>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setValues((prev) => ({ ...prev, role: option.value }));
                                        setIsRoleOpen(false);
                                      }}
                                      className={`w-full rounded px-2.5 py-2 flex items-center justify-between gap-2 text-left transition-colors duration-state-change ${
                                        isSelected
                                          ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                                      }`}
                                    >
                                      <div className="flex flex-col min-w-0">
                                        <span className="font-label text-label-md truncate">{option.label}</span>
                                        <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline">
                                          {option.tag}
                                        </span>
                                      </div>
                                      {isSelected && <Check className="w-4 h-4 text-success shrink-0" aria-hidden="true" />}
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Password Field */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="auth-password"
                          className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                        >
                          Password
                        </label>
                        {!isSignup && (
                          <button
                            type="button"
                            onClick={onOpenDemoModal}
                            className="font-body text-body-sm text-light-primary dark:text-dark-primary hover:underline"
                          >
                            Need SSO reset?
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          id="auth-password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          maxLength={MAX_LENGTHS.password}
                          autoComplete={isSignup ? 'new-password' : 'current-password'}
                          value={values.password}
                          onChange={(e) => setValues((prev) => ({ ...prev, password: e.target.value }))}
                          aria-invalid={Boolean(errors.password)}
                          placeholder={isSignup ? 'Minimum 10 characters' : 'Enter your password'}
                          className={`${inputClass(Boolean(errors.password))} pr-11`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          aria-pressed={showPassword}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {isSignup && (
                        <div className="flex flex-col gap-1 pt-0.5">
                          <div className="grid grid-cols-4 gap-1.5">
                            {[1, 2, 3, 4].map((step) => (
                              <span
                                key={step}
                                className={`h-1 rounded-full transition-colors duration-state-change ${
                                  strength.score >= step
                                    ? strength.score >= 3
                                      ? 'bg-success'
                                      : 'bg-light-primary dark:bg-dark-primary'
                                    : 'bg-light-outline-variant/50 dark:bg-dark-outline-variant/50'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline">
                            {strength.label}
                          </span>
                        </div>
                      )}

                      {errors.password && (
                        <p role="alert" className="font-body text-body-sm text-light-error dark:text-dark-error">
                          {errors.password}
                        </p>
                      )}
                    </div>

                    {/* Checkbox */}
                    {isSignup ? (
                      <div className="flex flex-col gap-1">
                        <label className="inline-flex items-start gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={values.acceptTerms}
                            onChange={(e) => setValues((prev) => ({ ...prev, acceptTerms: e.target.checked }))}
                            className="mt-1 w-4 h-4 rounded border-light-outline-variant dark:border-dark-outline-variant text-light-primary focus:ring-light-primary"
                          />
                          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            I acknowledge the Zero-Data-Retention architecture and Enterprise Security Terms.
                          </span>
                        </label>
                        {errors.acceptTerms && (
                          <p role="alert" className="font-body text-body-sm text-light-error dark:text-dark-error">
                            {errors.acceptTerms}
                          </p>
                        )}
                      </div>
                    ) : (
                      <label className="inline-flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={values.rememberDevice}
                          onChange={(e) => setValues((prev) => ({ ...prev, rememberDevice: e.target.checked }))}
                          className="w-4 h-4 rounded border-light-outline-variant dark:border-dark-outline-variant text-light-primary focus:ring-light-primary"
                        />
                        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Trust this browser session for enterprise SSO
                        </span>
                      </label>
                    )}

                    <button
                      type="submit"
                      className="group mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                    >
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      <span>{isSignup ? 'Create Customer Account' : 'Sign In to Control Plane'}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-start gap-4 py-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-success-container text-on-success-container font-mono text-mono-sm">
                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                    <span>AUTH SESSION VALIDATED (PROTOTYPE)</span>
                  </div>

                  <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    Welcome, {authenticatedUser.name}
                  </h2>

                  <div className="w-full rounded-xl bg-light-surface-container dark:bg-dark-surface-container-lowest border border-light-outline-variant/80 dark:border-dark-outline-variant/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline block">
                        PROVIDER
                      </span>
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        {authenticatedUser.provider}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline block">
                        WORK EMAIL
                      </span>
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface break-all">
                        {authenticatedUser.email}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline block">
                        ORGANIZATION
                      </span>
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        {authenticatedUser.company}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline block">
                        ROLE SCOPE
                      </span>
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        {authenticatedUser.role}
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Frontend prototype validated locally with zero password storage. Connect your Google OAuth
                    Client ID (<code className="font-mono">VITE_GOOGLE_CLIENT_ID</code>) or Supabase / Auth0
                    backend to persist customer sessions across reloads.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
                    >
                      Continue to Platform
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="px-4 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md"
                    >
                      Sign Out / Switch Account
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Google OAuth Preview Dialog */}
      {showGoogleModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="google-oauth-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowGoogleModal(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface-container-lowest/80 backdrop-blur-sm"
        >
          <div className="animate-modal-in w-full max-w-md rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center gap-3 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/50 pb-3">
              <GoogleLogo />
              <div>
                <h2
                  id="google-oauth-title"
                  className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface"
                >
                  Sign in with Google
                </h2>
                <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline">
                  OAUTH 2.0 CONSENT // SCOPES: openid, email, profile
                </span>
              </div>
            </div>

            <form onSubmit={handleConfirmGoogleOAuth} noValidate className="flex flex-col gap-3.5">
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Choose a Google Workspace email to preview the customer OAuth sign-in flow locally:
              </p>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="google-oauth-email"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Google Account Email
                </label>
                <input
                  id="google-oauth-email"
                  type="email"
                  maxLength={MAX_LENGTHS.email}
                  value={googleEmailInput}
                  onChange={(e) => setGoogleEmailInput(e.target.value)}
                  placeholder="priya.nair@enterprise-ai.com"
                  className={inputClass(Boolean(googleEmailError))}
                />
                {googleEmailError && (
                  <p role="alert" className="font-body text-body-sm text-light-error dark:text-dark-error">
                    {googleEmailError}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGoogleModal(false)}
                  className="px-4 py-2 rounded bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
                >
                  Continue with Google
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

