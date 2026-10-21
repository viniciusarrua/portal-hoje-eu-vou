import React from 'react';
import { Link } from 'react-router-dom';
import { MOVIES } from '../data/cinema';
import { Film, Play, Clock, ExternalLink, ChevronRight, Sparkles } from 'lucide-react';

export const CinemaSection = ({ onPlayVideo, title, subtitle }) => {
  return (
    <section className="py-16 bg-[#0B0F19] text-white border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-5 border-b border-slate-800">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF6D00] animate-pulse" />
              <span className="text-[#FF6D00] text-xs font-bold uppercase tracking-widest block">
                Filmes &amp; Grandes Lançamentos
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {title ? title : <>Filmes em Cartaz <span className="font-sans font-light tracking-wide text-amber-400">esta Semana</span></>}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-normal leading-relaxed">
              {subtitle || 'Confira os filmes em exibição na cidade com sinopses, trailers oficiais, duração e classificação indicativa.'}
            </p>
          </div>

          <Link
            to="/cinema"
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-all flex items-center gap-1.5 self-start md:self-auto shrink-0 shadow-sm"
          >
            <span>Ver Ficha dos Filmes</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Movies Grid (Only movies in cartaz, with posters and trailer actions) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {MOVIES.map((movie) => (
            <article
              key={movie.id}
              className="group bg-[#0D1526] rounded-3xl overflow-hidden border border-slate-800 hover:border-amber-400/80 shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between card-shimmer"
            >
              <div>
                {/* Poster Aspect 2:3 */}
                <div className="relative aspect-[2/3] overflow-hidden bg-slate-950">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526] via-transparent to-transparent opacity-90" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/10">
                      {movie.genre}
                    </span>
                    {movie.tag && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[9px] font-extrabold uppercase tracking-wider">
                        {movie.tag}
                      </span>
                    )}
                  </div>

                  {/* Age Rating Badge */}
                  <div className="absolute top-3 right-3">
                    <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold text-white shadow-md ${
                      movie.rating === 'L' ? 'bg-emerald-500' :
                      movie.rating === '10' ? 'bg-blue-500' :
                      movie.rating === '12' ? 'bg-amber-500 text-slate-950' :
                      movie.rating === '14' ? 'bg-orange-500' :
                      movie.rating === '16' ? 'bg-red-500' : 'bg-slate-800'
                    }`}>
                      {movie.rating}
                    </span>
                  </div>

                  {/* Trailer Overlay Button */}
                  {movie.trailerYoutubeId && onPlayVideo && (
                    <button
                      onClick={() => onPlayVideo(movie.trailerYoutubeId, `Trailer: ${movie.title}`)}
                      className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-white/95 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-lg hover:bg-white hover:scale-105 transition-all"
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
