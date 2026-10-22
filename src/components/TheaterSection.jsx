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
    <section className="py-16 sm:py-20 bg-white border-y border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-5 border-b border-slate-200">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF6D00] animate-pulse" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6D00]">
                Palcos, Espetáculos &amp; Humor
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {title ? title : <>Teatro, Comédia &amp; <span className="font-sans font-light tracking-wide text-slate-600">Peças em Cartaz</span></>}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl font-normal leading-relaxed">
              {subtitle || 'Espetáculos teatrais, noites de stand-up comedy e montagens em cartaz no Teatro Mauá e na UNISC com espaço para patrocínio e incentivo cultural.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/teatro"
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-extrabold transition-all shadow-2xs flex items-center gap-1.5 shrink-0"
            >
              <span>Ver Toda Programação Teatral</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 1. DESTAQUE PRINCIPAL DO QUE ESTÁ EM CARTAZ (COM ESPAÇO DE PATROCÍNIO) */}
        {featuredShow && (
          <div className="mb-12 rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl text-white relative group">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              
              {/* Poster Column (5 cols) */}
              <Link
                to={`/teatro/${featuredShow.id}`}
                className="lg:col-span-5 relative aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden bg-slate-900 block"
              >
                <img
                  src={featuredShow.poster}
                  alt={featuredShow.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent lg:hidden" />
                
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FF6D00] text-white text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                  ★ {featuredShow.badge}
                </span>

                <span className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-amber-300 text-xs font-bold font-mono">
                  {featuredShow.rating}
                </span>
              </Link>

              {/* Details Column (7 cols) */}
              <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
                
                {/* Espaço de Patrocínio Oficial de Destaque */}
                <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span className="text-xs font-extrabold text-amber-300 uppercase tracking-wide">
                      {featuredShow.sponsor}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 bg-black/40 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
                    {featuredShow.sponsorTag}
                  </span>
                </div>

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

                  {featuredShow.whatsappSponsor && (
                    <a
                      href={`https://api.whatsapp.com/send?phone=${featuredShow.whatsappSponsor}&text=${encodeURIComponent(featuredShow.whatsappSponsorMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold flex items-center gap-2 transition-colors"
                      title="Quero patrocinar esta peça"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 fill-current text-emerald-400" />
                      <span>Seja Patrocinador da Peça</span>
                    </a>
                  )}
                </div>

              </div>

            </div>
          </div>
        )}

        {/* 2. GRADE DE OUTRAS PEÇAS & STAND-UPS EM CARTAZ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {otherShows.map((show) => (
            <article
              key={show.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xs hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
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
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                      {show.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 rounded-md bg-white/95 text-slate-900 text-[10px] font-bold font-mono">
                      {show.rating}
                    </span>
                  </div>
                </Link>

                {/* Content */}
                <div className="p-6 space-y-3">
                  
                  {/* Espaço de Patrocínio do Card */}
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-800 font-bold flex items-center justify-between">
                    <span className="truncate">{show.sponsor}</span>
                    <span className="text-[9px] uppercase px-1.5 py-0.5 bg-slate-200 rounded text-slate-900 shrink-0 ml-1">
                      {show.sponsorTag}
                    </span>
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

                {show.whatsappSponsor && (
                  <a
                    href={`https://api.whatsapp.com/send?phone=${show.whatsappSponsor}&text=${encodeURIComponent(show.whatsappSponsorMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors shadow-2xs"
                    title="Patrocinar este espetáculo"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-700" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* 3. CHAMADA PARA PATROCÍNIO CULTURAL */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="px-3 py-1 rounded-full bg-[#FF6D00]/20 text-[#FF6D00] border border-[#FF6D00]/30 text-[10px] font-extrabold uppercase tracking-wider inline-block">
              Incentivo &amp; Marketing Cultural
            </span>
            <h4 className="text-xl sm:text-2xl font-bold text-white">
              Sua empresa associada às grandes comédias e espetáculos da região
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-normal">
              Apoie as produções teatrais e comédias stand-up no Teatro Mauá e UNISC com visibilidade em telão, ingressos de cortesia e inserções no Hoje Eu Vou.
            </p>
          </div>

          <Link
            to="/anuncie"
            className="px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-orange-600 text-white text-xs sm:text-sm font-extrabold transition-all shadow-md hover:scale-105 shrink-0"
          >
            Quero Patrocinar Espetáculos
          </Link>
        </div>

      </div>
    </section>
  );
};
