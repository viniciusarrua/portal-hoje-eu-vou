import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useBanners } from '../context/BannersContext';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  MapPin,
  Calendar,
  ExternalLink,
  Award
} from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';
import { getYouTubeId, getYouTubeEmbedUrl, getYouTubeStartTime } from '../utils/youtube';

export const HERO_SLIDES = [
  {
    id: 'cidade-cultura',
    type: 'editorial',
    mediaType: 'video',
    category: 'VIVER BEM & EXPERIÊNCIAS',
    title: 'O lado autêntico e vibrante de',
    titleAccent: 'Santa Cruz do Sul e região.',
    subtitle: 'Fique por dentro dos melhores eventos, experiências gastronômicas e acontecimentos da cidade. Se tem rolê imperdível, você encontra aqui: Hoje Eu Vou.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sun-rays-through-the-trees-of-a-green-forest-41539-large.mp4',
    poster: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1600&auto=format&fit=crop',
    tagCity: 'Santa Cruz do Sul • Vera Cruz • Região',
    badge: 'GUIA OFICIAL DE EXPERIÊNCIAS',
    primaryCta: {
      text: 'Explorar Agenda de Shows',
      url: '/agenda',
      isInternal: true
    },
    secondaryCta: {
      text: 'Pontos Turísticos',
      url: '/pontos-turisticos',
      isInternal: true
    },
    sponsorTag: null
  },
  {
    id: 'lago-dourado-roteiro',
    type: 'editorial',
    mediaType: 'video',
    category: 'PONTOS TURÍSTICOS & NATUREZA',
    title: 'Lago Dourado: 6 km de pista, ciclovia e',
    titleAccent: 'o pôr do sol mais espetacular da região',
    subtitle: 'O complexo de lazer favorito das famílias de Santa Cruz, Vera Cruz e região. Caminhadas, pedaladas, patins e a clássica roda de chimarrão ao reflexo das águas.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-reflection-of-trees-in-a-lake-at-sunset-42990-large.mp4',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop',
    tagCity: 'Santa Cruz do Sul • Vera Cruz • Região',
    badge: 'ENTRADA FRANCA',
    primaryCta: {
      text: 'Conhecer o Lago Dourado',
      url: '/pontos-turisticos',
      isInternal: true
    },
    secondaryCta: {
      text: 'Circuito Esportivo',
      url: '/agenda',
      isInternal: true
    },
    sponsorTag: null
  },
  {
    id: 'oktoberfest-2026',
    type: 'event',
    mediaType: 'video',
    category: 'TRADIÇÃO GERMÂNICA',
    title: '39ª Oktoberfest: 12 dias de celebração e',
    titleAccent: 'grandes shows nacionais',
    subtitle: 'A maior festa alemã do Rio Grande do Sul transforma Santa Cruz. Desfiles típicos, danças folclóricas, 40 estilos de chopp artesanal e os maiores nomes da música na arena principal.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cheering-crowd-at-a-concert-4024-large.mp4',
    poster: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1600&auto=format&fit=crop',
    tagCity: 'Parque da Oktoberfest',
    badge: 'DE 08 A 19 DE OUTUBRO',
    primaryCta: {
      text: 'Programação da Festa',
      url: '/evento/oktoberfest-santa-cruz',
      isInternal: true
    },
    secondaryCta: {
      text: 'Assistir Teaser Oficial',
      action: 'videoTeaser',
      videoId: 'fJ9rUzIMcZQ'
    },
    sponsorTag: 'Apoio: Sicredi Vale do Rio Pardo'
  },
  {
    id: 'espaco-patrocinado-heilige',
    type: 'commercial',
    mediaType: 'video',
    category: 'ESPAÇO PATROCINADOR MASTER',
    title: 'Cervejaria Heilige Pocket Pub:',
    titleAccent: 'O sabor da cerveja mais premiada',
    subtitle: 'No centro de Santa Cruz, 16 torneiras de chopp artesanal conectadas direto da câmara fria, hambúrgueres no pão de malte e o autêntico convívio germânico.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-beer-into-a-glass-at-a-bar-42994-large.mp4',
    poster: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop',
    tagCity: 'Rua Borges de Medeiros, 420 • Centro',
    badge: 'COTA MASTER DISPONÍVEL PARA MARCAS',
    primaryCta: {
      text: 'Conhecer Estabelecimento & Tour',
      url: '/anunciante/heilige-pocket',
      isInternal: true
    },
    secondaryCta: {
      text: 'Reservar no WhatsApp',
      url: 'https://api.whatsapp.com/send?phone=5551999154422&text=Olá!%20Encontrei%20a%20Cervejaria%20Heilige%20no%20Portal%20Santa%20Cruz%20e%20gostaria%20de%20reservar.',
      isWhatsapp: true
    },
    sponsorTag: 'Cota Comercial Vendida • Agência Respira'
  },
  {
    id: 'banner-sicredi-master',
    type: 'commercial',
    mediaType: 'static',
    category: 'BANNER ROTATIVO MASTER • PATROCÍNIO',
    title: 'Sicredi Vale do Rio Pardo:',
    titleAccent: 'Fomento à cultura e grandes eventos',
    subtitle: 'A cooperativa de crédito que apoia a Oktoberfest, os produtores culturais e o desenvolvimento de Santa Cruz do Sul com soluções financeiras sustentáveis.',
    poster: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop',
    tagCity: 'Santa Cruz do Sul e Região',
    badge: 'BANNER HERO ESTÁTICO / COTA MASTER',
    primaryCta: {
      text: 'Mídia Kit & Anúncios',
      url: '/anuncie',
      isInternal: true
    },
    secondaryCta: {
      text: 'Falar com a Respira',
      url: 'https://api.whatsapp.com/send?phone=5551999999999&text=Olá!%20Gostaria%20de%20anunciar%20no%20Banner%20Hero%20do%20Portal%20de%20Santa%20Cruz.',
      isWhatsapp: true
    },
    sponsorTag: 'Patrocínio Institucional • Agência Respira'
  }
];

