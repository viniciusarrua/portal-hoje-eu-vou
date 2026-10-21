import React from 'react';
import { Link } from 'react-router-dom';
import { GASTRONOMY_PLACES } from '../data/gastronomy';
import { ADVERTISERS } from '../data/advertisers';
import { Star, MapPin, Phone, ArrowRight, Play, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const GastronomyGuidePage = () => {
  return (
    <div className="w-full bg-[#FAF7F2] min-h-screen py-12 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="border-b border-[#ECE3D5] pb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-xs font-bold text-amber-800 uppercase tracking-widest">
              Guia de Sabores & Biergarten
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-950 tracking-tight leading-tight">
            Onde comer e beber em Santa Cruz do Sul
          </h1>
          <p className="font-sans font-light tracking-wide text-base sm:text-lg text-stone-600 mt-2 max-w-2xl">
            Cervejarias artesanais premiadas, restaurantes de comida colonial típica e hospedagens selecionadas com páginas exclusivas, vídeos internos e WhatsApp direto.
          </p>
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GASTRONOMY_PLACES.map((place) => {
            const adv = ADVERTISERS.find(a => a.id === place.id);
            const whatsappNum = adv?.whatsapp || '5551999154422';
            const whatsappMsg = adv?.whatsappMessage || `Olá! Vi o ${place.name} no Portal de Eventos de Santa Cruz e gostaria de informações e reservas.`;
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNum}&text=${encodeURIComponent(whatsappMsg)}`;

            return (
              <div
                key={place.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#ECE3D5] shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 bg-white/95 backdrop-blur-md rounded-full text-xs font-semibold text-slate-800 shadow-xs">
                      {place.badge}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 bg-white/95 backdrop-blur-md border border-slate-200 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1 shadow-xs">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                      <span>{place.rating}</span>
                      <span className="text-slate-400 font-normal text-[10px]">({place.reviews})</span>
                    </span>

                    {adv?.internalVideo && (
                      <Link
                        to={`/anunciante/${place.id}`}
                        className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-slate-900/80 hover:bg-slate-950 text-white text-xs font-semibold flex items-center gap-1 shadow-md backdrop-blur-md"
                      >
                        <Play className="w-3 h-3 fill-current text-emerald-400" />
                        <span>Vídeo Tour Disponível</span>
                      </Link>
                    )}
                  </div>

                  <div className="p-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wide">
                        {place.category}
                      </span>
                      <span className="text-xs font-bold text-slate-500">{place.priceRange}</span>
                    </div>

                    <Link to={`/anunciante/${place.id}`}>
                      <h3 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                        {place.name}
                      </h3>
                    </Link>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal pt-0.5">
                      <strong>Especialidade:</strong> {place.specialty}
                    </p>

                    <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{place.address}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{place.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-700 shrink-0" />
                    <span>Fazer Reserva no WhatsApp</span>
                  </a>

                  <Link
                    to={`/anunciante/${place.id}`}
                    className="py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-emerald-700 text-white text-xs font-semibold tracking-wide transition-all shadow-xs flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Ver Apresentação</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(place.name + ', ' + place.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors flex items-center justify-center"
                    title="Abrir no Google Maps"
                  >
                    <MapPin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
