import React from 'react';
import { useBranding } from '../context/BrandingContext';
import { BrandLogo } from './BrandLogo';
import { Check, X, Globe, Layers, ArrowRight } from 'lucide-react';

export const BrandSelectorModal = () => {
  const { allBrands, activeBrandId, setBrand, isBrandModalOpen, setIsBrandModalOpen } = useBranding();

  if (!isBrandModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200">
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-slate-200 bg-white flex items-center justify-between">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-emerald-600" />
              Direção de Arte & Identidade Visual
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Escolha a Identidade do Portal
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl font-normal">
              Desenvolvemos 3 propostas inspiradas em portais culturais de prestígio. Clique para alternar instantaneamente em todo o site.
            </p>
          </div>
          <button
            onClick={() => setIsBrandModalOpen(false)}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Options List */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-4">
          {allBrands.map((brand) => {
            const isSelected = brand.id === activeBrandId;
            return (
              <div
                key={brand.id}
                onClick={() => setBrand(brand.id)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer relative bg-white ${
                  isSelected
                    ? 'border-emerald-600 ring-2 ring-emerald-500/30 shadow-md'
                    : 'border-slate-200/90 hover:border-slate-300 hover:shadow-subtle'
                }`}
              >
                {/* Active Stamp */}
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                  <span className="text-xs text-slate-400 font-medium">
                    Domínio sugerido: <strong className="text-slate-700">{brand.domain}</strong>
                  </span>
                  {isSelected ? (
                    <span className="px-3 py-1 rounded-full bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1 shadow-xs">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" /> Marca Ativa
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-700 hover:underline">
                      Selecionar esta opção →
                    </span>
                  )}
                </div>

                <div className="py-2">
                  <BrandLogo brandId={brand.id} variant="compact" />
                </div>

                <p className="text-xs text-slate-600 mt-3 leading-relaxed font-normal">
                  {brand.rationale}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Criado pela equipe de design da <strong>Agência Respira</strong></span>
          <button
            onClick={() => setIsBrandModalOpen(false)}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
          >
            Concluir Escolha
          </button>
        </div>
      </div>
    </div>
  );
};
