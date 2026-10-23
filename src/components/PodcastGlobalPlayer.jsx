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
  ListMusic,
  Check,
  Tv, 
  Headphones, 
  Sparkles,
  ExternalLink,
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
      
      {/* Expanded Studio Drawer View */}
      {isPlayerExpanded && (
        <div className="bg-slate-900/98 backdrop-blur-2xl border-t border-slate-800 p-4 sm:p-6 shadow-2xl">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Left Cover + Full Details */}
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-slate-950 shrink-0 border border-slate-700 shadow-xl">
                <img
                  src={currentEpisode.coverImage}
                  alt={currentEpisode.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono font-bold text-[#FF6D00]">
                  EP {currentEpisode.number}
                </span>
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-[#FF6D00]/20 text-[#FF6D00] text-[10px] font-bold uppercase tracking-wider border border-[#FF6D00]/30">
                    {currentEpisode.category}
                  </span>
                  <span className="text-[11px] text-slate-400">• {currentEpisode.city}</span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white truncate max-w-md sm:max-w-xl">
                  {currentEpisode.title}
                </h4>
                <p className="text-xs text-slate-400 truncate max-w-sm sm:max-w-lg">
                  {currentEpisode.guests ? `Com: ${currentEpisode.guests}` : currentEpisode.summary}
                </p>
              </div>
            </div>

            {/* Quick Actions in Expanded View */}
            <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
              {(currentEpisode.youtubeUrl || currentEpisode.videoUrl || currentEpisode.mediaType === 'video' || (currentEpisode.audioUrl && currentEpisode.audioUrl.endsWith('.mp4'))) && (
                <button
                  onClick={() => openVideoModal(currentEpisode)}
                  className="px-4 py-2 rounded-xl bg-red-600/90 hover:bg-red-600 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md hover:scale-105"
                  title="Assistir gravação do episódio em vídeo (MP4 / YouTube)"
                >
                  <Tv className="w-4 h-4" />
                  <span>Assistir Videocast</span>
                </button>
              )}

              {currentEpisode.spotifyUrl && (
                <a
                  href={currentEpisode.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-600 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md hover:scale-105"
                >
                  <Headphones className="w-3.5 h-3.5" />
                  <span>Spotify</span>
                </a>
              )}

              <button
                onClick={togglePlayerExpanded}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors"
                title="Minimizar player"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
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

      {/* Main Persistent Bottom Bar */}
      <div className="bg-slate-950/95 backdrop-blur-2xl border-t border-slate-800 text-white px-3 sm:px-6 py-2.5 sm:py-3 shadow-2xl relative">
        
        {/* Subtle Top Glowing Line / Track */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-slate-800 cursor-pointer group">
          <div
            className="h-full bg-gradient-to-r from-[#FF5500] via-[#FF6D00] to-[#FFA000] relative group-hover:h-1.5 transition-all shadow-[0_0_8px_rgba(255,109,0,0.8)]"
            style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-6">
          
          {/* 1. Left Episode Info */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 max-w-[280px] sm:max-w-xs md:max-w-sm shrink-0">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-slate-900 border border-slate-700/80 shrink-0">
              <img
                src={currentEpisode.coverImage}
                alt={currentEpisode.title}
                className="w-full h-full object-cover"
              />
              {isPlaying && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="flex items-end gap-0.5 h-3">
                    <span className="w-0.5 bg-[#FF6D00] h-3 animate-pulse" />
                    <span className="w-0.5 bg-[#FF6D00] h-2 animate-pulse delay-75" />
                    <span className="w-0.5 bg-[#FF6D00] h-3.5 animate-pulse delay-150" />
                  </div>
                </div>
              )}
            </div>

            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono font-extrabold text-[#FF6D00] uppercase tracking-wider">
                  EP {currentEpisode.number}
                </span>
                <span className="text-[10px] text-slate-500">•</span>
                <span className="text-[10px] text-slate-400 font-medium truncate">
                  {currentEpisode.category}
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-white truncate leading-tight">
                {currentEpisode.title}
              </h4>
              <p className="text-[10px] text-slate-400 truncate hidden sm:block">
                {currentEpisode.guests}
              </p>
            </div>
          </div>

          {/* 2. Middle Controls & Timeline */}
          <div className="flex-1 max-w-xl flex flex-col items-center gap-1">
            
            {/* Buttons Row */}
            <div className="flex items-center gap-1.5 sm:gap-3">
              
              <button
                onClick={playPrev}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Episódio anterior"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={() => skipTime(-15)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#FF6D00] hover:bg-slate-800 transition-colors flex items-center text-[10px] font-mono font-bold"
                title="Voltar 15 segundos"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-0.5" />
                <span>15s</span>
              </button>

              <button
                onClick={() => togglePlay(currentEpisode)}
                className="p-2 sm:px-4 sm:py-2 rounded-full sm:rounded-xl bg-gradient-to-r from-[#FF5500] to-[#FF6D00] hover:from-[#E65100] hover:to-[#FF5500] text-white shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5"
                title={isPlaying ? 'Pausar episódio' : 'Tocar episódio'}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
                <span className="text-xs font-extrabold hidden md:inline">
                  {isPlaying ? 'Pausar' : 'Tocar'}
                </span>
              </button>

              <button
                onClick={() => skipTime(15)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#FF6D00] hover:bg-slate-800 transition-colors flex items-center text-[10px] font-mono font-bold"
                title="Avançar 15 segundos"
              >
                <span>15s</span>
                <RotateCw className="w-3.5 h-3.5 ml-0.5" />
              </button>

              <button
                onClick={playNext}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Próximo episódio"
              >
                <SkipForward className="w-4 h-4" />
              </button>

            </div>

            {/* Timeline Slider with Timers */}
            <div className="w-full flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-400 w-9 text-right shrink-0">
                {formatTime(currentTime)}
              </span>

              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={(e) => seekTo(parseFloat(e.target.value))}
                className="flex-1 h-1 sm:h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#FF6D00] focus:outline-none"
              />

              <span className="text-[10px] font-mono text-slate-400 w-9 text-left shrink-0">
                {duration > 0 ? formatTime(duration) : currentEpisode.duration}
              </span>
            </div>

          </div>

          {/* 3. Right Controls: Speed, Volume, Videocast, Close */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Episode Selector Button */}
            <button
              onClick={() => setShowEpisodeSelector(!showEpisodeSelector)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                showEpisodeSelector
                  ? 'bg-[#FF6D00] text-white border-[#FF6D00] shadow-md'
                  : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-750'
              }`}
              title="Ver e selecionar episódios do podcast"
            >
              <ListMusic className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Episódios</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/20 font-mono">
                {episodes?.length || 5}
              </span>
            </button>

            {/* Videocast Button (if YouTube or MP4 available) */}
            {(currentEpisode.youtubeUrl || currentEpisode.videoUrl || currentEpisode.mediaType === 'video' || (currentEpisode.audioUrl && currentEpisode.audioUrl.endsWith('.mp4'))) && (
              <button
                onClick={() => openVideoModal(currentEpisode)}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/40 text-red-400 hover:text-red-300 border border-red-500/30 text-xs font-bold transition-all shadow-xs"
                title="Assistir em vídeo (MP4 / YouTube)"
              >
                <Tv className="w-3.5 h-3.5" />
                <span>Videocast</span>
              </button>
            )}

            {/* Playback Speed */}
            <button
              onClick={changeSpeed}
              className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] sm:text-xs font-mono font-bold text-slate-300 border border-slate-700 transition-colors"
              title="Velocidade"
            >
              {playbackRate}x
            </button>

            {/* Volume Control */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                onClick={toggleMute}
                className="p-1 text-slate-400 hover:text-white transition-colors"
                title={isMuted ? 'Ativar som' : 'Silenciar'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolumeLevel(parseFloat(e.target.value))}
                className="w-16 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#FF6D00]"
              />
            </div>

            {/* Expand / Minimize Drawer */}
            <button
              onClick={togglePlayerExpanded}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title={isPlayerExpanded ? 'Recolher estúdio' : 'Expandir estúdio'}
            >
              {isPlayerExpanded ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            {/* Minimize to Floating Pill */}
            <button
              onClick={() => setIsPlayerVisible(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1 cursor-pointer"
              title="Minimizar player para o canto da tela"
            >
              <ChevronDown className="w-4 h-4" />
              <span className="text-[10px] hidden xl:inline text-slate-400 font-medium">Minimizar</span>
            </button>

            {/* Close Button */}
            <button
              onClick={closePlayer}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              title="Parar e fechar player"
            >
              <X className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>

    </div>
  );
};
