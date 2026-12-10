import React from 'react';
import { Link } from 'react-router-dom';
import { MOVIES } from '../data/cinema';
import { Film, Play, Clock, ExternalLink, ChevronRight, Sparkles } from 'lucide-react';

export const CinemaSection = ({ onPlayVideo, title, subtitle }) => {
  return (
    <section className="py-10 sm:py-12 bg-[#002B49] text-white border-t border-[#05385C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 pb-4 border-b border-white/15">
          <div className="space-y-1">
            <span className="text-[#FF6D00] text-xs font-bold uppercase tracking-wide block">
              Filmes e Lançamentos
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              {title ? title : 'Filmes em Cartaz esta Semana'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl font-normal leading-relaxed">
              {subtitle || 'Confira os filmes em exibição na cidade com sinopses, trailers oficiais, duração e classificação indicativa.'}
            </p>
          </div>

          <Link
            to="/cinema"
            className="px-4 py-2 rounded-lg bg-[#001F35] hover:bg-[#FF6D00] border border-white/15 text-white text-xs font-bold transition-colors flex items-center gap-1.5 self-start md:self-auto shrink-0"
          >
            <span>Ver Ficha dos Filmes</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOVIES.map((movie) => (
            <article
              key={movie.id}
              className="group bg-[#001F35] rounded-lg overflow-hidden border border-white/10 hover:border-[#FF6D00] transition-colors flex flex-col justify-between"
            >
              <div>
                {/* Poster Aspect 2:3 */}
                <div className="relative aspect-[2/3] overflow-hidden bg-slate-950">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001F35] via-transparent to-transparent opacity-80" />

                  {/* Age Rating Badge */}
                  <div className="absolute top-3 right-3">
                    <span className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold text-white shadow-sm ${
                      movie.rating === 'L' ? 'bg-emerald-600' :
                      movie.rating === '10' ? 'bg-blue-600' :
                      movie.rating === '12' ? 'bg-amber-500 text-slate-950' :
                      movie.rating === '14' ? 'bg-orange-500' :
                      movie.rating === '16' ? 'bg-red-600' : 'bg-slate-800'
                    }`}>
                      {movie.rating}
                    </span>
                  </div>

                  {/* Trailer Overlay Button */}
                  {movie.trailerYoutubeId && onPlayVideo && (
                    <button
                      onClick={() => onPlayVideo(movie.trailerYoutubeId, `Trailer: ${movie.title}`)}
                      className="absolute bottom-3 right-3 px-3 py-1.5 rounded-md bg-white text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-md hover:bg-slate-100 transition-colors"
                      title="Assistir Trailer Oficial"
                    >
                      <Play className="w-3.5 h-3.5 fill-current text-[#FF6D00]" />
                      <span>Trailer</span>
                    </button>
                  )}
                </div>

                {/* Movie Meta Content */}
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{movie.duration}</span>
                    <span>•</span>
                    <span className="truncate">{movie.director}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors leading-snug line-clamp-1">
                    {movie.title}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {movie.synopsis}
                  </p>
                </div>
              </div>

              {/* Movie Card Action */}
              <div className="p-4 pt-0">
                <Link
                  to="/cinema"
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900/90 hover:bg-amber-400 hover:text-slate-950 text-slate-200 border border-slate-800 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span>Ver Detalhes do Filme</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
