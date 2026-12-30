'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { useCmsAuth } from '@/components/cms/AuthProvider';

function mapAuthError(err: unknown): string {
  const message = err instanceof Error ? err.message : 'Unable to sign in.';
  if (message.includes('auth/invalid-credential')) {
    return 'Invalid email or password. Please check your credentials and try again.';
  }
  if (message.includes('auth/user-not-found')) {
    return 'No Firebase user found for this email address.';
  }
  if (message.includes('auth/wrong-password')) {
    return 'Incorrect password. Please try again.';
  }
  if (message.includes('auth/too-many-requests')) {
    return 'Too many failed attempts. Please wait a moment and try again.';
  }
  return message;
}

export default function CmsLoginPage() {
  const router = useRouter();
  const { user, loading, configured, signIn } = useCmsAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) {
      router.replace('/cms');
    }
  }, [loading, user, router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signIn(email, password);
      router.replace('/cms');
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="cms-auth-wrap">
      <div className="cms-auth-card">
        <div className="cms-brand" style={{ color: '#1f1629' }}>
          <span className="cms-brand-mark">D</span>
          <span className="cms-brand-text">
            <strong>Dazzle London</strong>
            <span style={{ color: '#6b5d79' }}>Blog CMS Admin</span>
          </span>
        </div>

        <h1>Sign in to CMS</h1>
        <p>
          Sign in with the default local admin credentials to add, edit, and
          delete blog posts.
        </p>

        <div className="cms-alert cms-alert-warning" role="note">
          <strong>Default Login:</strong>
          <br />
          Email: <code>admin@dazzle.london</code>
          <br />
          Password: <code>admin123</code>
        </div>

        {error && (
          <div className="cms-alert cms-alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="cms-field">
            <label htmlFor="cms-email">Email Address</label>
            <input
              id="cms-email"
              className="cms-input"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@dazzle.london"
              required
            />
          </div>

          <div className="cms-field">
            <label htmlFor="cms-password">Password</label>
            <input
              id="cms-password"
              className="cms-input"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="cms-btn cms-btn-primary cms-btn-full"
            disabled={submitting || !configured}
          >
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: 18, textAlign: 'center', fontSize: '0.84rem' }}>
          <Link href="/blog" style={{ color: '#7c3aed', fontWeight: 600 }}>
            ← Back to Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
