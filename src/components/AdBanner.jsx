import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Award, ShieldCheck, Sparkles, Megaphone, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';

// 1. Super Billboard Topo (Fixed or banner ribbon)
export const TopBillboardAd = ({ ad }) => {
  if (!ad || ad.active === false) return null;

  const whatsappUrl = ad.whatsapp 
    ? `https://api.whatsapp.com/send?phone=${ad.whatsapp}&text=${encodeURIComponent(ad.whatsappMessage || 'Olá! Vi o destaque master no Portal Hoje Eu Vou.')}`
    : null;

  return (
    <aside aria-label="Espaço de Patrocínio Master" className="w-full bg-[#0B0F19] text-white border-b border-slate-800 py-2.5 px-4 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-full bg-[#FF6D00] text-white font-extrabold uppercase tracking-wider text-[10px] shadow-xs flex items-center gap-1">
            <Megaphone className="w-3 h-3" />
            Patrocínio Master
          </span>
          <span className="font-bold text-white text-xs">
            {ad.sponsor}:
          </span>
          <span className="font-sans font-light tracking-wide text-slate-300 hidden sm:inline text-xs">
            “{ad.title}”
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/60 hover:bg-emerald-800 text-emerald-300 font-semibold text-xs border border-emerald-500/30 transition-colors"
              title="Falar no WhatsApp"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-current text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          )}

          {ad.internalUrl ? (
            <Link
              to={ad.internalUrl}
              className="px-3.5 py-1 rounded-full bg-slate-800 hover:bg-[#FF6D00] text-white font-bold text-xs inline-flex items-center gap-1 transition-all shadow-xs"
            >
              <span>{ad.ctaText}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          ) : (
            <a
              href={ad.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1 rounded-full bg-slate-800 hover:bg-[#FF6D00] text-white font-bold text-xs inline-flex items-center gap-1 transition-all shadow-xs"
            >
              <span>{ad.ctaText}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </aside>
  );
};

// 2. In-Feed Native Ad (DESTAQUE PATROCINADO INTEGRADO E ELEGANTE)
export const InFeedNativeAd = ({ ad }) => {
  if (!ad || ad.active === false) return null;

  const whatsappUrl = ad.whatsapp 
    ? `https://api.whatsapp.com/send?phone=${ad.whatsapp}&text=${encodeURIComponent(ad.whatsappMessage || 'Olá! Vi o anúncio no Portal Hoje Eu Vou.')}`
    : null;

  return (
    <article className="bg-white border border-slate-200 hover:border-slate-400 rounded-3xl overflow-hidden shadow-2xs hover:shadow-card transition-all duration-300 hover:-translate-y-1 p-5 flex flex-col justify-between relative group">
      <div>
        {/* Curated Sponsor Header */}
        <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2.5">
          <span className="px-2.5 py-1 rounded-full bg-slate-900 text-white text-[10px] font-extrabold tracking-wider uppercase shadow-xs flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6D00]" />
            Destaque Patrocinado
          </span>
          <span className="text-[11px] font-bold text-slate-700 truncate max-w-[150px]">
            {ad.sponsor}
          </span>
        </div>

        {/* Media Preview */}
        {ad.internalUrl ? (
          <Link to={ad.internalUrl} className="block aspect-[16/10] w-full rounded-2xl overflow-hidden mb-3 bg-slate-900 relative group/img shadow-2xs">
            <img
              src={ad.image}
              alt={ad.title}
              className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700 ease-out"
            />
            <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/95 text-slate-950 text-[11px] font-extrabold shadow-md flex items-center gap-1">
              <span>Conhecer</span>
              <ArrowRight className="w-3 h-3 text-[#FF6D00]" />
            </span>
          </Link>
        ) : (
          <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden mb-3 bg-slate-900 relative shadow-2xs">
            <img
              src={ad.image}
              alt={ad.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
        )}

        {/* Category & Title */}
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF6D00] block mb-1">
          {ad.category}
        </span>

        {ad.internalUrl ? (
          <Link to={ad.internalUrl} className="block">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-1.5 hover:text-[#FF6D00] transition-colors line-clamp-2">
              {ad.title}
            </h3>
          </Link>
        ) : (
          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-1.5 line-clamp-2">
            {ad.title}
          </h3>
        )}

        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {ad.description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
          ✓ Publicidade Oficial
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors shadow-2xs flex items-center justify-center shrink-0"
              title="Reservar ou falar no WhatsApp"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-current text-emerald-700" />
            </a>
          )}

          {ad.internalUrl ? (
            <Link
              to={ad.internalUrl}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold flex items-center gap-1 shadow-sm shrink-0 transition-colors"
            >
              <span>{ad.ctaText || 'Acessar'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <a
              href={ad.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold flex items-center gap-1 shadow-sm shrink-0 transition-colors"
            >
              <span>{ad.ctaText || 'Acessar'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

// 3. CAIXA DE PUBLICIDADE (Box Ad Modular)
export const AdBoxCard = ({ ad }) => {
  if (!ad || ad.active === false) return null;

  const whatsappUrl = ad.whatsapp 
    ? `https://api.whatsapp.com/send?phone=${ad.whatsapp}&text=${encodeURIComponent(ad.whatsappMessage || 'Olá! Vi o anúncio na caixa de publicidade do Portal Hoje Eu Vou.')}`
    : null;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 hover:border-slate-400 overflow-hidden shadow-2xs hover:shadow-card transition-all duration-300 flex flex-col justify-between p-5 space-y-4 relative group">
      <div>
        {/* Header Tag */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6D00]" />
            {ad.badge || 'Publicidade'}
          </span>
          <span className="text-[11px] font-bold text-slate-700 truncate max-w-[130px]">
            {ad.sponsor}
          </span>
        </div>

        {/* Image banner */}
        {ad.image && (
          <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden mt-3 bg-slate-100 relative group-hover:scale-102 transition-transform">
            <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Content */}
        <div className="mt-3 space-y-1.5">
          {ad.category && (
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF6D00] block">
              {ad.category}
            </span>
          )}
          <h4 className="text-base font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-snug">
            {ad.title}
          </h4>
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {ad.description}
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors shadow-2xs flex items-center justify-center shrink-0"
            title="Falar no WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-700" />
          </a>
        )}

        {ad.ctaUrl?.startsWith('/') ? (
          <Link
            to={ad.ctaUrl}
            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span>{ad.ctaText || 'Saiba Mais'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ) : (
          <a
            href={ad.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span>{ad.ctaText || 'Saiba Mais'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
};

// 4. BANNER HORIZONTAL MID-PAGE (Faixa de Publicidade Entre Seções)
export const MiddlePageBanner = ({ ad }) => {
  if (!ad || ad.active === false) return null;

  return (
    <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl relative z-10 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="px-3 py-0.5 rounded-full bg-[#FF6D00] text-white text-[10px] font-extrabold uppercase tracking-wider">
              {ad.badge || 'Espaço Publicitário'}
            </span>
            <span className="text-xs text-slate-300 font-semibold">
              {ad.sponsor}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
            {ad.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
            {ad.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 relative z-10">
          <a
            href={ad.ctaUrl || '/anuncie'}
            target={ad.ctaUrl?.startsWith('/') ? '_self' : '_blank'}
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-orange-600 text-white text-xs sm:text-sm font-extrabold transition-all shadow-md hover:scale-105 flex items-center gap-2"
          >
            <span>{ad.ctaText || 'Conhecer Mais'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

// 5. SIDEBAR AD BOX
export const SidebarAdBox = ({ ad }) => {
  if (!ad || ad.active === false) return null;

  const whatsappUrl = ad.whatsapp 
    ? `https://api.whatsapp.com/send?phone=${ad.whatsapp}&text=${encodeURIComponent(ad.whatsappMessage || 'Olá! Vi o anúncio no Portal Hoje Eu Vou.')}`
    : null;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-2xs space-y-3">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
        <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-extrabold uppercase flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6D00]" />
          {ad.badge || 'Publicidade'}
        </span>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Patrocinado</span>
      </div>

      <div>
        <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-wide block">
          {ad.sponsor}
        </span>
        <h4 className="text-base font-bold text-slate-900 mt-1 leading-snug hover:text-[#FF6D00] transition-colors">
          {ad.title}
        </h4>
        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-3">
          {ad.description}
        </p>
      </div>

      <div className="flex items-center gap-2 pt-1">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors shadow-2xs"
            title="Chamar no WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-700" />
          </a>
        )}

        <a
          href={ad.ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1 shadow-2xs"
        >
          <span>{ad.ctaText || 'Ver Mais'}</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