export const VideoHeroSlider = ({ onPlayVideo }) => {
  const { heroSlides } = useBanners();
  const activeSlides = heroSlides?.filter(s => s.active !== false) || [];
  const slides = activeSlides.length > 0 ? activeSlides : HERO_SLIDES;

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const videoRef = useRef(null);
  const ytIframeRef = useRef(null);

  const safeIndex = currentSlideIndex < slides.length ? currentSlideIndex : 0;
  const currentSlide = slides[safeIndex] || HERO_SLIDES[0];

  const isOnlyImage = currentSlide.mediaType === 'image' || currentSlide.mediaType === 'static' || !currentSlide.videoUrl;

  // Reset video ready state on slide change to avoid frozen frame
  useEffect(() => {
    setIsVideoReady(false);
  }, [safeIndex, currentSlide.id]);

  const slideDurationSeconds = Math.max(3, Number(currentSlide.durationSeconds) || 12);
  const slideDurationMs = slideDurationSeconds * 1000;

  const youtubeId = !isOnlyImage && currentSlide.videoUrl ? getYouTubeId(currentSlide.videoUrl) : null;
  const isYouTube = !isOnlyImage && Boolean(youtubeId);
  const videoStartSeconds = Math.max(
    0,
    Number(currentSlide.videoStartSeconds) || getYouTubeStartTime(currentSlide.videoUrl) || 0
  );

  // Send control commands to YouTube iframe (Play, Pause, Mute, Unmute)
  const sendYouTubeCommand = (func, args = '') => {
    if (ytIframeRef.current && ytIframeRef.current.contentWindow) {
      ytIframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        '*'
      );
    }
  };

  // Real-time video progress & auto-advance timer
  useEffect(() => {
    setProgress(0);
    if (isPausedByUser || !isPlaying) return;

    const intervalTime = 50; // update smoothly every 50ms
    const step = (intervalTime / slideDurationMs) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setCurrentSlideIndex((oldIndex) => (oldIndex + 1) % slides.length);
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [safeIndex, isPausedByUser, isPlaying, slideDurationMs, slides.length]);

  // Video playback
  useEffect(() => {
    if (videoRef.current) {
      try {
        videoRef.current.currentTime = videoStartSeconds;
      } catch (err) {}
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback
      });
    }
  }, [safeIndex, videoStartSeconds]);

  const goToNextSlide = () => {
    setProgress(0);
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const goToPrevSlide = () => {
    setProgress(0);
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (isYouTube) {
      sendYouTubeCommand(nextMuted ? 'mute' : 'unMute');
    } else if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const togglePlay = () => {
    if (isYouTube) {
      if (isPlaying) {
        sendYouTubeCommand('pauseVideo');
        setIsPlaying(false);
        setIsPausedByUser(true);
      } else {
        sendYouTubeCommand('playVideo');
        setIsPlaying(true);
        setIsPausedByUser(false);
      }
    } else if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
        setIsPausedByUser(true);
      } else {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
        setIsPausedByUser(false);
      }
    }
  };

  return (
    <section className="relative w-full bg-slate-950 text-white overflow-hidden">
      {/* Main Hero Container */}
      <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[680px] flex items-center">
        {/* Background Looping Video or Dynamic Motion Canvas */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          
          {/* Base Layer: Imagem em Movimento Contínuo (Sem travar ou engasgar) */}
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src={currentSlide.poster || 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1600&auto=format&fit=crop'}
              alt={currentSlide.title}
              className="w-full h-full object-cover animate-motion-banner"
              key={`motion-bg-${currentSlide.id}-${safeIndex}`}
            />
          </div>

          {/* Video Layer: YouTube ou MP4 com Fade-In Suave (Zero Travamento) */}
          {!isOnlyImage && (
            isYouTube ? (
              <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
                <iframe
                  ref={ytIframeRef}
                  key={`yt-${currentSlide.id}-${youtubeId}-${videoStartSeconds}-${safeIndex}`}
                  src={getYouTubeEmbedUrl(youtubeId, {
                    autoplay: 1,
                    mute: isMuted ? 1 : 0,
                    loop: 1,
                    controls: 0,
                    enablejsapi: 1,
                    start: videoStartSeconds
                  })}
                  title={currentSlide.title}
                  onLoad={() => {
                    setTimeout(() => setIsVideoReady(true), 600);
                  }}
                  className={`absolute top-1/2 left-1/2 w-[177.78vh] min-w-full min-h-full h-[56.25vw] -translate-x-1/2 -translate-y-1/2 pointer-events-none border-0 transition-opacity duration-700 ease-in-out ${
                    isVideoReady ? 'opacity-100' : 'opacity-0'
                  }`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="auto"
                onPlaying={() => setIsVideoReady(true)}
                onCanPlay={() => setIsVideoReady(true)}
                onError={() => setIsVideoReady(false)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                  isVideoReady ? 'opacity-100' : 'opacity-0'
                }`}
                key={`video-${currentSlide.videoUrl}-${safeIndex}`}
              >
                <source src={currentSlide.videoUrl} type="video/mp4" />
              </video>
            )
          )}

          {/* Cinematic High-Contrast Gradient Overlay for Maximum Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/25 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent pointer-events-none" />
        </div>

        {/* Real-time Video Slide Progress Line positioned safely at bottom edge (z-20, never overlaps top navbar) */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/60 z-20 pointer-events-none">
          <div 
            className="h-full bg-gradient-to-r from-[#FF5500] via-[#FF6D00] to-[#FFA000] shadow-[0_0_8px_rgba(255,109,0,0.8)] transition-all duration-75 ease-linear"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>

        {/* Top Floating Controls - Minimalist sound/pause only for video slides */}
        {!isOnlyImage && (
          <div className="absolute top-6 right-4 sm:right-8 z-30 flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="p-2.5 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white transition-all hover:scale-105"
              title={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5 fill-current" />}
            </button>

            <button
              onClick={toggleSound}
              className="p-2.5 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white transition-all hover:scale-105"
              title={isMuted ? 'Ativar som' : 'Silenciar som'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#FF6D00]" />}
            </button>
          </div>
        )}

        {/* Content Box */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-3xl space-y-5 animate-fade-in">
            {/* Category Pill + City */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-white/15 backdrop-blur-md border border-white/20 text-[#FF6D00]">
                {currentSlide.category}
              </span>
              <span className="text-white/40">•</span>
              <span className="text-xs font-semibold text-white/90 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#FF6D00]" />
                {currentSlide.tagCity}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              {currentSlide.title}{' '}
              <span className="font-sans font-light tracking-wide text-[#FF6D00]">
                {currentSlide.titleAccent}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-slate-200 font-normal leading-relaxed max-w-2xl font-body">
              {currentSlide.subtitle}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {currentSlide.primaryCta && (
                <Link
                  to={currentSlide.primaryCta.url}
                  className="btn-flame px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-lg flex items-center gap-2 group"
                >
                  <span>{currentSlide.primaryCta.text}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}

              {currentSlide.secondaryCta && (
                <>
                  {currentSlide.secondaryCta.isWhatsapp ? (
                    <a
                      href={currentSlide.secondaryCta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2 hover:border-emerald-400"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-400" />
                      <span>{currentSlide.secondaryCta.text}</span>
                    </a>
                  ) : currentSlide.secondaryCta.action === 'videoTeaser' ? (
                    <button
                      onClick={() => onPlayVideo && onPlayVideo(currentSlide.secondaryCta.videoId, currentSlide.title)}
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2"
                    >
                      <Play className="w-3.5 h-3.5 fill-current text-amber-400" />
                      <span>{currentSlide.secondaryCta.text}</span>
                    </button>
                  ) : (
                    <Link
                      to={currentSlide.secondaryCta.url}
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-bold transition-all"
                    >
                      {currentSlide.secondaryCta.text}
                    </Link>
                  )}
                </>
              )}
            </div>

            {/* Commercial / Sponsor Signature */}
            {currentSlide.sponsorTag && (
              <div className="pt-2 text-[11px] text-slate-400 font-medium flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>{currentSlide.sponsorTag}</span>
              </div>
            )}
          </div>
        </div>

        {/* Ticket360-Style Big Left & Right Side Arrows */}
        <button
          onClick={goToPrevSlide}
          className="hidden md:flex absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white items-center justify-center transition-all hover:scale-110 shadow-xl"
          aria-label="Slide anterior"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={goToNextSlide}
          className="hidden md:flex absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white items-center justify-center transition-all hover:scale-110 shadow-xl"
          aria-label="Próximo slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Bottom Slide Switcher Tabs */}
        <div className="absolute bottom-6 left-0 right-0 z-30 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-1">
              {slides.map((slide, idx) => {
                const isActive = idx === safeIndex;
                const slideTime = Math.max(3, Number(slide.durationSeconds) || 12);
                return (
                  <button
                    key={slide.id}
                    onClick={() => {
                      setCurrentSlideIndex(idx);
                      setIsPausedByUser(true);
                      setProgress(0);
                    }}
                    className={`text-left px-3.5 py-2.5 rounded-xl transition-all border relative overflow-hidden ${
                      isActive
                        ? 'bg-white/20 backdrop-blur-md border-white/40 text-white shadow-md'
                        : 'bg-black/30 backdrop-blur-sm border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[10px] font-bold block text-[#FF6D00] uppercase tracking-wider">
                        0{idx + 1}
                      </span>
                      <span className="text-[10px] font-mono text-slate-300">
                        {isActive ? `${Math.round(progress)}%` : `${slideTime}s`}
                      </span>
                    </div>
                    <span className="text-xs font-semibold block truncate max-w-[120px] sm:max-w-[180px] mt-0.5">
                      {slide.category}
                    </span>

                    {/* Active slide progress line */}
                    {isActive && (
                      <div className="w-full bg-white/20 h-1 rounded-full mt-2 overflow-hidden">
                        <div 
                          className="h-full bg-[#FF6D00] rounded-full transition-all duration-75 ease-linear"
                          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Next / Prev Arrows */}
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <button
                onClick={goToPrevSlide}
                className="p-2 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white transition-all hover:scale-105"
                aria-label="Slide anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={goToNextSlide}
                className="p-2 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white transition-all hover:scale-105"
                aria-label="Próximo slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
