import { useCallback, useState } from 'react';

export type AuthProvider =
  | 'Google OAuth (One-Tap)'
  | 'Google OAuth 2.0'
  | 'Work Email & Password'
  | 'Mobile Passkey QR';

export interface AuthUser {
  name: string;
  email: string;
  company: string;
  provider: AuthProvider;
  initials: string;
}

const SESSION_STORAGE_KEY = 'ritvam-auth-session';

const ALLOWED_PROVIDERS: ReadonlySet<AuthProvider> = new Set([
  'Google OAuth (One-Tap)',
  'Google OAuth 2.0',
  'Work Email & Password',
  'Mobile Passkey QR',
]);

export function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

function isValidAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.name === 'string' &&
    candidate.name.length > 0 &&
    candidate.name.length <= 100 &&
    typeof candidate.email === 'string' &&
    candidate.email.length > 0 &&
    candidate.email.length <= 150 &&
    typeof candidate.company === 'string' &&
    candidate.company.length > 0 &&
    candidate.company.length <= 120 &&
    typeof candidate.initials === 'string' &&
    candidate.initials.length > 0 &&
    candidate.initials.length <= 4 &&
    typeof candidate.provider === 'string' &&
    ALLOWED_PROVIDERS.has(candidate.provider as AuthProvider)
  );
}

function getInitialUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidAuthUser(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function useAuth() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(getInitialUser);

  const signIn = useCallback((user: Omit<AuthUser, 'initials'> & { initials?: string }) => {
    const normalized: AuthUser = {
      name: user.name.trim().slice(0, 100),
      email: user.email.trim().slice(0, 150),
      company: user.company.trim().slice(0, 120),
      provider: user.provider,
      initials: (user.initials?.trim() || computeInitials(user.name)).slice(0, 4).toUpperCase(),
    };

    setCurrentUser(normalized);
    try {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const signOut = useCallback(() => {
    setCurrentUser(null);
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  return { currentUser, signIn, signOut };
}

