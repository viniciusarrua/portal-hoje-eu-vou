import React from 'react';
import { Link } from 'react-router-dom';
import { useMovies } from '../context/MoviesContext';
import { Film, Play, Clock, ChevronRight, MapPin } from 'lucide-react';

export const CinemaSection = ({ onPlayVideo, title, subtitle }) => {
  const { movies } = useMovies();
  const activeMovies = movies || [];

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
              {subtitle || 'Confira os filmes em exibição na cidade com sinopses, horários das sessões, valores e classificação indicativa.'}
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
        {activeMovies.length === 0 ? (
          <div className="rounded-lg bg-[#001F35] border border-white/10 p-8 text-center space-y-2">
            <Film className="w-8 h-8 text-[#FF6D00] mx-auto opacity-80" />
            <p className="text-sm font-bold text-white">Nenhum filme em cartaz cadastrado no momento</p>
            <p className="text-xs text-slate-300">
              Os filmes aprovados pelo BOT de Pesquisa de Eventos ou cadastrados no painel aparecem automaticamente aqui.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {activeMovies.map((movie) => (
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
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{movie.time || movie.duration || 'Consulte sessões'}</span>
                    {movie.price && (
                      <>
                        <span>•</span>
                        <span className="text-amber-300 font-semibold truncate">{movie.price}</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors leading-snug line-clamp-1">
                    {movie.title}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {movie.synopsis}
                  </p>

                  {movie.location && (
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 pt-0.5">
                      <MapPin className="w-3 h-3 text-[#FF6D00] shrink-0" />
                      <span className="truncate">{movie.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Movie Card Action */}
              <div className="p-4 pt-0">
                <Link
                  to="/cinema"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#002B49] hover:bg-[#FF6D00] text-white border border-white/15 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Ver Detalhes do Filme</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        )}

      </div>
    </section>
  );
};
