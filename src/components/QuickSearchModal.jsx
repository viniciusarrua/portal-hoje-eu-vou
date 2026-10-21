import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Calendar, MapPin, Building2, ArrowRight, Film } from 'lucide-react';
import { EVENTS } from '../data/events';
import { ADVERTISERS } from '../data/advertisers';
import { CATEGORIES } from '../data/categories';
import { MOVIES } from '../data/cinema';

export const QuickSearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredEvents = query.trim()
    ? EVENTS.filter(
        (e) =>
          e.title.toLowerCase().includes(query.toLowerCase()) ||
          e.location.toLowerCase().includes(query.toLowerCase()) ||
          e.categoryName.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const filteredAdvertisers = query.trim()
    ? ADVERTISERS.filter(
        (a) =>
          a.name.toLowerCase().includes(query.toLowerCase()) ||
          a.segment.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 3)
    : [];

  const filteredMovies = query.trim()
    ? MOVIES.filter(
        (m) =>
          m.title.toLowerCase().includes(query.toLowerCase()) ||
          m.genre.toLowerCase().includes(query.toLowerCase()) ||
          query.toLowerCase().includes('cine') ||
          query.toLowerCase().includes('filme')
      ).slice(0, 3)
    : [];

  const handleSelectEvent = (id) => {
    onClose();
    navigate(`/evento/${id}`);
  };

  const handleSelectAdvertiser = (id) => {
    onClose();
    navigate(`/anunciante/${id}`);
  };

  const handleSelectMovie = () => {
    onClose();
    navigate('/cinema');
  };

  const handleSelectCategory = (slug) => {
    onClose();
    navigate(`/categorias/${slug}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#0D6838] shrink-0 ml-1" />
          <input
            type="text"
            placeholder="Buscar por evento, show, Oktoberfest, cervejaria ou local..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-slate-900 text-sm sm:text-base font-semibold placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 rounded-md bg-slate-100 text-slate-500 text-xs font-medium border border-slate-200"
          >
            Esc
          </button>
        </div>

        {/* Content Container */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Default Categories Pills */}
          {!query && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Categorias Populares
              </span>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.slice(1, 6).map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.slug)}
                    className="px-3 py-1.5 rounded-full bg-slate-50 hover:bg-[#0D6838] hover:text-white border border-slate-200 text-slate-700 text-xs font-semibold transition-all"
                  >
                    {cat.shortName}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Advertisers Results */}
          {filteredAdvertisers.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block mb-2 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#0D6838]" />
                Estabelecimentos & Marcas Oficiais
              </span>
              <div className="space-y-2">
                {filteredAdvertisers.map((adv) => (
                  <div
                    key={adv.id}
                    onClick={() => handleSelectAdvertiser(adv.id)}
                    className="p-3 bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/80 rounded-xl cursor-pointer flex items-center justify-between gap-3 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={adv.heroImage}
                        alt={adv.name}
                        className="w-11 h-11 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 leading-snug">
                          {adv.name}
                        </h4>
                        <span className="text-xs text-slate-500">
                          {adv.segment}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs text-[#0D6838] font-bold shrink-0 flex items-center gap-1">
                      <span>Ver página</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cinema Results */}
          {filteredMovies.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block mb-2 flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-amber-600" />
                Cinema & Filmes em Cartaz ({filteredMovies.length})
              </span>
              <div className="space-y-2">
                {filteredMovies.map((movie) => (
                  <div
                    key={movie.id}
                    onClick={handleSelectMovie}
                    className="p-3 bg-slate-900 text-white rounded-xl cursor-pointer flex items-center justify-between gap-3 hover:bg-slate-800 transition-all border border-slate-800"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-10 h-14 rounded-lg object-cover"
                      />
                      <div>
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wide block">
                          {movie.genre} • {movie.duration}
                        </span>
                        <h4 className="text-sm font-bold text-white leading-snug">
                          {movie.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Em cartaz no Cine Max Shopping e Cine Santa Cruz
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-amber-400 font-bold shrink-0 flex items-center gap-1">
                      <span>Ver sessões</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Events Results */}
          {filteredEvents.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-600" />
                Eventos Encontrados ({filteredEvents.length})
              </span>
              <div className="space-y-2">
                {filteredEvents.map((event) => (
                  <div
                    key={event.id}
                    onClick={() => handleSelectEvent(event.id)}
                    className="p-3 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl cursor-pointer flex items-center justify-between gap-3 hover:border-emerald-300 transition-all"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-[#0D6838] uppercase tracking-wide block">
                        {event.categoryName}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 leading-snug">
                        {event.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {event.dateLabel} • {event.location}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Results Fallback */}
          {query.trim() && filteredEvents.length === 0 && filteredAdvertisers.length === 0 && filteredMovies.length === 0 && (
            <div className="py-12 text-center text-slate-400 space-y-1">
              <p className="text-sm font-semibold text-slate-700">Nenhum resultado para "{query}"</p>
              <p className="text-xs">Tente buscar por "cinema", "Oktoberfest", "chopp", "Heilige" ou "shows".</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 px-6 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 flex items-center justify-between">
          <span>Dica: Pressione Esc para fechar</span>
          <span className="font-semibold text-slate-600">Portal Santa Cruz do Sul</span>
        </div>
      </div>
    </div>
  );
};
