import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PODCAST_SHOW, PODCAST_EPISODES } from '../data/podcasts';
import { 
  Play, 
  Pause, 
  Headphones, 
  Volume2, 
  VolumeX,
  Clock, 
  Calendar, 
  Share2, 
  Radio, 
  Check, 
  MapPin, 
  ExternalLink,
  MessageCircle,
  Mic,
  Disc3,
  SkipBack,
  SkipForward,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const PodcastPage = () => {
  const [activeEpisode, setActiveEpisode] = useState(PODCAST_EPISODES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [copiedId, setCopiedId] = useState(null);

  const audioRef = useRef(null);

  // Time formatting helper (e.g. 125s -> "02:05")
  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds) || timeInSeconds === 0) return '00:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const togglePlay = (episode = activeEpisode) => {
    if (activeEpisode.id === episode.id) {
      if (isPlaying) {
        if (audioRef.current) audioRef.current.pause();
        setIsPlaying(false);
      } else {
        if (audioRef.current) audioRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    } else {
      setActiveEpisode(episode);
      setIsPlaying(true);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(() => {});
        }
      }, 100);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.duration) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && audioRef.current.duration) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleSpeedChange = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const newSpeed = speeds[nextIdx];
    setPlaybackSpeed(newSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = newSpeed;
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      const nextMuted = !isMuted;
      audioRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
      if (val === 0) setIsMuted(true);
      else setIsMuted(false);
    }
  };

  const handleSkipNext = () => {
    const currentIndex = PODCAST_EPISODES.findIndex(ep => ep.id === activeEpisode.id);
    const nextIndex = (currentIndex + 1) % PODCAST_EPISODES.length;
    togglePlay(PODCAST_EPISODES[nextIndex]);
  };

  const handleSkipPrev = () => {
    const currentIndex = PODCAST_EPISODES.findIndex(ep => ep.id === activeEpisode.id);
    const prevIndex = (currentIndex - 1 + PODCAST_EPISODES.length) % PODCAST_EPISODES.length;
    togglePlay(PODCAST_EPISODES[prevIndex]);
  };

  const handleShare = (episode) => {
    const url = window.location.href;
    const text = `Ouça o episódio "${episode.title}" no Podcast Hoje Eu Vou! ${url}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(episode.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const categories = [
    { id: 'todos', label: 'Todos os Episódios' },
    { id: 'shows', label: 'Shows & Oktoberfest' },
    { id: 'roteiros', label: 'Roteiros & Lazer' },
    { id: 'gastronomia', label: 'Gastronomia & Chopp' },
    { id: 'regiao', label: 'Vera Cruz & Região' }
  ];

  const filteredEpisodes = PODCAST_EPISODES.filter((ep) => {
    if (selectedCategory === 'todos') return true;
    if (selectedCategory === 'shows') return ep.category.toLowerCase().includes('oktoberfest') || ep.category.toLowerCase().includes('shows');
    if (selectedCategory === 'roteiros') return ep.category.toLowerCase().includes('roteiro');
    if (selectedCategory === 'gastronomia') return ep.category.toLowerCase().includes('gastronomia') || ep.category.toLowerCase().includes('cerveja');
    if (selectedCategory === 'regiao') return ep.city === 'Vera Cruz' || ep.category.toLowerCase().includes('ecoturismo');
    return true;
  });

  return (
    <div className="w-full bg-[#0B0F19] text-white min-h-screen py-10 selection:bg-[#FF6D00] selection:text-white pb-32">
      
      {/* Hidden Audio Player instance */}
      <audio
        ref={audioRef}
        src={activeEpisode?.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Link to="/" className="hover:text-white transition-colors">Início</Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <span className="text-[#FF6D00] font-bold">Podcast Hoje Eu Vou</span>
        </div>

        {/* 1. Podcast Masthead / Show Header */}
        <section className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle Orange Glow in Dark Studio Aesthetic */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF6D00]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Show Cover Art with Official Logo */}
            <div className="lg:col-span-4 relative aspect-square max-w-xs mx-auto lg:mx-0 w-full rounded-3xl bg-slate-950 border-2 border-slate-800 p-8 flex flex-col justify-between shadow-2xl overflow-hidden group">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-[#FF6D00] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                  Podcast
                </span>
                <Mic className="w-5 h-5 text-[#FF6D00]" />
              </div>

              {/* Official Brand Logo Centered */}
              <div className="py-6 flex items-center justify-center">
                <img
                  src="/hoje-eu-vou-logo-white.png"
                  alt="Podcast Hoje Eu Vou"
                  className="max-h-24 w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Cover Bottom: Equalizer animation & Region */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-end gap-1 h-4">
                  <span className={`w-1 bg-[#FF6D00] rounded-full transition-all ${isPlaying ? 'h-4 animate-pulse' : 'h-1.5'}`} />
                  <span className={`w-1 bg-[#FF6D00] rounded-full transition-all ${isPlaying ? 'h-3 animate-pulse delay-75' : 'h-3'}`} />
                  <span className={`w-1 bg-[#FF6D00] rounded-full transition-all ${isPlaying ? 'h-5 animate-pulse delay-150' : 'h-2'}`} />
                  <span className={`w-1 bg-[#FF6D00] rounded-full transition-all ${isPlaying ? 'h-2 animate-pulse delay-100' : 'h-4'}`} />
                </div>
                <span className="text-[11px] font-bold text-slate-300">
                  Santa Cruz • Vera Cruz
                </span>
              </div>
            </div>

            {/* Show Info */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="px-3 py-1 rounded-full bg-[#FF6D00]/20 text-[#FF6D00] border border-[#FF6D00]/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xs">
                  <Radio className="w-3.5 h-3.5 animate-pulse text-[#FF6D00]" />
                  Podcast Oficial
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700">
                  {PODCAST_SHOW.stats.episodes} Episódios Disponíveis
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-amber-300 text-xs font-semibold border border-slate-700">
                  {PODCAST_SHOW.stats.rating}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                Podcast Hoje Eu Vou<span className="text-[#FF6D00]">.</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-normal leading-relaxed">
                {PODCAST_SHOW.description}
              </p>

              <div className="pt-1 text-xs text-slate-400 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <span className="font-semibold text-slate-200">
                  {PODCAST_SHOW.host}
                </span>
              </div>

              {/* Platform Badges */}
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="text-xs text-slate-400 mr-2 font-medium">
                  Ouça também nas plataformas:
                </span>
                {PODCAST_SHOW.platforms.map((p) => (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 hover:border-[#FF6D00] border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition-all flex items-center gap-1.5"
                  >
                    <Headphones className="w-3.5 h-3.5 text-[#FF6D00]" />
                    <span>{p.name}</span>
                  </a>
                ))}
              </div>

            </div>

          </div>
        </section>

        {/* 2. Interactive Studio Player (Active Episode) */}
        <section className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6 relative overflow-hidden">
          
          {/* Active Episode Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800">
            <div className="space-y-1.5">
              <span className="text-[11px] font-extrabold text-[#FF6D00] uppercase tracking-widest flex items-center gap-1.5">
                <Disc3 className={`w-4 h-4 text-[#FF6D00] ${isPlaying ? 'animate-spin' : ''}`} />
                {isPlaying ? 'Tocando no Player Agora' : 'Pronto para Reproduzir'}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Ep. {activeEpisode.number}: {activeEpisode.title}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-0.5">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  {activeEpisode.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  {activeEpisode.duration}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-300 font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6D00]" />
                  {activeEpisode.city}
                </span>
              </div>
            </div>

            {/* Top Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleShare(activeEpisode)}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1.5"
                title="Compartilhar episódio"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedId === activeEpisode.id ? 'Link Copiado!' : 'Compartilhar'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Timeline Scrub Bar */}
          <div className="space-y-2">
            <div className="relative">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#FF6D00] focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>{formatTime(currentTime)}</span>
              <span>{duration > 0 ? formatTime(duration) : activeEpisode.duration}</span>
            </div>
          </div>

          {/* Player Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            
            {/* Speed & Volume on Left */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
              <button
                onClick={handleSpeedChange}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold text-slate-300 border border-slate-700 transition-colors"
                title="Velocidade de reprodução"
              >
                {playbackSpeed}x
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="p-1.5 text-slate-400 hover:text-white transition-colors"
                  title={isMuted ? 'Desativar mudo' : 'Silenciar'}
                >
                  {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#FF6D00]"
                />
              </div>
            </div>

            {/* Play, Prev, Next Main Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleSkipPrev}
                className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Episódio anterior"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={() => togglePlay(activeEpisode)}
                className="px-7 py-3 rounded-2xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-sm font-extrabold flex items-center gap-2 shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>Pausar</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                    <span>Tocar Episódio</span>
                  </>
                )}
              </button>

              <button
                onClick={handleSkipNext}
                className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Próximo episódio"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Guest Pill on Right */}
            <div className="hidden sm:block text-right">
              <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Convidados:</span>
              <span className="text-xs font-semibold text-slate-200">{activeEpisode.guests}</span>
            </div>

          </div>

          {/* Episode Summary & Topics */}
          <div className="pt-4 border-t border-slate-800/80 space-y-3">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
              {activeEpisode.summary}
            </p>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Tópicos Abordados:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {activeEpisode.topics.map((t, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/60 text-xs text-slate-300 flex items-start gap-2">
                    <span className="text-[#FF6D00] font-bold">✓</span>
                    <span className="leading-snug">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </section>

        {/* 3. Episodes Catalog Header & Category Filters */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-widest block mb-1">
                Arquivo Oficial
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Todos os Episódios do Podcast Hoje Eu Vou
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Histórias reais, bastidores dos maiores eventos e a vibração cultural de Santa Cruz do Sul e região.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-[#FF6D00] text-white shadow-xs'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Episode Cards Grid */}
          <div className="space-y-4">
            {filteredEpisodes.map((episode) => {
              const isCurrentPlaying = activeEpisode.id === episode.id && isPlaying;
              const isCurrentSelected = activeEpisode.id === episode.id;

              return (
                <article
                  key={episode.id}
                  className={`rounded-2xl border transition-all p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                    isCurrentSelected
                      ? 'bg-slate-900 border-[#FF6D00]/60 shadow-lg'
                      : 'bg-slate-900/60 hover:bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {/* Left: Thumbnail & Episode Number */}
                  <div className="flex items-start gap-4">
                    <div className="relative aspect-square w-20 sm:w-24 rounded-2xl overflow-hidden bg-slate-950 shrink-0 border border-slate-800">
                      <img
                        src={episode.coverImage}
                        alt={episode.title}
                        className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform"
                        loading="lazy"
                      />
                      <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md bg-slate-950/90 text-white font-mono text-[10px] font-black border border-slate-700">
                        EP {episode.number}
                      </span>
                    </div>

                    {/* Middle: Details */}
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6D00] bg-orange-950/40 px-2.5 py-0.5 rounded-md border border-orange-800/40">
                          {episode.category}
                        </span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-400 font-medium">{episode.date}</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-400 font-mono font-medium">{episode.duration}</span>
                      </div>

                      <h4 className="text-base sm:text-lg font-bold text-white leading-snug hover:text-[#FF6D00] transition-colors cursor-pointer"
                        onClick={() => togglePlay(episode)}
                      >
                        {episode.title}
                      </h4>

                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {episode.summary}
                      </p>

                      <div className="pt-1 flex items-center gap-2 text-xs text-slate-400">
                        <span className="text-slate-500 text-[11px]">Convidados:</span>
                        <strong className="text-slate-300 font-semibold">{episode.guests}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Right Actions: Play button & Share */}
                  <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
                    <button
                      onClick={() => handleShare(episode)}
                      className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors"
                      title="Compartilhar"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => togglePlay(episode)}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-xs ${
                        isCurrentPlaying
                          ? 'bg-slate-800 text-[#FF6D00] border border-[#FF6D00]'
                          : 'bg-[#FF6D00] hover:bg-[#E65100] text-white hover:scale-102'
                      }`}
                    >
                      {isCurrentPlaying ? (
                        <>
                          <Pause className="w-4 h-4 fill-current" />
                          <span>Pausar</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                          <span>Ouvir Episódio</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. Guest Call to Action: Pitch an Event / Interview */}
        <section className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-10 relative overflow-hidden">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6D00]/15 border border-[#FF6D00]/30 text-[#FF6D00] text-xs font-bold uppercase tracking-wider">
              <Mic className="w-3.5 h-3.5" />
              <span>Pauta &amp; Participação</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
              Quer contar a sua história ou divulgar seu evento no Podcast Hoje Eu Vou?
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              Nossa equipe da <strong>Agência Respira Comunicação</strong> está sempre atenta aos principais acontecimentos, produtores de shows, chefs, cervejarias e personalidades que transformam Santa Cruz do Sul, Vera Cruz e o Vale do Rio Pardo.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`https://api.whatsapp.com/send?phone=5551999999999&text=${encodeURIComponent('Olá! Gostaria de sugerir uma pauta ou participar de uma gravação do Podcast Hoje Eu Vou.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-[#FF6D00] text-white text-xs font-bold transition-colors flex items-center gap-2 border border-slate-700 hover:border-[#FF6D00] shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#FF6D00] group-hover:text-white" />
                <span>Conversar com a Pauta no WhatsApp</span>
              </a>

              <Link
                to="/anuncie"
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 transition-colors"
              >
                Cotas de Patrocínio do Podcast
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default PodcastPage;