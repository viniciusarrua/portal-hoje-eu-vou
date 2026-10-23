import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdvertisers } from '../context/AdvertisersContext';
import { 
  Activity, 
  MapPin, 
  Clock, 
  Play, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Star, 
  Trophy, 
  Heart, 
  Dumbbell, 
  Sparkles, 
  Copy, 
  Check, 
  Tag 
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const HealthGuidePage = ({ onPlayVideo }) => {
  const { advertisers, trackWhatsAppClick } = useAdvertisers();
  const [selectedSegment, setSelectedSegment] = useState('todos');
  const [copiedCouponCode, setCopiedCouponCode] = useState(null);

  // Health and sports segments
  const segments = [
    { id: 'todos', label: 'Todos os Estabelecimentos' },
    { id: 'academia', label: 'Academias & Musculação' },
    { id: 'crossfit', label: 'Cross Training & Funcional' },
    { id: 'pilates', label: 'Pilates & Fisioterapia' },
    { id: 'clinica', label: 'Clínicas & Nutrição' },
  ];

  // Filter advertisers that belong to health, sports, gyms, wellness or show all with health priority
  const healthAdvertisers = advertisers.filter(adv => {
    const seg = (adv.segment || '').toLowerCase();
    const name = (adv.name || '').toLowerCase();
    const tag = (adv.tagline || '').toLowerCase();
    return (
      seg.includes('saúde') ||
      seg.includes('academia') ||
      seg.includes('cross') ||
      seg.includes('pilates') ||
      seg.includes('fisioterapia') ||
      seg.includes('fitness') ||
      seg.includes('bem-estar') ||
      seg.includes('spa') ||
      name.includes('fit') ||
      name.includes('cross') ||
      name.includes('vitalità') ||
      name.includes('águas claras') ||
      tag.includes('performance') ||
      tag.includes('treino')
    );
  });

  const displayList = healthAdvertisers.length > 0 ? healthAdvertisers : advertisers.slice(0, 4);

  const filteredList = selectedSegment === 'todos'
    ? displayList
    : displayList.filter(adv => {
        const text = `${adv.segment || ''} ${adv.name || ''} ${adv.tagline || ''}`.toLowerCase();
        if (selectedSegment === 'academia') return text.includes('academia') || text.includes('musculação') || text.includes('fit');
        if (selectedSegment === 'crossfit') return text.includes('cross') || text.includes('box') || text.includes('funcional');
        if (selectedSegment === 'pilates') return text.includes('pilates') || text.includes('fisioterapia') || text.includes('postural');
        if (selectedSegment === 'clinica') return text.includes('clínica') || text.includes('nutrição') || text.includes('spa') || text.includes('saúde');
        return true;
      });

  const handleCopyCoupon = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCouponCode(code);
    setTimeout(() => setCopiedCouponCode(null), 3000);
  };

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-12 text-slate-900 selection:bg-[#FF6D00] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* 1. Page Header */}
        <div className="border-b border-slate-200 pb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-black text-emerald-700 uppercase tracking-widest">
              Hoje Eu Vou • Guia de Saúde, Academias &amp; Performance
            </span>
            <span className="text-xs text-slate-400 font-medium">
              • Santa Cruz do Sul, Vera Cruz &amp; Região
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Saúde, Academias &amp; Bem-Estar
          </h1>
          
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed font-normal">
            Encontre as melhores academias de musculação, boxes de cross training, estúdios de pilates e clínicas de fisioterapia esportiva da nossa cidade. Conheça a estrutura através de <strong>tours em vídeo</strong>, usufrua de <strong>cupons e vantagens exclusivas</strong> e fale diretamente no WhatsApp dos responsáveis.
          </p>

          {/* Quick link to Sports & Running events in Agenda */}
          <div className="pt-2">
            <Link
              to="/agenda?cat=esportes"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 text-[#FF6D00] border border-orange-500/30 text-xs font-bold transition-all"
            >
              <Trophy className="w-4 h-4 text-[#FF6D00]" />
              <span>Ver Próximas Corridas de Rua, Maratonas e Provas Esportivas na Agenda</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 2. Filter Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {segments.map((seg) => {
            const isSelected = selectedSegment === seg.id;
            return (
              <button
                key={seg.id}
                onClick={() => setSelectedSegment(seg.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 shadow-2xs'
                }`}
              >
                {seg.label}
              </button>
            );
          })}
        </div>

        {/* 3. Advertisers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredList.map((adv) => {
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${adv.whatsapp}&text=${encodeURIComponent(adv.whatsappMessage || `Olá! Encontrei a ${adv.name} no Portal Hoje Eu Vou e gostaria de mais informações.`)}`;
            const directUrl = `${window.location.origin}/${adv.slug || adv.id}`;

            return (
              <div
                key={adv.id}
                className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-subtle hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Photo & Video Cover */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={adv.heroImage}
                      alt={adv.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        <span>{adv.badge || 'Saúde & Bem-Estar'}</span>
                      </span>
                    </div>

                    {/* Video preview trigger */}
                    {adv.internalVideo && (
                      <button
                        onClick={() => onPlayVideo && onPlayVideo(adv.internalVideo.videoId, adv.internalVideo.title)}
                        className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 text-xs font-bold flex items-center gap-1.5 shadow-md hover:bg-white transition-all hover:scale-105 cursor-pointer"
                        title="Assistir tour em vídeo da academia"
                      >
                        <Play className="w-3.5 h-3.5 fill-current text-[#FF6D00]" />
                        <span>Tour em Vídeo</span>
                      </button>
                    )}

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider block">
                        {adv.segment}
                      </span>
                      <h3 className="text-xl font-black text-white leading-tight drop-shadow-md">
                        {adv.name}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-sm font-semibold text-slate-800 leading-snug">
                      {adv.tagline}
                    </p>

                    <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                      {adv.about}
                    </p>

                    {/* Quick Meta */}
                    <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="truncate">{adv.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="truncate">{adv.hours}</span>
                      </div>
                    </div>

                    {/* Highlights bullet points */}
                    {Array.isArray(adv.highlights) && adv.highlights.length > 0 && (
                      <div className="pt-2 border-t border-slate-100 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                          Diferenciais da Estrutura:
                        </span>
                        <div className="space-y-1">
                          {adv.highlights.slice(0, 3).map((h, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span className="truncate">{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* VIP Coupon Preview */}
                    {adv.coupon && adv.coupon.active && (
                      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border border-orange-200/80 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-xs font-black text-orange-900">
                            <Tag className="w-3.5 h-3.5 text-[#FF6D00]" />
                            <span>Vantagem Hoje Eu Vou:</span>
                          </div>
                          <span className="text-[10px] font-mono font-black text-[#FF6D00] bg-white px-2 py-0.5 rounded border border-orange-300">
                            {adv.coupon.code}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-orange-950">
                          {adv.coupon.discount}
                        </p>
                      </div>
                    )}

                    {/* Direct Slug Pill */}
                    <div className="pt-1 flex items-center justify-between text-xs text-slate-400 font-mono text-[11px]">
                      <span>Link direto:</span>
                      <span className="text-[#FF6D00] font-bold">hjeuvou.com.br/{adv.slug || adv.id}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/${adv.slug || adv.id}`}
                    className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <span>Ver Apresentação Completa</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick && trackWhatsAppClick(adv.id)}
                    className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current" />
                    <span>Falar no WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. Bottom Callout for Sports Events */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-[#FF6D00] text-xs font-black uppercase tracking-wider">
              <Trophy className="w-4 h-4" />
              <span>Calendário Esportivo de Santa Cruz do Sul</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Pronto para colocar o tênis e correr?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Descubra as provas de 5k, 10k, Meia Maratona, rústicas noturnas e encontros de ciclismo na nossa agenda de esportes oficial com vídeo convites dos atletas!
            </p>
          </div>

          <Link
            to="/agenda?cat=esportes"
            className="px-6 py-3.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-black shadow-lg transition-all hover:scale-105 active:scale-95 whitespace-nowrap flex items-center gap-2"
          >
            <span>Ver Corridas na Agenda</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};
