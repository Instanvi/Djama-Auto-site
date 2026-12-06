'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LockKey } from '@phosphor-icons/react/dist/ssr';

// Demo credentials - in production, this would be a backend API call
// For demo: any email works, but only specific emails have admin role
const checkUserRole = (email: string): 'admin' | 'user' => {
  const adminEmails = ['admin@djamaauto.com', 'manager@djamaauto.com'];
  return adminEmails.includes(email.toLowerCase()) ? 'admin' : 'user';
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      // In demo: accept any email/password combination
      // In production: this would validate against your backend
      if (email && password) {
        // Determine user role based on email
        const role = checkUserRole(email);
        
        // Store session in localStorage
        localStorage.setItem('djama_session', JSON.stringify({
          email: email,
          role: role,
          loginTime: Date.now(),
          expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
        }));

        // Redirect based on role
        if (role === 'admin') {
          // Admins go to admin panel
          if (redirect.includes('admin')) {
            router.push(redirect);
          } else {
            router.push('/admin/listings');
          }
        } else {
          // Regular users go to homepage or requested page
          router.push(redirect === '/admin/listings' ? '/' : redirect);
        }
      } else {
        setError('Email ou mot de passe incorrect');
        setLoading(false);
      }
    }, 500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand">
            <LockKey className="h-8 w-8 text-on-brand" weight="duotone" />
          </div>
          <h1 className="text-2xl font-bold text-ink">Djama Auto</h1>
          <p className="mt-2 text-sm text-muted">
            Connectez-vous pour accéder à votre compte
          </p>
        </div>

        {/* Login Form */}
        <div className="rounded-lg border border-line bg-white p-8 shadow-sm">
          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="rounded-lg bg-accent/10 border border-accent/20 px-4 py-3 text-sm text-accent">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                placeholder="admin@djamaauto.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-ink">
                Mot de passe
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-strong disabled:opacity-50"
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-6 rounded-lg bg-brand-soft p-4 text-xs text-muted">
            <strong className="text-ink">Démo:</strong> Tout email/mot de passe fonctionne. 
            <br />
            <strong className="text-brand">Admin:</strong> admin@djamaauto.com ou manager@djamaauto.com
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-muted">
          Djama Auto • Véhicules d'occasion de qualité
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-paper px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand">
            <LockKey className="h-8 w-8 text-on-brand" weight="duotone" />
          </div>
          <p className="text-sm text-muted">Chargement...</p>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
