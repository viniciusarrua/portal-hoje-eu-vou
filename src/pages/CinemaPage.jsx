import React from 'react';
import { Link } from 'react-router-dom';
import { useMovies } from '../context/MoviesContext';
import { Film, Play, Clock, ExternalLink, ArrowLeft, ShieldCheck, Popcorn, Sparkles } from 'lucide-react';

export const CinemaPage = ({ onPlayVideo }) => {
  const { movies } = useMovies();
  const activeMovies = movies || [];
  return (
    <div className="w-full bg-[#0B0F19] text-white min-h-screen py-10 selection:bg-[#FF6D00] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para o Início</span>
          </Link>
          <span className="text-xs font-semibold text-slate-500">
            Cinema • Santa Cruz do Sul - RS
          </span>
        </div>

        {/* Hero Masthead */}
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 border border-slate-800 bg-[#111827] shadow-xl">
          <div className="space-y-3 max-w-3xl relative z-10">
            <span className="text-[#FF6D00] text-xs font-bold uppercase tracking-widest block">
              Programação Semanal • Filmes em Cartaz
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Filmes em Cartaz em <span className="text-amber-400 font-sans font-light tracking-wide">Santa Cruz do Sul</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Confira os filmes atualmente em cartaz na cidade. Encontre sinopses, trailers oficiais, direção, elenco, classificação indicativa e duração das obras em exibição.
            </p>
          </div>
        </div>

        {/* Total Movies Count Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400 font-medium">
          <span className="font-bold text-white uppercase tracking-wider">
            Filmes Atualmente em Exibição
          </span>
          <span>{activeMovies.length} títulos em cartaz</span>
        </div>

        {/* Movies Detailed List (Only the movies in cartaz) */}
        <div className="space-y-8">
          {activeMovies.length === 0 ? (
            <div className="rounded-xl bg-[#111827] border border-slate-800 p-10 text-center space-y-2">
              <p className="text-base font-bold text-white">Nenhum filme em cartaz cadastrado no momento</p>
              <p className="text-xs text-slate-400">Os filmes publicados pelo BOT de Pesquisa de Eventos aparecem automaticamente aqui e na Home.</p>
            </div>
          ) : activeMovies.map((movie) => (
            <article
              key={movie.id}
              className="group rounded-3xl bg-[#111827] border border-slate-800 hover:border-[#FF6D00] p-6 sm:p-8 transition-all duration-300 shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Poster (3 cols) */}
                <div className="lg:col-span-3 relative aspect-[2/3] rounded-2xl overflow-hidden bg-slate-950 shadow-xl">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  
                  <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${movie.ratingColor || 'bg-amber-400 text-slate-950'}`}>
                      {movie.rating}
                    </span>
                  </div>

                  {movie.trailerYoutubeId && onPlayVideo && (
                    <button
                      onClick={() => onPlayVideo(movie.trailerYoutubeId, `Trailer Oficial: ${movie.title}`)}
                      className="absolute bottom-3 left-3 right-3 py-2 rounded-xl bg-white/95 hover:bg-white text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg transition-transform"
                    >
                      <Play className="w-3.5 h-3.5 fill-current text-[#FF6D00]" />
                      <span>Ver Trailer Oficial</span>
                    </button>
                  )}
                </div>

                {/* Movie Info (9 cols) */}
                <div className="lg:col-span-9 space-y-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-orange-500/20 text-[#FF6D00] text-xs font-bold uppercase tracking-wider border border-orange-500/30">
                        {movie.badge || 'Em Cartaz'}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#FF6D00]" />
                        <span>Duração: {movie.duration}</span>
                      </span>
                      <span className="text-xs text-slate-700">•</span>
                      <span className="text-xs text-slate-200 font-semibold">{movie.genre}</span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                      {movie.title}
                    </h2>
                    {movie.originalTitle && (
                      <p className="text-xs text-slate-400 font-medium">
                        Título original: {movie.originalTitle}
                      </p>
                    )}
                  </div>

                  <div className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal space-y-2">
                    <p>{movie.synopsis}</p>
                    <div className="pt-1 text-xs text-slate-400 space-y-1">
                      <p><strong className="text-white">Direção:</strong> {movie.director}</p>
                      <p><strong className="text-white">Elenco:</strong> {movie.cast}</p>
                    </div>
                  </div>

                  {/* Salas e Horários das Sessões */}
                  {Array.isArray(movie.cinemas) && movie.cinemas.length > 0 && (
                    <div className="pt-4 border-t border-slate-800 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Popcorn className="w-3.5 h-3.5 text-[#FF6D00]" />
                        <span>Salas &amp; Horários em Santa Cruz do Sul</span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {movie.cinemas.map((c, cIdx) => (
                          <div key={cIdx} className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between gap-2.5">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-white">{c.cinemaName}</span>
                                <span className="text-[10px] text-[#FF6D00] font-mono font-bold bg-orange-500/10 px-2 py-0.5 rounded-md border border-orange-500/20">{c.room}</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5 mt-2">
                                {c.sessions?.map((s, sIdx) => (
                                  <span key={sIdx} className="px-2 py-1 rounded-lg bg-slate-800/90 text-[11px] font-mono font-semibold text-slate-200 border border-slate-700 flex items-center gap-1" title={`${s.format} • ${s.price}`}>
                                    <Clock className="w-3 h-3 text-[#FF6D00]" />
                                    <span>{s.time}</span>
                                    <span className="text-[9px] text-slate-400">({s.format})</span>
                                  </span>
                                ))}
                              </div>
                            </div>
                            {c.bookingUrl && (
                              <a
                                href={c.bookingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] font-bold text-[#FF6D00] hover:text-amber-300 flex items-center gap-1 self-end transition-colors"
                              >
                                <span>Ver ingressos no cinema</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Informações de Exibição */}
                  <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 text-amber-300">
                      <Film className="w-4 h-4 text-amber-400" />
                      <span className="font-semibold">Título em cartaz na programação semanal</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-[11px] font-medium border border-slate-750">
                        {movie.ratingColor ? `Classificação: ${movie.rating}` : `Faixa: ${movie.rating}`}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-emerald-950/60 text-emerald-300 text-[11px] font-semibold border border-emerald-500/30">
                        Sessões Disponíveis
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Useful Guidelines Notice */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Meia-Entrada Garantida</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Direito a 50% de desconto para estudantes com carteirinha regular, idosos (60+), pessoas com deficiência e doadores regulares de sangue mediante comprovante.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Popcorn className="w-4 h-4" />
              <span>Bomboniere & Pipocas</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Pipoca artesanal doce e salgada, manteiga especial, refrigerantes e guloseimas disponíveis nas bilheterias dos shoppings.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Atualização Semanal Respira</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              A programação de estreias e alterações de horários é atualizada semanalmente diretamente com as gerências dos cinemas locais.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
