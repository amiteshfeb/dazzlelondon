'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface CmsUser {
  email: string;
  name: string;
  role: string;
}

export const DEFAULT_CMS_EMAIL = 'admin@dazzle.london';
export const DEFAULT_CMS_PASSWORD = 'admin123';
const SESSION_KEY = 'dazzle_cms_session';

interface CmsAuthContextValue {
  user: CmsUser | null;
  loading: boolean;
  configured: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const CmsAuthContext = createContext<CmsAuthContextValue | null>(null);

export function CmsAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CmsUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CmsUser;
        if (parsed?.email) {
          setUser(parsed);
        }
      }
    } catch {
      window.localStorage.removeItem(SESSION_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo<CmsAuthContextValue>(
    () => ({
      user,
      loading,
      configured: true,
      async signIn(email: string, password: string) {
        const cleanEmail = email.trim().toLowerCase();
        if (
          cleanEmail !== DEFAULT_CMS_EMAIL.toLowerCase() ||
          password !== DEFAULT_CMS_PASSWORD
        ) {
          throw new Error(
            `Invalid credentials. Use ${DEFAULT_CMS_EMAIL} / ${DEFAULT_CMS_PASSWORD}.`
          );
        }

        const sessionUser: CmsUser = {
          email: DEFAULT_CMS_EMAIL,
          name: 'Dazzle Admin',
          role: 'Administrator',
        };
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
        setUser(sessionUser);
      },
      async signOut() {
        window.localStorage.removeItem(SESSION_KEY);
        setUser(null);
      },
    }),
    [user, loading]
  );

  return (
    <CmsAuthContext.Provider value={value}>{children}</CmsAuthContext.Provider>
  );
}

export function useCmsAuth(): CmsAuthContextValue {
  const ctx = useContext(CmsAuthContext);
  if (!ctx) {
    throw new Error('useCmsAuth must be used inside CmsAuthProvider.');
  }
  return ctx;
}
