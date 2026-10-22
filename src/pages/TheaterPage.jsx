import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheater } from '../context/TheaterContext';
import { Calendar, Clock, MapPin, Ticket, ExternalLink, ArrowLeft, Megaphone, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const TheaterPage = () => {
  const { theaterShows } = useTheater();
  const [activeFilter, setActiveFilter] = useState('todos');

  const filteredShows = activeFilter === 'todos'
    ? (theaterShows || [])
    : (theaterShows || []).filter((s) => s.category?.toLowerCase().includes(activeFilter));

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-10 selection:bg-[#FF6D00] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para o Início</span>
          </Link>
          <span className="text-xs font-semibold text-slate-400">
            Teatro, Stand-Up &amp; Peças em Cartaz • Santa Cruz do Sul
          </span>
        </div>

        {/* Masthead */}
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 border border-slate-800 bg-slate-950 text-white shadow-xl">
          <div className="space-y-3 max-w-3xl relative z-10">
            <span className="text-[#FF6D00] text-xs font-extrabold uppercase tracking-widest block">
              Programação dos Palcos • Teatro Mauá &amp; UNISC
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Teatro, Comédia &amp; <span className="font-sans font-light tracking-wide text-slate-400">Peças em Cartaz</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Confira os espetáculos de humor, stand-up comedy, peças teatrais e montagens em exibição nos palcos de Santa Cruz do Sul com espaços exclusivos para patrocínio.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/anuncie"
                className="px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-orange-600 text-white text-xs font-extrabold transition-all shadow-md inline-flex items-center gap-2"
              >
                <Megaphone className="w-3.5 h-3.5" />
                <span>Patrocinar um Espetáculo</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 border-b border-slate-200 pb-4">
          <button
            onClick={() => setActiveFilter('todos')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeFilter === 'todos'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            Todos os Espetáculos ({(theaterShows || []).length})
          </button>
          <button
            onClick={() => setActiveFilter('stand-up')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeFilter === 'stand-up'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            Comédia Stand-Up
          </button>
          <button
            onClick={() => setActiveFilter('peça')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeFilter === 'peça'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            Peças Teatrais
          </button>
          <button
            onClick={() => setActiveFilter('infantil')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeFilter === 'infantil'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            Infantil &amp; Família
          </button>
        </div>

        {/* Shows Detailed List */}
        <div className="space-y-8">
          {filteredShows.map((show) => (
            <article
              key={show.id}
              className="bg-white rounded-3xl border border-slate-200 hover:border-slate-400 p-6 sm:p-8 transition-all duration-300 shadow-2xs hover:shadow-card flex flex-col lg:flex-row gap-8 items-start justify-between"
            >
              {/* Poster Column */}
              <Link
                to={`/teatro/${show.id}`}
                className="w-full lg:w-72 aspect-[16/10] lg:aspect-[3/4] rounded-2xl overflow-hidden bg-slate-900 shrink-0 relative group block"
              >
                <img src={show.poster} alt={show.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                    {show.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 rounded-md bg-white/95 text-slate-900 text-[10px] font-bold font-mono">
                    {show.rating}
                  </span>
                </div>
              </Link>

              {/* Details Column */}
              <div className="flex-1 space-y-4">
                
                {/* Espaço de Patrocínio Oficial */}
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF6D00] animate-pulse" />
                    <span className="text-xs font-extrabold text-slate-900">
                      {show.sponsor}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 bg-slate-200 px-2 py-0.5 rounded-full self-start sm:self-auto">
                    {show.sponsorTag}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-semibold text-[#FF6D00]">{show.genre}</span>
                    <span>•</span>
                    <span>Duração: {show.duration}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                    <Link to={`/teatro/${show.id}`} className="hover:text-[#FF6D00] transition-colors">
                      {show.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {show.synopsis}
                  </p>

                  <p className="text-xs text-slate-500 pt-1">
                    <strong className="text-slate-700">Elenco / Artistas:</strong> {show.cast}
                  </p>
                </div>

                {/* Logistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Data &amp; Horário</span>
                    <strong className="text-slate-900">{show.date} • {show.time}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Palco / Local</span>
                    <strong className="text-slate-900">{show.theater} ({show.address})</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Valores</span>
                    <strong className="text-emerald-700">{show.ticketPrice}</strong>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/teatro/${show.id}`}
                    className="px-5 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ver Espetáculo</span>
                  </Link>

                  <a
                    href={show.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    <span>Comprar Ingressos</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>

                  {show.whatsappSponsor && (
                    <a
                      href={`https://api.whatsapp.com/send?phone=${show.whatsappSponsor}&text=${encodeURIComponent(show.whatsappSponsorMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      title="Patrocinar este espetáculo"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 fill-current text-emerald-700" />
                      <span>Patrocinar esta Peça</span>
                    </a>
                  )}
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TheaterPage;
