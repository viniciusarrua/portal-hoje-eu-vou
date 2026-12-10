import React, { useState } from 'react';
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';

// Altere para false quando o portal sair da fase de testes/desenvolvimento
export const DEV_PASSWORD_GATE_ENABLED = true;

const ACCESS_KEY = 'away';
const STORAGE_KEY = 'hoje_eu_vou_preview_access_v1';

export function PasswordGate({ children }) {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (!DEV_PASSWORD_GATE_ENABLED) return true;
    try {
      return sessionStorage.getItem(STORAGE_KEY) === 'unlocked';
    } catch {
      return false;
    }
  });

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (isUnlocked) {
    return children;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.trim() === ACCESS_KEY) {
      try {
        sessionStorage.setItem(STORAGE_KEY, 'unlocked');
      } catch {
        // Ignore storage restrictions
      }
      setError('');
      setIsUnlocked(true);
    } else {
      setError('Senha incorreta. Acesso restrito ao ambiente de testes.');
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#002B49] flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden font-sans selection:bg-[#FF6D00] selection:text-white">
      {/* Subtle decorative background glow */}
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#FF6D00]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#05385C] blur-3xl" />

      <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-7 sm:p-9">
        {/* Brand header */}
        <div className="flex flex-col items-center text-center mb-7">
          <div className="bg-[#002B49] px-5 py-3 rounded-xl shadow-md mb-5">
            <img
              src="./hoje-eu-vou-logo-white.png"
              alt="Hoje Eu Vou"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#E65100] text-xs font-semibold tracking-wide uppercase mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Ambiente em Desenvolvimento</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-[#002B49]">
            Acesso Restrito
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            Este portal está em fase de testes. Digite a senha de acesso para visualizar o conteúdo.
          </p>
        </div>

        {/* Password form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="preview-password"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              Senha de Acesso
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="preview-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Digite a senha..."
                autoFocus
                autoComplete="current-password"
                className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-[#FF6D00] focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#FF6D00] hover:bg-[#E65100] text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-orange-500/25 transition-all active:scale-[0.99]"
          >
            <span>Entrar no Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Footer attribution */}
        <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-center gap-2 text-xs text-slate-500">
          <span>Desenvolvimento</span>
          <img
            src="./respira-logo-dark.svg"
            alt="Respira Comunicação"
            className="h-4 w-auto object-contain opacity-80"
          />
        </div>
      </div>
    </div>
  );
}
