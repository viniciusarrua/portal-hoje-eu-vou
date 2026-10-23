import React, { useState } from 'react';
import { useTouristSpots } from '../context/TouristSpotsContext';
import { MapPin, Clock, ExternalLink, Sparkles, Compass, Bike, Sun, Utensils, Store, Trees, CheckCircle2 } from 'lucide-react';

export const TouristGuidePage = () => {
  const { touristSpots } = useTouristSpots();
  const [selectedCity, setSelectedCity] = useState('todos');

  const filteredSpots = (touristSpots || []).filter(spot => {
    if (selectedCity === 'todos') return true;
    if (selectedCity === 'santa-cruz') return spot.city === 'Santa Cruz do Sul';
    if (selectedCity === 'vera-cruz') return spot.city === 'Vera Cruz';
    return true;
  });

  const featuredSpot = (touristSpots || []).find(s => s.id === 'lago-dourado') || (touristSpots && touristSpots[0]);

  const santaCruzCount = (touristSpots || []).filter(s => s.city === 'Santa Cruz do Sul').length;
  const veraCruzCount = (touristSpots || []).filter(s => s.city === 'Vera Cruz').length;

  return (
    <div className="w-full bg-[#FAF7F2] min-h-screen py-12 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="border-b border-[#ECE3D5] pb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6D00] animate-pulse" />
            <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-widest">
              Pontos Turísticos &amp; Patrimônio Regional
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-950 tracking-tight leading-tight">
            Pontos Turísticos: Santa Cruz, Lago Dourado &amp; Vera Cruz
          </h1>
          <p className="text-base sm:text-lg text-stone-600 mt-2 max-w-3xl font-normal leading-relaxed">
            Descubra os principais pontos turísticos da nossa região: o Lago Dourado com sua pista de 6 km ao pôr do sol, a monumental Catedral São João Batista, o Parque da Gruta, o Túnel Verde e as belezas naturais de Vera Cruz.
          </p>

          {/* Regional City Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-6">
            <button
              onClick={() => setSelectedCity('todos')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCity === 'todos'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Todos os Pontos Turísticos ({(touristSpots || []).length})
            </button>
            <button
              onClick={() => setSelectedCity('santa-cruz')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCity === 'santa-cruz'
                  ? 'bg-[#FF6D00] text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>Santa Cruz do Sul</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/10">{santaCruzCount}</span>
            </button>
            <button
              onClick={() => setSelectedCity('vera-cruz')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCity === 'vera-cruz'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>Vera Cruz &amp; Natureza</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/10">{veraCruzCount}</span>
            </button>
          </div>
        </div>

        {/* Featured Spotlight: Lago Dourado (se 'todos' ou 'santa-cruz') */}
        {(selectedCity === 'todos' || selectedCity === 'santa-cruz') && featuredSpot && (
          <div className="rounded-3xl bg-gradient-to-br from-[#0B1528] to-[#162746] text-white p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <Sun className="w-3.5 h-3.5 fill-current text-amber-600" />
                    Ponto Turístico em Destaque
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-medium border border-white/15">
                    Entrada e Estacionamento Gratuitos
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  Lago Dourado: complexo turístico, pista de 6 km e pôr do sol
                </h2>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                  {featuredSpot.description}
                </p>

                {/* Highlights Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {featuredSpot.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200 bg-white/10 px-3 py-2 rounded-xl backdrop-blur-xs">
                      <span className="text-amber-400 font-bold">✓</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{featuredSpot.address}</span>
                  </div>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent('Lago Dourado, Santa Cruz do Sul')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold transition-colors"
                  >
                    <span>Abrir Rota no Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                <img
                  src={featuredSpot.image}
                  alt="Lago Dourado Santa Cruz do Sul"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-xs text-white bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
                  <p className="font-semibold text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Dica Hoje Eu Vou:</span>
                  </p>
                  <p className="text-[11px] text-slate-200 mt-0.5">{featuredSpot.routeTip}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tourist Spots Grid */}
        <div className="space-y-8">
          <div className="flex items-center justify-between pb-2 border-b border-stone-200">
            <h3 className="text-lg font-bold text-stone-900">
              Todos os Pontos Turísticos ({filteredSpots.length})
            </h3>
            <span className="text-xs text-stone-500">Santa Cruz do Sul &amp; Vera Cruz - RS</span>
          </div>

          {filteredSpots.map((spot) => (
            <div
              key={spot.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#ECE3D5] shadow-xs hover:shadow-md transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-slate-100">
                <img
                  src={spot.image}
                  alt={spot.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                  <span className="px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-semibold shadow-xs">
                    {spot.admission}
                  </span>
                  {spot.city && (
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      spot.city === 'Vera Cruz'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-slate-900 text-white shadow-xs'
                    }`}>
                      {spot.city}
                    </span>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wide block">
                    {spot.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                    {spot.title}
                  </h3>
                  <p className="font-sans font-light tracking-wide text-xs sm:text-sm text-amber-800">
                    “{spot.tagline}”
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1 font-normal">
                    {spot.description}
                  </p>

                  {spot.highlights && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {spot.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-medium"
                        >
                          ✓ {h}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Informação sobre Estabelecimentos no Local */}
                  <div className={`mt-3 p-3 rounded-2xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    spot.hasEstablishments
                      ? 'bg-amber-50/80 border-amber-200 text-amber-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}>
                    <div className="flex items-center gap-2">
                      {spot.hasEstablishments ? (
                        <Utensils className="w-4 h-4 text-[#FF6D00] shrink-0" />
                      ) : (
                        <Trees className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      <div>
                        <strong className="font-bold">
                          {spot.hasEstablishments ? 'Possui estabelecimentos no local:' : 'Área de contemplação:'}
                        </strong>{' '}
                        <span>{spot.establishmentsNote || (spot.hasEstablishments ? 'Restaurantes, quiosques ou atrações disponíveis.' : 'Lugar para contemplação natural sem comércio fixo.')}</span>
                      </div>
                    </div>
                    {spot.hasEstablishments ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-200/80 text-amber-900 text-[10px] font-extrabold uppercase tracking-wide self-start sm:self-auto shrink-0">
                        Comércio Ativo
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold uppercase tracking-wide self-start sm:self-auto shrink-0">
                        Natureza &amp; Paz
                      </span>
                    )}
                  </div>

                  {/* Amenities Tags */}
                  {Array.isArray(spot.amenities) && spot.amenities.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mr-1">Estrutura:</span>
                      {spot.amenities.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[11px] font-medium border border-stone-200/70"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  {spot.routeTip && (
                    <div className="mt-3 p-3 rounded-xl bg-orange-50 border border-orange-200 text-xs text-orange-950 font-medium">
                      <strong className="text-[#FF5500]">Dica de Roteiro:</strong> {spot.routeTip}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{spot.address}</span>
                  </div>

                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(spot.title + ', ' + spot.city)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold self-start sm:self-auto"
                  >
                    <span>Como chegar no Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
