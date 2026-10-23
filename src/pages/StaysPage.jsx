import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStays } from '../context/StaysContext';
import { 
  Building2, 
  Home, 
  Compass, 
  MapPin, 
  Star, 
  Search, 
  Sparkles, 
  Check, 
  ExternalLink, 
  ArrowRight,
  Filter,
  ShieldCheck,
  Calendar,
  X
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const StaysPage = () => {
  const { stays } = useStays();
  const [searchParams, setSearchParams] = useSearchParams();

  const typeParam = searchParams.get('tipo') || 'todos';
  const cityParam = searchParams.get('cidade') || 'todos';
  const queryParam = searchParams.get('q') || '';

  const [selectedType, setSelectedType] = useState(typeParam);
  const [selectedCity, setSelectedCity] = useState(cityParam);
  const [searchQuery, setSearchQuery] = useState(queryParam);

  const activeStays = stays.filter(s => s.active !== false);

  const filteredStays = activeStays.filter(stay => {
    if (selectedType !== 'todos' && stay.type !== selectedType) {
      return false;
    }

    if (selectedCity !== 'todos') {
      if (selectedCity === 'santa-cruz' && stay.city !== 'Santa Cruz do Sul') return false;
      if (selectedCity === 'vera-cruz' && stay.city !== 'Vera Cruz') return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = stay.name.toLowerCase().includes(q);
      const matchDesc = stay.description?.toLowerCase().includes(q);
      const matchNeigh = stay.neighborhood?.toLowerCase().includes(q);
      const matchAmenity = stay.amenities?.some(a => a.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchNeigh && !matchAmenity) return false;
    }

    return true;
  });

  const clearFilters = () => {
    setSelectedType('todos');
    setSelectedCity('todos');
    setSearchQuery('');
    setSearchParams({});
  };

  const hasActiveFilters = selectedType !== 'todos' || selectedCity !== 'todos' || searchQuery;

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-10 sm:py-14 text-slate-900 selection:bg-[#FF6D00] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* 1. Header Section */}
        <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-xl border border-slate-800">
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#FF6D00]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#FF6D00] text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Guia de Estadia &amp; Hospedagem</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Onde Ficar em Santa Cruz do Sul, Vera Cruz &amp; Região
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
              Hotéis tradicionais, pousadas charmosas de serra, cabanas românticas e anúncios selecionados no Airbnb. Encontre o local perfeito para curtir a Oktoberfest, shows e o turismo local.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <span className="text-xs text-slate-400">Total de opções cadastradas: <strong className="text-white">{activeStays.length} estadias verificadas</strong></span>
            </div>
          </div>
        </div>

        {/* 2. Filter & Search Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por hotel, pousada, airbnb, bairro ou comodidade (ex: piscina, café, hidro)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF6D00] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* City Selector */}
            <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto no-scrollbar">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline">Cidade:</span>
              {[
                { id: 'todos', label: 'Toda a Região' },
                { id: 'santa-cruz', label: 'Santa Cruz do Sul' },
                { id: 'vera-cruz', label: 'Vera Cruz' }
              ].map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCity(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedCity === c.id
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Type / Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 shrink-0">Tipo:</span>
            {[
              { id: 'todos', label: 'Todas as Estadias', icon: Compass },
              { id: 'hotel', label: 'Hotéis', icon: Building2 },
              { id: 'pousada', label: 'Pousadas', icon: Home },
              { id: 'airbnb', label: 'Airbnb & Lofts', icon: Sparkles },
              { id: 'cabana', label: 'Cabanas de Charme', icon: Home }
            ].map(t => {
              const Icon = t.icon;
              const isSel = selectedType === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                    isSel
                      ? 'bg-[#FF6D00] text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="ml-auto text-xs font-bold text-[#FF6D00] hover:underline shrink-0"
              >
                Limpar Filtros
              </button>
            )}
          </div>
        </div>

        {/* 3. Stays Grid */}
        {filteredStays.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
            <div className="w-16 h-16 rounded-full bg-orange-50 text-[#FF6D00] mx-auto flex items-center justify-center">
              <Home className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Nenhuma opção de estadia encontrada</h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Tente redefinir os filtros de busca ou escolher outra categoria para conferir os hotéis e pousadas da região.
            </p>
            <button
              onClick={clearFilters}
              className="px-5 py-2.5 rounded-xl bg-[#FF6D00] text-white text-xs font-bold shadow-sm"
            >
              Ver Todas as Hospedagens
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStays.map(stay => (
              <div
                key={stay.id}
                className="group bg-white rounded-2xl border border-slate-200 hover:border-[#FF6D00]/50 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Photo & Top Badges */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={stay.coverImage}
                      alt={stay.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

                    {/* Paid / Verified Badge */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                      {stay.isPaid && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#FF6D00] text-white shadow-md flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          <span>{stay.badge}</span>
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/60 text-white backdrop-blur-md">
                        {stay.typeName}
                      </span>
                    </div>

                    {/* Rating Pill */}
                    {stay.rating && (
                      <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-black/70 backdrop-blur-md text-amber-300 text-xs font-extrabold flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{stay.rating}</span>
                        <span className="text-[10px] text-white/70 font-normal">({stay.reviewsCount})</span>
                      </div>
                    )}

                    {/* Price Tag in Bottom Corner */}
                    <div className="absolute bottom-3 left-3 text-white">
                      <span className="text-xl font-extrabold text-white drop-shadow-sm">{stay.pricePerNight}</span>
                      <span className="text-[11px] text-white/80 font-normal ml-1 drop-shadow-xs">{stay.priceNote}</span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-tight">
                          <Link to={`/estadia/${stay.id}`}>
                            {stay.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-[#FF6D00] shrink-0" />
                          <span>{stay.neighborhood}, {stay.city}</span>
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {stay.tagline || stay.description}
                    </p>

                    {/* Distance Pill */}
                    {stay.distance && (
                      <div className="text-[11px] text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60 font-medium flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>{stay.distance}</span>
                      </div>
                    )}

                    {/* Amenities Tags (First 3) */}
                    {stay.amenities && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {stay.amenities.slice(0, 3).map((amenity, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold"
                          >
                            ✓ {amenity}
                          </span>
                        ))}
                        {stay.amenities.length > 3 && (
                          <span className="text-[10px] text-slate-400 self-center">
                            +{stay.amenities.length - 3} mais
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-5 pt-0 border-t border-slate-100 mt-2 flex items-center gap-2">
                  <Link
                    to={`/estadia/${stay.id}`}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold text-center transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <span>Ver Página Completa</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {stay.whatsapp && (
                    <a
                      href={`https://api.whatsapp.com/send?phone=${stay.whatsapp}&text=${encodeURIComponent(stay.whatsappMessage || `Olá! Vi o anúncio no Hoje Eu Vou e gostaria de consultar diárias para ${stay.name}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors"
                      title="Reservar ou tirar dúvidas via WhatsApp"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-700" />
                    </a>
                  )}

                  {stay.bookingUrl && (
                    <a
                      href={stay.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
                      title="Ver anúncio oficial / Airbnb / Booking"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. Host CTA / Anuncie sua Hospedagem */}
        <div className="rounded-3xl bg-gradient-to-r from-[#FF6D00] to-[#E65100] text-white p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-200 block">
              Tem um Hotel, Pousada ou Airbnb na Região?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Anuncie sua estadia para milhares de turistas
            </h2>
            <p className="text-xs sm:text-sm text-white/90">
              O Portal Hoje Eu Vou é o canal oficial de busca para quem vem curtir a Oktoberfest, shows, o autódromo e o turismo de Santa Cruz do Sul. Tenha sua página própria e receba reservas no WhatsApp sem comissões intermediárias!
            </p>
          </div>

          <Link
            to="/anuncie"
            className="px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-extrabold text-xs sm:text-sm hover:bg-slate-100 transition-all shadow-lg shrink-0 flex items-center gap-2"
          >
            <span>Anunciar Minha Estadia</span>
            <ArrowRight className="w-4 h-4 text-[#FF6D00]" />
          </Link>
        </div>

      </div>
    </div>
  );
};
