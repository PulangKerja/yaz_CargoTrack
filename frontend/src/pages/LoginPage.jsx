import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useTheme } from '../context/ThemeContext';
import { apiFetch } from '../lib/api';

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const { isDark, toggleTheme } = useTheme();
  const [email, setEmail] = useState('admin@cargotrack.id');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [demoAccounts, setDemoAccounts] = useState([]);

  useEffect(() => {
    apiFetch('/auth/demo-accounts')
      .then((res) => setDemoAccounts(res.data || []))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      showToast(`Selamat datang kembali, ${user.full_name}!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Malam'}
        className="fixed top-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-container-lowest text-on-surface ambient-card hover:bg-surface-container-low text-label-md transition-all active:scale-95"
      >
        <span className="material-symbols-outlined text-[18px] text-primary">
          {isDark ? 'light_mode' : 'dark_mode'}
        </span>
        <span>{isDark ? 'Mode Terang' : 'Mode Malam'}</span>
      </button>
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden bg-surface-container-lowest ambient-card">
        {/* Left Brand Panel */}
        <div className="lg:col-span-5 bg-inverse-surface text-inverse-on-surface p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-sm">
                <span className="material-symbols-outlined icon-filled">local_shipping</span>
              </div>
              <div>
                <h1 className="font-headline-sm text-headline-sm text-inverse-on-surface font-bold">
                  YAZ CargoTrack
                </h1>
                <p className="text-label-sm text-inverse-primary">Import &amp; Export Ops</p>
              </div>
            </div>
            <h2 className="font-headline-md text-headline-md text-inverse-on-surface leading-snug">
              Visibilitas End-to-End Impor &amp; Ekspor dalam Satu Sumber Data.
            </h2>
            <p className="text-body-md text-inverse-on-surface/75 mt-3">
              Pantau Purchase Order, kontainer, milestone, dokumen kepabeanan PIB/PEB, hingga penerimaan gudang dan landed cost secara real-time.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-inverse-on-surface/10">
            <div className="p-3 rounded-lg bg-surface-container-lowest/5">
              <div className="font-headline-sm text-tertiary-fixed tabular-nums">94%</div>
              <div className="text-label-sm text-inverse-on-surface/70">On-Time Rate</div>
            </div>
            <div className="p-3 rounded-lg bg-surface-container-lowest/5">
              <div className="font-headline-sm text-secondary-container tabular-nums">9 Tahap</div>
              <div className="text-label-sm text-inverse-on-surface/70">Audit Milestone</div>
            </div>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="lg:col-span-7 p-8">
          <h2 className="font-headline-md text-headline-md text-on-surface">Masuk ke YAZ CargoTrack</h2>
          <p className="text-body-md text-on-surface-variant mt-1">
            Gunakan akun organisasi Anda atau pilih peran demo RBAC di bawah.
          </p>

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-error-container text-on-error-container text-body-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-label-md text-on-surface-variant mb-1.5">Email Korporat</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border-none text-body-md text-on-surface focus:ring-2 focus:ring-primary py-2.5 px-3.5"
                placeholder="nama@cargotrack.id"
              />
            </div>
            <div>
              <label className="block text-label-md text-on-surface-variant mb-1.5">Kata Sandi</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border-none text-body-md text-on-surface focus:ring-2 focus:ring-primary py-2.5 px-3.5"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container active:scale-[0.99] transition-all shadow-sm disabled:opacity-60"
            >
              {loading ? 'Memverifikasi...' : 'Masuk ke Sistem'}
            </button>
          </form>

          {/* Quick Demo RBAC Accounts */}
          <div className="mt-6 pt-5 border-t border-outline-variant/30">
            <p className="text-label-sm text-on-surface-variant uppercase tracking-wider mb-2.5">
              Akses Cepat Uji Peran RBAC (Sandinya: password123)
            </p>
            <div className="flex flex-wrap gap-2">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword('password123');
                  }}
                  className={`px-3 py-1.5 rounded-full text-label-sm transition-colors ${
                    email === acc.email
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed-variant'
                  }`}
                >
                  {acc.role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
