import React, { useState } from 'react';
import { usePodcast } from '../context/PodcastContext';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  X, 
  Maximize2, 
  Minimize2, 
  ChevronDown,
  ChevronUp,
  ListMusic,
  Check,
  Tv, 
  Headphones, 
  Radio
} from 'lucide-react';

export const PodcastGlobalPlayer = () => {
  const [showEpisodeSelector, setShowEpisodeSelector] = useState(false);
  const {
    currentEpisode,
    episodes,
    playEpisode,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    playbackRate,
    isPlayerVisible,
    setIsPlayerVisible,
    isPlayerExpanded,
    togglePlay,
    seekTo,
    skipTime,
    playNext,
    playPrev,
    setVolumeLevel,
    toggleMute,
    changeSpeed,
    closePlayer,
    togglePlayerExpanded,
    openVideoModal,
    formatTime
  } = usePodcast();

  if (!currentEpisode) return null;

  if (!isPlayerVisible) {
    return (
      <aside 
        aria-label="Player de Podcast Minimizado" 
        className="fixed bottom-4 right-4 z-40 animate-fade-in pointer-events-auto select-none"
      >
        <div className="flex items-center gap-2 p-1.5 pr-2.5 rounded-full bg-slate-950/95 hover:bg-slate-900 text-white border border-slate-800 hover:border-[#FF6D00]/50 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:scale-102 group">
          {/* Quick Round Play/Pause Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay(currentEpisode, false);
            }}
            className="w-9 h-9 rounded-full bg-[#FF6D00] hover:bg-[#E65100] text-white flex items-center justify-center shadow-md transition-all hover:scale-105 shrink-0 cursor-pointer"
            title={isPlaying ? "Pausar podcast" : "Tocar podcast"}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          {/* Episode Info / Click to Expand */}
          <button
            type="button"
            onClick={() => setIsPlayerVisible(true)}
            className="text-left min-w-0 max-w-[130px] sm:max-w-[200px] cursor-pointer"
            title="Clique para expandir player completo"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6D00] flex items-center gap-1">
                <Radio className="w-3 h-3 text-[#FF6D00] animate-pulse" />
                Podcast
              </span>
              {isPlaying && (
                <span className="flex items-end gap-0.5 h-2">
                  <span className="w-0.5 bg-[#FF6D00] h-2 animate-pulse" />
                  <span className="w-0.5 bg-[#FF6D00] h-1.5 animate-pulse delay-75" />
                  <span className="w-0.5 bg-[#FF6D00] h-2.5 animate-pulse delay-150" />
                </span>
              )}
            </div>
            <span className="text-xs font-bold text-slate-100 block truncate group-hover:text-white transition-colors">
              {currentEpisode.title}
            </span>
          </button>

          {/* Quick Episode List Button */}
          <button
            type="button"
            onClick={() => {
              setIsPlayerVisible(true);
              setShowEpisodeSelector(true);
            }}
            className="p-1.5 rounded-full text-slate-400 hover:text-[#FF6D00] hover:bg-slate-800 transition-colors cursor-pointer"
            title="Escolher outro episódio da lista"
          >
            <ListMusic className="w-3.5 h-3.5" />
          </button>

          {/* Expand Button */}
          <button
            type="button"
            onClick={() => setIsPlayerVisible(true)}
            className="p-1 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Expandir player completo"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>
    );
  }

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out pointer-events-auto">
      
      {/* Expanded Controls & Details Drawer (Opens on click) */}
      {isPlayerExpanded && (
        <div className="bg-[#001F35] border-t border-white/15 p-4 sm:p-5 shadow-2xl">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Left Cover + Details */}
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-slate-950 shrink-0 border border-white/15">
                <img
                  src={currentEpisode.coverImage}
                  alt={currentEpisode.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="font-mono font-bold text-[#FF6D00]">EP {currentEpisode.number}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-300 font-medium">{currentEpisode.category}</span>
                </div>
                <h4 className="text-sm font-bold text-white truncate max-w-md sm:max-w-xl">
                  {currentEpisode.title}
                </h4>
                <p className="text-xs text-slate-300 truncate max-w-sm sm:max-w-lg">
                  {currentEpisode.guests ? `Com: ${currentEpisode.guests}` : currentEpisode.summary}
                </p>
              </div>
            </div>

            {/* Extra Controls: -15s / +15s / Speed / Volume / Videocast / Spotify */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => skipTime(-15)}
                className="px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                title="Voltar 15 segundos"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>15s</span>
              </button>

              <button
                onClick={() => skipTime(15)}
                className="px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                title="Avançar 15 segundos"
              >
                <span>15s</span>
                <RotateCw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={changeSpeed}
                className="px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-xs font-mono font-bold text-slate-200 cursor-pointer"
                title="Velocidade de reprodução"
              >
                {playbackRate}x
              </button>

              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10">
                <button
                  onClick={toggleMute}
                  className="text-slate-300 hover:text-white cursor-pointer"
                  title={isMuted ? 'Ativar som' : 'Silenciar'}
                >
                  {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolumeLevel(parseFloat(e.target.value))}
                  className="w-16 h-1 bg-slate-700 rounded appearance-none cursor-pointer accent-[#FF6D00]"
                />
              </div>

              {(currentEpisode.youtubeUrl || currentEpisode.videoUrl || currentEpisode.mediaType === 'video' || (currentEpisode.audioUrl && currentEpisode.audioUrl.endsWith('.mp4'))) && (
                <button
                  onClick={() => openVideoModal(currentEpisode)}
                  className="px-3 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5" />
                  <span>Videocast</span>
                </button>
              )}

              {currentEpisode.spotifyUrl && (
                <a
                  href={currentEpisode.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Headphones className="w-3.5 h-3.5" />
                  <span>Spotify</span>
                </a>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Episode Selector Drawer / Popover */}
      {showEpisodeSelector && (
        <div className="bg-slate-900/98 backdrop-blur-2xl border-t border-slate-800 p-4 sm:p-5 shadow-2xl max-h-[380px] overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <ListMusic className="w-4 h-4 text-[#FF6D00]" />
                <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                  Selecionar Episódio do Podcast
                </span>
                <span className="text-xs text-slate-400">({episodes?.length || 0} episódios)</span>
              </div>
              <button
                onClick={() => setShowEpisodeSelector(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title="Fechar lista de episódios"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {episodes?.map((ep) => {
                const isCurrent = currentEpisode?.id === ep.id;
                const isThisPlaying = isCurrent && isPlaying;
                return (
                  <button
                    key={ep.id}
                    onClick={() => {
                      playEpisode(ep, true);
                      setShowEpisodeSelector(false);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer group ${
                      isCurrent
                        ? 'bg-[#FF6D00]/15 border-[#FF6D00] text-white shadow-md'
                        : 'bg-slate-950/60 hover:bg-slate-850 border-slate-800/80 text-slate-300 hover:text-white'
                    }`}
                  >
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-900 border border-slate-700 shrink-0">
                      <img src={ep.coverImage} alt={ep.title} className="w-full h-full object-cover" />
                      <div className={`absolute inset-0 flex items-center justify-center ${isCurrent ? 'bg-black/50' : 'bg-black/20 group-hover:bg-black/40'}`}>
                        {isThisPlaying ? (
                          <div className="flex items-end gap-0.5 h-3">
                            <span className="w-0.5 bg-[#FF6D00] h-3 animate-pulse" />
                            <span className="w-0.5 bg-[#FF6D00] h-2 animate-pulse delay-75" />
                            <span className="w-0.5 bg-[#FF6D00] h-3.5 animate-pulse delay-150" />
                          </div>
                        ) : (
                          <Play className={`w-3.5 h-3.5 fill-current ${isCurrent ? 'text-[#FF6D00]' : 'text-white'}`} />
                        )}
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                        <span className="font-mono font-bold text-[#FF6D00]">EP {ep.number}</span>
                        <span>•</span>
                        <span>{ep.duration}</span>
                        {isCurrent && <span className="text-emerald-400 font-bold ml-auto flex items-center gap-0.5"><Check className="w-3 h-3" /> Tocando</span>}
                      </div>
                      <h5 className="text-xs font-bold text-white truncate mt-0.5 leading-snug group-hover:text-amber-300 transition-colors">
                        {ep.title}
                      </h5>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Simplified Persistent Bottom Bar */}
      <div className="bg-[#002B49] border-t border-white/15 text-white px-3 sm:px-6 py-2 shadow-xl relative">
        
        {/* Clean Progress Line */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/10">
          <div
            className="h-full bg-[#FF6D00] transition-all"
            style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-5">
          
          {/* 1. Left Compact Episode Info (Click to expand details) */}
          <button
            type="button"
            onClick={togglePlayerExpanded}
            className="flex items-center gap-2.5 min-w-0 max-w-[180px] sm:max-w-xs text-left shrink-0 cursor-pointer group"
            title="Clique para expandir controles e detalhes"
          >
            <img
              src={currentEpisode.coverImage}
              alt={currentEpisode.title}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-md object-cover border border-white/15 shrink-0"
            />
            <div className="min-w-0">
              <span className="text-[10px] font-mono font-bold text-[#FF6D00] block leading-none mb-0.5">
                EP {currentEpisode.number}
              </span>
              <h4 className="text-xs font-bold text-white truncate group-hover:text-amber-300 transition-colors leading-tight">
                {currentEpisode.title}
              </h4>
            </div>
          </button>

          {/* 2. Middle Essential Controls & Timeline */}
          <div className="flex-1 max-w-lg flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={playPrev}
                className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors hidden sm:block cursor-pointer"
                title="Episódio anterior"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => togglePlay(currentEpisode)}
                className="w-8 h-8 rounded-full bg-[#FF6D00] hover:bg-[#E65100] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                title={isPlaying ? 'Pausar' : 'Tocar'}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>

              <button
                onClick={playNext}
                className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors hidden sm:block cursor-pointer"
                title="Próximo episódio"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-300 hidden sm:inline shrink-0">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={(e) => seekTo(parseFloat(e.target.value))}
                className="w-full h-1 bg-white/20 rounded appearance-none cursor-pointer accent-[#FF6D00] focus:outline-none"
              />
              <span className="text-[10px] font-mono text-slate-300 hidden sm:inline shrink-0">
                {duration > 0 ? formatTime(duration) : currentEpisode.duration}
              </span>
            </div>
          </div>

          {/* 3. Right Essential Actions (Expand on click) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setShowEpisodeSelector(!showEpisodeSelector)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                showEpisodeSelector
                  ? 'bg-[#FF6D00] text-white'
                  : 'bg-white/10 hover:bg-white/15 text-slate-200'
              }`}
              title="Lista de episódios"
            >
              <ListMusic className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Episódios</span>
            </button>

            <button
              onClick={togglePlayerExpanded}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                isPlayerExpanded
                  ? 'bg-white/20 text-white'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              title={isPlayerExpanded ? 'Recolher controles extras' : 'Expandir controles (velocidade, volume, +15s)'}
            >
              {isPlayerExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsPlayerVisible(false)}
              className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Minimizar para o canto"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};
