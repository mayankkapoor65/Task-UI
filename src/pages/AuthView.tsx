import { FormEvent, useEffect, useState } from 'react';
import {
  Building2,
  Eye,
  EyeOff,
  Info,
  QrCode,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { AuthUser, computeInitials } from '../hooks/useAuth';

export type AuthMode = 'login' | 'signup';

interface AuthViewProps {
  mode: AuthMode;
  currentUser: AuthUser | null;
  onSignInSuccess: (user: Omit<AuthUser, 'initials'> & { initials?: string }) => void;
  onSignOut: () => void;
  onSwitchMode: (mode: AuthMode) => void;
  onBackHome: () => void;
  onOpenDemoModal: () => void;
}

interface AuthFormValues {
  email: string;
  password: string;
  company: string;
  website: string; // Honeypot field for automated bots
}

interface AuthFormErrors {
  email?: string;
  password?: string;
  company?: string;
}

const MAX_LENGTHS = {
  email: 150,
  password: 128,
  company: 120,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_VALUES: AuthFormValues = {
  email: '',
  password: '',
  company: '',
  website: '',
};

const QUICK_GOOGLE_ACCOUNTS = [
  {
    name: 'Priya Nair',
    email: 'priya.nair@enterprise-ai.com',
    company: 'Enterprise AI Corp',
    initials: 'PN',
    avatarBg: 'bg-[#1D63D8]',
  },
  {
    name: 'Arjun Mehta',
    email: 'arjun.mehta@acme-cloud.io',
    company: 'Acme Cloud Financial',
    initials: 'AM',
    avatarBg: 'bg-[#0F766E]',
  },
] as const;

// Deterministic 15x15 vector QR matrix with standard finder patterns and center brand clearance
const QR_MATRIX: number[][] = [
  [1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 0, 0, 0, 1, 1, 0, 1, 1, 0],
  [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1],
  [1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 0, 1],
  [0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0],
  [1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0],
  [1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1],
];

function GoogleLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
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

function InstantLoginQrCard({ onSimulateScan }: { onSimulateScan: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-4">
      <div className="relative p-3.5 rounded-2xl bg-white border border-light-outline-variant/60 shadow-sm">
        <svg
          width="156"
          height="156"
          viewBox="0 0 15 15"
          shapeRendering="crispEdges"
          aria-label="Instant sign-in QR code"
          className="block"
        >
          <rect width="15" height="15" fill="#FFFFFF" />
          {QR_MATRIX.map((row, y) =>
            row.map((cell, x) =>
              cell === 1 ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0B0E17" /> : null
            )
          )}
        </svg>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="p-1 rounded-lg bg-white shadow-sm border border-black/10">
            <BrandMark size={24} />
          </div>
        </div>
      </div>

      <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface max-w-[205px] leading-snug">
        Or, <strong className="font-semibold">log in instantly</strong> by scanning code with your phone
      </p>

      <button
        type="button"
        onClick={onSimulateScan}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant/70 dark:border-dark-outline-variant/60 font-mono text-mono-sm text-light-primary dark:text-dark-primary hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
      >
        <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
        <span>TEST MOBILE PASSKEY SCAN</span>
      </button>
    </div>
  );
}

export function AuthView({
  mode,
  currentUser,
  onSignInSuccess,
  onSignOut,
  onSwitchMode,
  onBackHome,
  onOpenDemoModal,
}: AuthViewProps) {
  const [values, setValues] = useState<AuthFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<AuthFormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordHint, setShowPasswordHint] = useState(false);
  const [showOrgHint, setShowOrgHint] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [showOneTap, setShowOneTap] = useState(true);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmailInput, setGoogleEmailInput] = useState('');
  const [googleEmailError, setGoogleEmailError] = useState('');

  const isSignup = mode === 'signup';

  useEffect(() => {
    setErrors({});
    setForgotSent(false);
    setShowPasswordHint(false);
    setShowOrgHint(false);
    setValues((prev) => ({ ...prev, password: '' }));
  }, [mode]);

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-2xl bg-light-surface dark:bg-dark-surface-container-lowest border px-4 py-3 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline transition-colors duration-state-change focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-light-error dark:border-dark-error focus:border-light-error dark:focus:border-dark-error focus:ring-light-error/30 dark:focus:ring-dark-error/30'
        : 'border-light-outline-variant dark:border-dark-outline-variant focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary/30 dark:focus:ring-dark-primary/30'
    }`;

  const validate = (): AuthFormErrors => {
    const nextErrors: AuthFormErrors = {};
    const trimmedEmail = values.email.trim();
    const trimmedCompany = values.company.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your work email.';
    } else if (trimmedEmail.length > MAX_LENGTHS.email || !EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const minPwdLength = isSignup ? 10 : 8;
    if (!values.password) {
      nextErrors.password = 'Please enter your password.';
    } else if (values.password.length < minPwdLength) {
      nextErrors.password = `Use ${minPwdLength} or more letters, numbers and symbols.`;
    } else if (values.password.length > MAX_LENGTHS.password) {
      nextErrors.password = `Password must be ${MAX_LENGTHS.password} characters or fewer.`;
    }

    if (isSignup) {
      if (!trimmedCompany) {
        nextErrors.company = 'Please enter your company or workspace name.';
      } else if (trimmedCompany.length > MAX_LENGTHS.company) {
        nextErrors.company = `Company name must be ${MAX_LENGTHS.company} characters or fewer.`;
      }
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Silently ignore automated bot submissions filling the hidden honeypot
    if (values.website.trim().length > 0) {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanEmail = values.email.trim();
    const derivedName =
      cleanEmail
        .split('@')[0]
        ?.split(/[._-]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ') || 'Enterprise User';

    onSignInSuccess({
      name: derivedName,
      email: cleanEmail,
      company: isSignup ? values.company.trim() : cleanEmail.split('@')[1] || 'Verified Workspace',
      provider: 'Work Email & Password',
    });
    setValues((prev) => ({ ...prev, password: '' }));
  };

  const handleDirectOneTapSignIn = (account: (typeof QUICK_GOOGLE_ACCOUNTS)[number]) => {
    onSignInSuccess({
      name: account.name,
      email: account.email,
      company: account.company,
      initials: account.initials,
      provider: 'Google OAuth (One-Tap)',
    });
    setShowGoogleModal(false);
  };

  const handleOpenGoogleDialog = () => {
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

    const formattedName =
      targetEmail
        .split('@')[0]
        ?.split(/[._-]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ') || 'Google Workspace User';

    onSignInSuccess({
      name: formattedName,
      email: targetEmail,
      company: values.company.trim() || targetEmail.split('@')[1] || 'Google Workspace',
      initials: computeInitials(formattedName),
      provider: 'Google OAuth 2.0',
    });
    setShowGoogleModal(false);
  };

  const handleSimulateQrLogin = () => {
    onSignInSuccess({
      name: 'Verified Passkey Session',
      email: 'security-lead@enterprise-ai.com',
      company: 'Hardware Passkey Workspace',
      provider: 'Mobile Passkey QR',
    });
  };

  const handleSignOut = () => {
    onSignOut();
    setValues(INITIAL_VALUES);
    setErrors({});
    setShowPassword(false);
    setShowOneTap(true);
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-10 sm:py-14 px-gutter-lg bg-light-surface-container-low dark:bg-dark-surface overflow-hidden">
      {/* Ambient grid + soft vignette inspired by modal overlay login surfaces */}
      <div className="pointer-events-none absolute inset-0 infra-grid-bg opacity-65" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-light-surface/40 to-light-surface/80 dark:via-dark-surface/40 dark:to-dark-surface/90"
        aria-hidden="true"
      />

      {/* Top-Right Google One-Tap Card (matches Screenshot 1 behavior) */}
      {!currentUser && showOneTap && (
        <aside
          aria-label="Google One-Tap quick sign in"
          className="hidden sm:flex fixed top-20 right-4 lg:right-6 z-40 w-[320px] flex-col rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-2xl overflow-hidden animate-panel-swap"
        >
          <div className="px-4 py-2.5 flex items-center justify-between gap-2 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/50">
            <div className="flex items-center gap-2 min-w-0">
              <GoogleLogo size={16} />
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                Continue to ritvam.ai with Google
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowOneTap(false)}
              aria-label="Dismiss Google One-Tap prompt"
              className="w-6 h-6 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-2 flex flex-col gap-1">
            {QUICK_GOOGLE_ACCOUNTS.map((account) => (
              <button
                key={account.email}
                type="button"
                onClick={() => handleDirectOneTapSignIn(account)}
                className="w-full rounded-xl px-2.5 py-2 flex items-center gap-3 text-left hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <span
                  aria-hidden="true"
                  className={`w-8 h-8 rounded-full ${account.avatarBg} text-white font-label text-label-md flex items-center justify-center shrink-0`}
                >
                  {account.initials}
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                    {account.name}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {account.email}
                  </span>
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={handleOpenGoogleDialog}
              className="mt-0.5 w-full rounded-xl px-3 py-2 text-left font-label text-label-md text-light-primary dark:text-dark-primary hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change"
            >
              Use another Google account
            </button>
          </div>
        </aside>
      )}

      {/* Main Centered Auth Card */}
      <div
        className={`relative z-10 w-full rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-2xl animate-modal-in ${
          currentUser || isSignup ? 'max-w-[440px]' : 'max-w-[760px]'
        }`}
      >
        {/* Close X Button (Top-Right, matching Screenshot 2 & modal flow) */}
        <button
          type="button"
          onClick={onBackHome}
          aria-label="Close sign in and return to landing page"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface dark:text-dark-on-surface bg-light-surface-container/70 dark:bg-dark-surface-container-high/80 border border-light-outline-variant/60 dark:border-dark-outline-variant/50 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {currentUser ? (
          <div className="p-7 sm:p-9 flex flex-col items-center text-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-success-container text-on-success-container flex items-center justify-center">
              <UserCheck className="w-6 h-6" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-success">ACTIVE SESSION // SIGNED IN</span>
              <h1 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Welcome, {currentUser.name}
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Signed in via <strong>{currentUser.provider}</strong>
              </p>
            </div>

            <div className="w-full rounded-2xl bg-light-surface-container dark:bg-dark-surface-container-lowest border border-light-outline-variant/70 dark:border-dark-outline-variant/60 p-4 text-left flex flex-col gap-2.5">
              <div>
                <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline block">
                  WORK EMAIL
                </span>
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface break-all">
                  {currentUser.email}
                </span>
              </div>
              <div>
                <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline block">
                  ORGANIZATION
                </span>
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {currentUser.company}
                </span>
              </div>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Your active session stays available in the top navigation bar across pages until you click{' '}
              <strong>Sign Out</strong> or close this browser tab.
            </p>

            <div className="w-full flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={onBackHome}
                className="w-full py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change"
              >
                Continue to Ritvam Control Plane
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full py-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:border-light-error dark:hover:border-dark-error hover:text-light-error dark:hover:text-dark-error transition-colors duration-state-change"
              >
                Sign Out / Switch Account
              </button>
            </div>
          </div>
        ) : !isSignup ? (
          /* ================= LOGIN CARD (Screenshot 1 Layout) ================= */
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Column: Email, Password, Log in, OR, Continue with Google */}
            <div className="md:col-span-7 p-7 sm:p-9 flex flex-col items-start">
              <div className="mb-4 p-2 rounded-2xl bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant/60 dark:border-dark-outline-variant/50">
                <BrandMark size={30} />
              </div>

              <h1 className="font-display text-headline-sm sm:text-headline-md text-light-on-surface dark:text-dark-on-surface leading-tight">
                Welcome to Ritvam AI
              </h1>
              <p className="mt-1 mb-5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Log in to govern your enterprise AI stack
              </p>

              <form onSubmit={handleSubmit} noValidate className="w-full flex flex-col gap-3">
                {/* Hidden honeypot field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="login-website">Website</label>
                  <input
                    id="login-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
                  />
                </div>

                <div>
                  <label htmlFor="login-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    maxLength={MAX_LENGTHS.email}
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="Email"
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 px-1 font-body text-body-sm text-light-error dark:text-dark-error">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="login-password" className="sr-only">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      maxLength={MAX_LENGTHS.password}
                      autoComplete="current-password"
                      value={values.password}
                      onChange={(e) => setValues((prev) => ({ ...prev, password: e.target.value }))}
                      aria-invalid={Boolean(errors.password)}
                      placeholder="Password"
                      className={`${inputClass(Boolean(errors.password))} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      aria-pressed={showPassword}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p role="alert" className="mt-1 px-1 font-body text-body-sm text-light-error dark:text-dark-error">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start gap-1">
                  <button
                    type="button"
                    onClick={() => setForgotSent(true)}
                    className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                  >
                    Forgot your password?
                  </button>
                  {forgotSent && (
                    <span className="font-body text-body-sm text-success">
                      Enterprise SSO / password resets are managed by your workspace security admin.
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-1 w-full py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  Log in
                </button>
              </form>

              <div className="w-full my-3.5 text-center font-label text-label-sm text-light-outline dark:text-dark-outline">
                OR
              </div>

              <button
                type="button"
                onClick={handleOpenGoogleDialog}
                className="w-full py-2.5 px-4 rounded-full bg-light-surface dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high flex items-center justify-center gap-3 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <GoogleLogo />
                <span>Continue with Google</span>
              </button>

              <p className="mt-4 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                New to Ritvam AI?{' '}
                <button
                  type="button"
                  onClick={() => onSwitchMode('signup')}
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface underline hover:text-light-primary dark:hover:text-dark-primary"
                >
                  Join for free
                </button>
              </p>

              <p className="mt-3 font-body text-[11px] leading-relaxed text-light-outline dark:text-dark-outline">
                <button type="button" onClick={onOpenDemoModal} className="underline hover:text-light-on-surface dark:hover:text-dark-on-surface">
                  Terms of Service
                </button>{' '}
                ·{' '}
                <a href="/security" onClick={(e) => { e.preventDefault(); onOpenDemoModal(); }} className="underline hover:text-light-on-surface dark:hover:text-dark-on-surface">
                  Privacy Policy
                </a>{' '}
                · Zero-Data-Retention Notice
              </p>
            </div>

            {/* Right Column: Instant QR Code Login */}
            <div className="md:col-span-5 p-7 sm:p-8 border-t md:border-t-0 md:border-l border-light-outline-variant/60 dark:border-dark-outline-variant/50 bg-light-surface-container-low/60 dark:bg-dark-surface-container-low/50 rounded-b-3xl md:rounded-bl-none md:rounded-r-3xl flex flex-col items-center justify-center">
              <InstantLoginQrCard onSimulateScan={handleSimulateQrLogin} />
            </div>
          </div>
        ) : (
          /* ================= SIGN UP CARD (Screenshot 2 Layout) ================= */
          <div className="p-7 sm:p-9 flex flex-col items-start">
            <div className="mb-4 p-2 rounded-2xl bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant/60 dark:border-dark-outline-variant/50">
              <BrandMark size={32} />
            </div>

            <h1 className="font-display text-headline-sm sm:text-headline-md text-light-on-surface dark:text-dark-on-surface leading-tight">
              Welcome to Ritvam AI
            </h1>
            <p className="mt-1 mb-5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Create your enterprise workspace account
            </p>

            <form onSubmit={handleSubmit} noValidate className="w-full flex flex-col gap-3">
              {/* Hidden honeypot field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="signup-website">Website</label>
                <input
                  id="signup-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
                />
              </div>

              <div>
                <label htmlFor="signup-email" className="sr-only">
                  Enter your email
                </label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  maxLength={MAX_LENGTHS.email}
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="Enter your work email"
                  className={inputClass(Boolean(errors.email))}
                />
                {errors.email && (
                  <p role="alert" className="mt-1 px-1 font-body text-body-sm text-light-error dark:text-dark-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="signup-password" className="sr-only">
                  Create a password
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    maxLength={MAX_LENGTHS.password}
                    autoComplete="new-password"
                    value={values.password}
                    onChange={(e) => setValues((prev) => ({ ...prev, password: e.target.value }))}
                    aria-invalid={Boolean(errors.password)}
                    placeholder="Create a password"
                    className={`${inputClass(Boolean(errors.password))} pr-20`}
                  />
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setShowPasswordHint((prev) => !prev)}
                      aria-label="Password security requirements"
                      aria-expanded={showPasswordHint}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    >
                      <Info className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      aria-pressed={showPassword}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
                <p className="mt-1 px-1 font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {showPasswordHint
                    ? 'Policy: 10+ characters recommended, mixed case, numbers & zero local storage.'
                    : 'Use 10 or more letters, numbers and symbols'}
                </p>
                {errors.password && (
                  <p role="alert" className="mt-1 px-1 font-body text-body-sm text-light-error dark:text-dark-error">
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="signup-company" className="sr-only">
                  Enter your organization
                </label>
                <div className="relative">
                  <input
                    id="signup-company"
                    name="company"
                    type="text"
                    maxLength={MAX_LENGTHS.company}
                    autoComplete="organization"
                    value={values.company}
                    onChange={(e) => setValues((prev) => ({ ...prev, company: e.target.value }))}
                    aria-invalid={Boolean(errors.company)}
                    placeholder="Enter your company name"
                    className={`${inputClass(Boolean(errors.company))} pr-20`}
                  />
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setShowOrgHint((prev) => !prev)}
                      aria-label="Why we ask for company name"
                      aria-expanded={showOrgHint}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    >
                      <Info className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      <Building2 className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                {showOrgHint && (
                  <p className="mt-1 px-1 font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Used to scope tenant isolation and regional VPC policy defaults.
                  </p>
                )}
                {errors.company && (
                  <p role="alert" className="mt-1 px-1 font-body text-body-sm text-light-error dark:text-dark-error">
                    {errors.company}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-1.5 w-full py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                Continue
              </button>
            </form>

            <div className="w-full my-3.5 text-center font-label text-label-sm text-light-outline dark:text-dark-outline">
              OR
            </div>

            <button
              type="button"
              onClick={handleOpenGoogleDialog}
              className="w-full py-2.5 px-4 rounded-full bg-light-surface dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high flex items-center justify-center gap-3 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <GoogleLogo />
              <span>Continue with Google</span>
            </button>

            <div className="mt-5 flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => onSwitchMode('login')}
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface underline hover:text-light-primary dark:hover:text-dark-primary"
                >
                  Log in
                </button>
              </p>
              <p>
                Are you an enterprise team?{' '}
                <button
                  type="button"
                  onClick={onOpenDemoModal}
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface underline hover:text-light-primary dark:hover:text-dark-primary"
                >
                  Get started here
                </button>
              </p>
            </div>

            <p className="mt-4 font-body text-[11px] leading-relaxed text-light-outline dark:text-dark-outline">
              By continuing, you agree to Ritvam AI&apos;s{' '}
              <button type="button" onClick={onOpenDemoModal} className="underline">
                Terms of Service
              </button>{' '}
              and acknowledge you&apos;ve read our Zero-Data-Retention Privacy Notice.
            </p>
          </div>
        )}
      </div>

      {/* Google Account Chooser Modal (opened by clicking "Continue with Google" or "Use another Google account") */}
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
          <div className="animate-modal-in w-full max-w-md rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/50 pb-3">
              <div className="flex items-center gap-3">
                <GoogleLogo size={20} />
                <div>
                  <h2
                    id="google-oauth-title"
                    className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface"
                  >
                    Sign in with Google
                  </h2>
                  <span className="font-mono text-mono-sm text-light-outline dark:text-dark-outline">
                    Choose an account to continue to ritvam.ai
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGoogleModal(false)}
                aria-label="Close Google sign-in dialog"
                className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              {QUICK_GOOGLE_ACCOUNTS.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => handleDirectOneTapSignIn(account)}
                  className="w-full rounded-2xl px-3 py-2.5 flex items-center gap-3 text-left border border-light-outline-variant/60 dark:border-dark-outline-variant/50 hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change"
                >
                  <span
                    aria-hidden="true"
                    className={`w-9 h-9 rounded-full ${account.avatarBg} text-white font-label text-label-md flex items-center justify-center shrink-0`}
                  >
                    {account.initials}
                  </span>
                  <span className="flex flex-col min-w-0">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {account.name}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {account.email}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <form onSubmit={handleConfirmGoogleOAuth} noValidate className="flex flex-col gap-3 pt-1 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40">
              <label
                htmlFor="google-oauth-email"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Or enter another Google Workspace email
              </label>
              <input
                id="google-oauth-email"
                type="email"
                maxLength={MAX_LENGTHS.email}
                value={googleEmailInput}
                onChange={(e) => setGoogleEmailInput(e.target.value)}
                placeholder="name@company.com"
                className={inputClass(Boolean(googleEmailError))}
              />
              {googleEmailError && (
                <p role="alert" className="font-body text-body-sm text-light-error dark:text-dark-error">
                  {googleEmailError}
                </p>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-light-outline dark:text-dark-outline">
                  <ShieldCheck className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                  OAUTH 2.0
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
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
