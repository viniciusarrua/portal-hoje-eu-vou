import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdvertisers } from '../context/AdvertisersContext';
import { 
  Building2, 
  MapPin, 
  Clock, 
  Play, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Star,
  Plus
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const AdvertisersDirectoryPage = ({ onPlayVideo }) => {
  const { advertisers, trackWhatsAppClick } = useAdvertisers();
  const [selectedSegment, setSelectedSegment] = useState('todos');

  const segments = [
    { id: 'todos', label: 'Todos os Parceiros' },
    { id: 'cervejaria', label: 'Cervejarias & Pubs' },
    { id: 'gastronomia', label: 'Gastronomia & Restaurantes' },
    { id: 'hospedagem', label: 'Hotéis & Spa' },
    { id: 'servicos', label: 'Fomento & Serviços' },
  ];

  const filteredAdvertisers = selectedSegment === 'todos'
    ? advertisers
    : advertisers.filter(adv => {
        const seg = (adv.segment || '').toLowerCase();
        if (selectedSegment === 'cervejaria') return seg.includes('cervejaria') || seg.includes('biergarten') || seg.includes('pub');
        if (selectedSegment === 'gastronomia') return seg.includes('gastronomia') || seg.includes('restaurante') || seg.includes('café');
        if (selectedSegment === 'hospedagem') return seg.includes('hospedagem') || seg.includes('hotel') || seg.includes('spa');
        if (selectedSegment === 'servicos') return seg.includes('financeira') || seg.includes('cooperativa') || seg.includes('serviços');
        return true;
      });

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-12 text-slate-900 selection:bg-[#FF6D00] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* 1. Header */}
        <div className="border-b border-slate-200 pb-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#FF6D00]" />
            <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-widest">
              Guia Oficial de Parceiros & Anunciantes
            </span>
            <span className="text-xs text-slate-400 font-medium">
              • Curadoria Agência Respira Comunicação
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
            Estabelecimentos de Santa Cruz do Sul
          </h1>
          
          <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-3xl leading-relaxed font-normal">
            Conheça os melhores pubs artesanais, hotéis, restaurantes germânicos e serviços da cidade. Cada estabelecimento conta com apresentação completa, <strong>tour em vídeo interno</strong> e <strong>atendimento direto via WhatsApp</strong>.
          </p>
        </div>

        {/* 2. Filter Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {segments.map((seg) => {
            const isSelected = selectedSegment === seg.id;
            return (
              <button
                key={seg.id}
                onClick={() => setSelectedSegment(seg.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-[#FF6D00] text-white shadow-sm'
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
          {filteredAdvertisers.map((advertiser) => {
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${advertiser.whatsapp}&text=${encodeURIComponent(advertiser.whatsappMessage)}`;

            return (
              <article
                key={advertiser.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-2xs hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  {/* Image & Video Badge Header */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                    <img
                      src={advertiser.heroImage}
                      alt={advertiser.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Badge Top Left */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold tracking-wide">
                        {advertiser.badge}
                      </span>
                    </div>

                    {/* Internal Video Badge Top Right */}
                    {advertiser.internalVideo && (
                      <button
                        onClick={() => onPlayVideo && onPlayVideo(advertiser.internalVideo.videoId, advertiser.internalVideo.title)}
                        className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-semibold flex items-center gap-1.5 shadow-md hover:bg-emerald-50 transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current text-emerald-600" />
                        <span>Ver Vídeo Interno</span>
                      </button>
                    )}

                    {/* Price Range Badge Bottom Right */}
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-xs font-medium">
                      {advertiser.priceRange}
                    </span>
                  </div>

                  {/* Body Content with Overlapping Client Logo */}
                  <div className="p-6 sm:p-7 space-y-3.5 relative">
                    {/* Floating Client Logo Badge */}
                    <div className="flex items-end justify-between -mt-16 mb-2">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white p-2 shadow-lg border-2 border-slate-100 flex items-center justify-center shrink-0">
                        {advertiser.logo ? (
                          <img
                            src={advertiser.logo}
                            alt={`Logotipo oficial de ${advertiser.name}`}
                            className="w-full h-full object-contain rounded-xl"
                          />
                        ) : (
                          <Building2 className="w-10 h-10 text-slate-400" />
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-1 pb-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Página Verificada</span>
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          Respira Comunicação
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wide">
                        {advertiser.segment}
                      </span>
                      <span className="text-xs text-slate-400">
                        Santa Cruz do Sul
                      </span>
                    </div>

                    <Link to={`/anunciante/${advertiser.id}`}>
                      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-tight">
                        {advertiser.name}
                      </h2>
                    </Link>

                    <p className="font-sans font-light tracking-wide text-xs sm:text-sm text-amber-800">
                      “{advertiser.tagline}”
                    </p>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 font-normal">
                      {advertiser.about}
                    </p>

                    {/* Specialties / Highlights Badges */}
                    {advertiser.specialties && (
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {advertiser.specialties.slice(0, 2).map((spec, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-medium"
                          >
                            {spec.name}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Address & Hours */}
                    <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{advertiser.address}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span className="truncate">{advertiser.hours}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Dual Action Bar */}
                <div className="p-6 pt-0 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                  {/* WhatsApp Direct Button - Sleek & Refined */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-700 shrink-0" />
                    <span>Chamar no WhatsApp</span>
                  </a>

                  {/* Detail Page Link */}
                  <Link
                    to={`/anunciante/${advertiser.id}`}
                    className="py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-emerald-700 text-white text-xs font-semibold tracking-wide transition-all shadow-sm flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Ver Apresentação</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4. Refined Commercial Call to Action for Local Businesses */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white shadow-xl space-y-4 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <span className="px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider rounded-full inline-block">
              Mídia & Parcerias Comerciais 2026
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Deseja seu estabelecimento com página dedicada e vídeo?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
              Faça como a Cervejaria Heilige, o Hotel Águas Claras e o Sicredi. Garanta uma página exclusiva com tour em vídeo, links para seu WhatsApp e tráfego qualificado gerido pela <strong>Agência Respira Comunicação</strong>.
            </p>
            <div className="pt-2">
              <Link
                to="/anuncie"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold tracking-wide transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>Conhecer o Mídia Kit & Formatos</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
