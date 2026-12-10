import React from 'react';
import { Link } from 'react-router-dom';
import { useTheater } from '../context/TheaterContext';
import { Calendar, Clock, MapPin, Ticket, ArrowRight, ExternalLink, Megaphone, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';

export const TheaterSection = ({ title, subtitle }) => {
  const { theaterShows } = useTheater();
  const shows = theaterShows || [];
  const featuredShow = shows.find((s) => s.featured) || shows[0];
  const otherShows = shows.filter((s) => s.id !== featuredShow?.id);

  return (
    <section className="py-10 sm:py-12 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 pb-4 border-b border-slate-200">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wide text-[#FF6D00] block">
              Palcos, Espetáculos e Humor
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {title ? title : 'Teatro, Comédia e Peças em Cartaz'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl font-normal leading-relaxed">
              {subtitle || 'Espetáculos teatrais, noites de stand-up comedy e montagens em cartaz no Teatro Mauá e na UNISC.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/teatro"
              className="px-4 py-2.5 rounded-lg bg-[#002B49] hover:bg-[#FF6D00] text-white text-xs font-bold transition-colors flex items-center gap-1.5 shrink-0"
            >
              <span>Ver Programação Teatral</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 1. DESTAQUE PRINCIPAL */}
        {featuredShow && (
          <div className="mb-8 rounded-lg bg-[#002B49] border border-[#05385C] overflow-hidden text-white group">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              
              {/* Poster Column (5 cols) */}
              <Link
                to={`/teatro/${featuredShow.id}`}
                className="lg:col-span-5 relative aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden bg-slate-900 block"
              >
                <img
                  src={featuredShow.poster}
                  alt={featuredShow.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002B49] via-transparent to-transparent lg:hidden" />

                <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/80 text-amber-300 text-xs font-bold font-mono">
                  {featuredShow.rating}
                </span>
              </Link>

              {/* Details Column (7 cols) */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
                
                {featuredShow.sponsor && (
                  <div className="text-xs text-slate-300 font-medium">
                    Apoio Cultural: <strong className="text-white font-semibold">{featuredShow.sponsor}</strong>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-wider">
                    <span className="text-[#FF6D00]">{featuredShow.category}</span>
                    <span>•</span>
                    <span className="text-slate-400">{featuredShow.genre}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    <Link to={`/teatro/${featuredShow.id}`} className="hover:text-[#FF6D00] transition-colors">
                      {featuredShow.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {featuredShow.synopsis}
                  </p>
                </div>

                {/* Logistics Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Data &amp; Horário</span>
                    <strong className="text-white font-semibold">{featuredShow.date} • {featuredShow.time}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Palco / Local</span>
                    <strong className="text-white font-semibold">{featuredShow.theater}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Ingressos</span>
                    <strong className="text-emerald-400 font-semibold">{featuredShow.ticketPrice}</strong>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/teatro/${featuredShow.id}`}
                    className="px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-orange-600 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg hover:scale-102 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Ver Espetáculo</span>
                  </Link>

                  <a
                    href={featuredShow.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold flex items-center gap-2 border border-slate-700 transition-all"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>Garantir Ingressos</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* 2. GRADE DE OUTRAS PEÇAS & STAND-UPS EM CARTAZ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {otherShows.map((show) => (
            <article
              key={show.id}
              className="bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between"
            >
              <div>
                {/* Poster */}
                <Link
                  to={`/teatro/${show.id}`}
                  className="relative aspect-[16/10] overflow-hidden bg-slate-900 block group"
                >
                  <img
                    src={show.poster}
                    alt={show.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 right-2.5">
                    <span className="px-2 py-0.5 rounded bg-white text-slate-900 text-[10px] font-bold font-mono">
                      {show.rating}
                    </span>
                  </div>
                </Link>

                {/* Content */}
                <div className="p-4 sm:p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="text-[#FF6D00] uppercase tracking-wide">{show.category}</span>
                    {show.sponsor && (
                      <span className="text-slate-500 truncate">Apoio: {show.sponsor}</span>
                    )}
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 hover:text-[#FF6D00] transition-colors leading-snug line-clamp-2">
                    <Link to={`/teatro/${show.id}`}>
                      {show.title}
                    </Link>
                  </h4>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {show.synopsis}
                  </p>

                  <div className="pt-2 text-xs text-slate-500 space-y-1 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{show.date} • {show.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{show.theater}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-6 pt-0 flex flex-wrap items-center gap-2">
                <Link
                  to={`/teatro/${show.id}`}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#FF6D00] hover:bg-orange-600 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1 shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ver Espetáculo</span>
                </Link>

                <a
                  href={show.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1 shadow-2xs"
                  title="Comprar Ingressos"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Ingressos</span>
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
