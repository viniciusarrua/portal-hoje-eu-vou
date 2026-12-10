import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { VideoHeroSlider } from '../components/VideoHeroSlider';
import { HomeAboutPortalSection } from '../components/HomeAboutPortalSection';
import { EventCard } from '../components/EventCard';
import { InFeedNativeAd, AdBoxCard, MiddlePageBanner } from '../components/AdBanner';
import { YouTubeReel } from '../components/YouTubeReel';
import { CinemaSection } from '../components/CinemaSection';
import { TheaterSection } from '../components/TheaterSection';
import { TodayEventsSection } from '../components/TodayEventsSection';
import { HomeWeatherWidget } from '../components/WeatherWidget';
import { useBanners } from '../context/BannersContext';
import { usePodcast } from '../context/PodcastContext';
import { EVENTS } from '../data/events';
import { CATEGORIES } from '../data/categories';
import { ADVERTISEMENTS } from '../data/advertisements';
import { useAdvertisers } from '../context/AdvertisersContext';
import { TOURIST_SPOTS } from '../data/touristSpots';
import { WhatsAppIcon } from '../components/SocialIcons';
import { 
  ArrowRight, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Play, 
  Clock, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Ticket,
  Film,
  Beer,
  Search,
  Headphones,
  Mic,
  Radio
} from 'lucide-react';

export const HomePage = ({ onPlayVideo }) => {
  const { advertisers, trackWhatsAppClick } = useAdvertisers();
  const { inFeedAds, boxAds, midBanner, siteTexts } = useBanners();
  const { playEpisode, isPlaying, currentEpisode, episodes } = usePodcast();
  const featuredEpisode = episodes?.[0] || null;
  const isFeaturedPlaying = isPlaying && currentEpisode?.id === featuredEpisode?.id;

  const [activeCategoryFilter, setActiveCategoryFilter] = useState('todos');
  const [homeCityFilter, setHomeCityFilter] = useState('todos');
  const [homeSearchQuery, setHomeSearchQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Free events
  const freeEvents = EVENTS.filter((e) => e.isFree);

  // Categorized & Filtered events (Ticket360 style)
  const filteredEvents = EVENTS.filter((event) => {
    if (homeCityFilter !== 'todos') {
      if (homeCityFilter === 'santa-cruz' && event.city !== 'Santa Cruz do Sul') return false;
      if (homeCityFilter === 'vera-cruz' && event.city !== 'Vera Cruz') return false;
    }
    if (homeSearchQuery.trim()) {
      const q = homeSearchQuery.toLowerCase();
      const match =
        event.title.toLowerCase().includes(q) ||
        event.location.toLowerCase().includes(q) ||
        event.description.toLowerCase().includes(q) ||
        (event.categoryName && event.categoryName.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (activeCategoryFilter === 'todos') return true;
    if (activeCategoryFilter === 'gratuitos') return event.isFree;
    return event.category === activeCategoryFilter;
  });

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => setNewsletterSubscribed(false), 4000);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="w-full bg-[#F8FAFC] text-slate-900 selection:bg-[#FF6D00] selection:text-white">
      
      {/* 1. Sun-Drenched Kinetic Hero Cover (Video + High-Impact Photography) */}
      <VideoHeroSlider onPlayVideo={onPlayVideo} />

      {/* 1.5. SOBRE O PORTAL HOJE EU VOU - SENTIMENTO, BAIRRISMO & PROPÓSITO */}
      <HomeAboutPortalSection />

      {/* 2. É HOJE QUE EU VOU - SEÇÃO DE ALTO IMPACTO (Destaques do Dia) */}
      <TodayEventsSection title={siteTexts?.todayTitle} subtitle={siteTexts?.todaySubtitle} />

      {/* 2.5. PREVISÃO DO TEMPO & CLIMA REGIONAL (Santa Cruz do Sul & Vera Cruz) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 -mb-4">
        <HomeWeatherWidget />
      </section>

      {/* 3. TICKET360-INSPIRED AGENDA & SHOWS SHOWCASE */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header with Live Search & Calendar Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-stone-200">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5500] animate-pulse" />
              <span className="text-xs font-bold text-[#FF5500] uppercase tracking-widest block">
                Agenda Oficial • Santa Cruz, Vera Cruz &amp; Região
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              {siteTexts?.agendaTitle || 'Shows, Eventos & Roteiros'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl font-normal font-body">
              {siteTexts?.agendaSubtitle || 'Grandes shows, feiras gastronômicas, passeios no Lago Dourado e atrações culturais com ingressos e informações oficiais.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            {/* Quick Ticket360-Style Search Bar */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Buscar show, banda, local..."
                value={homeSearchQuery}
                onChange={(e) => setHomeSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-3 rounded-2xl bg-white border border-stone-200 text-xs font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#FF5500] shadow-2xs"
              />
              {homeSearchQuery && (
                <button
                  onClick={() => setHomeSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            <Link
              to="/agenda"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#FF5500] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs shrink-0"
            >
              <span>Ver Calendário Completo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Regional City Filter Pills */}
        <div className="flex items-center gap-2 pb-1 border-b border-slate-100 flex-wrap">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline">
            Região:
          </span>
          <button
            onClick={() => setHomeCityFilter('todos')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              homeCityFilter === 'todos'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            Toda a Região
          </button>
          <button
            onClick={() => setHomeCityFilter('santa-cruz')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              homeCityFilter === 'santa-cruz'
                ? 'bg-[#FF6D00] text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            <span>Santa Cruz do Sul</span>
          </button>
          <button
            onClick={() => setHomeCityFilter('vera-cruz')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              homeCityFilter === 'vera-cruz'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            <span>Vera Cruz</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded font-bold bg-emerald-100 text-emerald-900">Novo</span>
          </button>
        </div>

        {/* Ticket360 Category Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategoryFilter === cat.id;
            const activeColorClass = 'bg-slate-900 text-white shadow-xs font-bold';

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryFilter(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? activeColorClass
                    : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <span>{cat.shortName}</span>
                {cat.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${isSelected ? 'bg-black/20 text-white' : 'bg-orange-50 text-orange-700 border border-orange-200'}`}>
                    {cat.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* The Grid of Events with In-Feed Native Ads */}
        {filteredEvents.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3 shadow-2xs">
            <p className="text-slate-500 text-sm font-medium">Nenhum evento encontrado para a busca "{homeSearchQuery}".</p>
            <button
              onClick={() => { setHomeSearchQuery(''); setActiveCategoryFilter('todos'); }}
              className="text-xs font-bold text-[#FF6D00] hover:underline"
            >
              Limpar filtros e ver todos os eventos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredEvents.map((event, index) => (
              <React.Fragment key={event.id}>
                <EventCard event={event} onPlayVideo={onPlayVideo} />
                {index === 1 && inFeedAds?.[0] && (
                  <InFeedNativeAd ad={inFeedAds[0]} />
                )}
                {index === 4 && inFeedAds?.[1] && (
                  <InFeedNativeAd ad={inFeedAds[1]} />
                )}
              </React.Fragment>
            ))}
          </div>
        )}

      </section>

      {/* 4. CINEMA EM CARTAZ (SOMENTE OS FILMES EM CARTAZ) */}
      <CinemaSection 
        onPlayVideo={onPlayVideo} 
        title={siteTexts?.moviesTitle} 
        subtitle={siteTexts?.moviesSubtitle} 
      />

      {/* 4.2. TEATRO, COMÉDIA & PEÇAS EM CARTAZ COM ESPAÇO DE PATROCÍNIO */}
      <TheaterSection 
        title={siteTexts?.theaterTitle} 
        subtitle={siteTexts?.theaterSubtitle} 
      />

      {/* 4.5. BANNER INTERMEDIÁRIO (Horizontal Ribbon) */}
      <MiddlePageBanner ad={midBanner} />

      {/* 5. HISTÓRIAS & ROTEIROS DA CIDADE (Editorial Grid) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-[#FF6D00] uppercase block mb-1">
              Roteiros &amp; Experiências
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              O melhor para viver em <span className="font-sans font-light tracking-wide text-slate-600">Santa Cruz</span>
            </h2>
          </div>
          <Link
            to="/pontos-turisticos"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-[#FF6D00] transition-colors flex items-center gap-1"
          >
            <span>Ver todos os pontos turísticos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Lead Feature (7 cols) */}
          <article className="lg:col-span-7 group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-2xs hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between">
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1200&auto=format&fit=crop"
                alt="Túnel Verde de Santa Cruz do Sul"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider">
                  Patrimônio &amp; Vida Urbana
                </span>
              </div>
            </div>

            <div className="p-7 sm:p-8 space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span>Rua Marechal Floriano • Centro</span>
                <span>•</span>
                <span>Leitura: 3 min</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 group-hover:text-[#FF6D00] transition-colors leading-tight">
                Sob a copa centenária do Túnel Verde: cafés, bistrôs e passeios no coração de Santa Cruz
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Com mais de 300 tipuanas centenárias formando um teto verde natural, a Marechal Floriano é o cartão-postal da cidade. Descubra paradas estratégicas para um café da tarde, compras e caminhadas ao ar livre.
              </p>

              <div className="pt-2">
                <Link
                  to="/o-que-fazer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6D00] hover:text-[#E65100] group-hover:translate-x-1 transition-all"
                >
                  <span>Ler guia completo do Túnel Verde</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Secondary Features (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Story 2: Rota Cervejeira */}
            <article className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-2xs hover:shadow-card-hover transition-all duration-300 p-5 flex flex-col sm:flex-row gap-5 items-center">
              <div className="w-full sm:w-40 aspect-[4/3] rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop"
                  alt="Cervejarias Artesanais de Santa Cruz"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-[#FF6D00] uppercase tracking-widest block">
                  Polo Cervejeiro
                </span>
                <Link to="/anunciante/heilige-pocket">
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-snug">
                    Rota cervejeira: onde provar o autêntico chopp artesanal premiado
                  </h4>
                </Link>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  Santa Cruz é berço de cervejas reconhecidas mundialmente. Saiba onde provar chopes frescos direto da torneira.
                </p>
                <Link
                  to="/anunciante/heilige-pocket"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6D00] hover:text-[#E65100] pt-1"
                >
                  <span>Conhecer Pocket Pub</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>

            {/* Story 3: Café Colonial Centenário */}
            <article className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-2xs hover:shadow-card-hover transition-all duration-300 p-5 flex flex-col sm:flex-row gap-5 items-center">
              <div className="w-full sm:w-40 aspect-[4/3] rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
                  alt="Café Colonial Centenário em Linha Santa Cruz"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-[#1B6355] uppercase tracking-widest block">
                  Gastronomia Colonial
                </span>
                <Link to="/anunciante/restaurante-centenario">
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-snug">
                    Café Colonial &amp; Forno a Lenha: o sabor das raízes germânicas
                  </h4>
                </Link>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  Cucas quentinhas saídas do forno a lenha, embutidos artesanais e almoços típicos coloniais em Linha Santa Cruz.
                </p>
                <Link
                  to="/anunciante/restaurante-centenario"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1B6355] hover:text-[#13493E] pt-1"
                >
                  <span>Ver cardápio colonial</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          </div>

        </div>
      </section>

      {/* 5.5. ESPAÇO DE PUBLICIDADE: CAIXAS DE PUBLICIDADE MODULARES */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6D00] animate-pulse" />
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6D00]">
                  Espaço Publicitário • Caixas de Publicidade
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Marcas, Serviços &amp; <span className="font-sans font-light tracking-wide text-slate-600">Parceiros em Destaque</span>
              </h3>
            </div>

            <Link
              to="/anuncie"
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 self-start sm:self-auto shrink-0"
            >
              <span>Mídia Kit &amp; Anuncie</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {boxAds?.filter(b => b.active !== false).map((ad) => (
              <AdBoxCard key={ad.id} ad={ad} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. ROLÊ FREE: SEÇÃO EXCLUSIVA DE EVENTOS GRATUITOS */}
      <section className="py-20 border-t border-slate-900 bg-slate-950 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Rolê Free • Entrada 100% Franca</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
                Cultura &amp; Lazer Gratuito <span className="font-sans font-light tracking-wide text-slate-300">pela cidade</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 font-normal max-w-2xl font-body leading-relaxed">
                Apresentações musicais na praça, Túnel Verde aberto para pedestres, festivais e feiras com entrada gratuita sem pesar no bolso.
              </p>
            </div>

            <Link
              to="/agenda?cat=gratuitos"
              className="btn-forest px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto shadow-md shrink-0"
            >
              <span>Ver Todos do Rolê Free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Grid of Free Events - Rich Dark Forest Aesthetic */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {freeEvents.slice(0, 4).map((event) => (
              <article
                key={event.id}
                className="group bg-[#0A2E22]/90 backdrop-blur-md rounded-2xl overflow-hidden border border-emerald-500/25 hover:border-[#00E599] shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-emerald-950">
                    <img
                      src={event.coverImage}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E22] via-transparent to-transparent pointer-events-none" />
                    
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#00E599] text-[#06241B] text-[10px] font-bold uppercase tracking-wider shadow-sm">
                        Rolê Free
                      </span>
                    </div>

                    <div className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-emerald-200 text-[10px] font-mono">
                      {event.dateLabel.split('(')[0]}
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="text-[10px] font-bold text-[#00E599] uppercase tracking-widest block">
                      {event.categoryName}
                    </span>

                    <Link to={`/evento/${event.id}`}>
                      <h3 className="text-base font-bold text-white group-hover:text-[#00E599] transition-colors leading-snug line-clamp-2">
                        {event.title}
                      </h3>
                    </Link>

                    <p className="text-xs text-emerald-100/70 line-clamp-2 leading-relaxed">
                      {event.subtitle || event.description}
                    </p>

                    <div className="pt-1.5 text-xs text-emerald-300/80 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#00E599] shrink-0" />
                        <span className="truncate">{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <Link
                    to={`/evento/${event.id}`}
                    className="btn-forest w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
                  >
                    <span>Ver Detalhes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* 7. 39ª OKTOBERFEST DE SANTA CRUZ (Território Ouro Bávaro & Tradição Alemã) */}
      <section className="py-20 border-y border-amber-300/80 bg-gradient-to-br from-[#FFFDF9] via-[#FEF9EE] to-[#FDF3DE] relative overflow-hidden">
        {/* Subtle Malt Glow */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left image poster */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-amber-950 relative group aspect-[4/3] sm:aspect-square border-2 border-amber-300/80 card-shimmer">
                <img
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000&auto=format&fit=crop"
                  alt="Oktoberfest Santa Cruz do Sul"
                  className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-black/20 to-transparent" />
                
                <button
                  onClick={() => onPlayVideo && onPlayVideo('fJ9rUzIMcZQ', '39ª Oktoberfest de Santa Cruz do Sul')}
                  className="absolute bottom-5 left-5 px-4 py-2.5 rounded-full bg-white/95 text-slate-950 text-xs font-bold flex items-center gap-2 shadow-xl hover:bg-white transition-all hover:scale-105"
                >
                  <div className="w-5 h-5 rounded-full bg-[#FF5500] text-white flex items-center justify-center shadow-xs">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </div>
                  <span>Assistir Teaser Oficial da Festa</span>
                </button>
              </div>

              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-amber-500 to-[#FF5500] text-slate-950 font-extrabold px-3.5 py-1.5 rounded-full shadow-md text-xs tracking-wide uppercase">
                08 a 19 de Outubro
              </div>
            </div>

            {/* Right text info */}
            <div className="lg:col-span-7 space-y-6">
              <span className="px-3.5 py-1 bg-amber-500/20 text-[#B45309] border border-amber-500/40 text-xs font-bold rounded-full inline-block uppercase tracking-wider">
                A Maior Festa Alemã do RS • Tradição &amp; Chopp
              </span>
              
              <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                39ª Oktoberfest de Santa Cruz do Sul
              </h2>
              
              <p className="text-base text-slate-700 leading-relaxed font-body">
                Durante 12 dias memoráveis, Santa Cruz do Sul se veste de alegria para receber mais de 400 mil visitantes. O Parque da Oktoberfest ganha pavilhões gastronômicos típicos, bandinhas alemãs, dezenas de torneiras de chopp artesanal e os maiores shows nacionais na arena principal.
              </p>

              {/* Stats Bar with Bavarian Malt Flair */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="p-4 bg-white/90 border border-amber-200/90 rounded-2xl text-center shadow-xs">
                  <span className="text-2xl sm:text-3xl font-bold text-[#0D6838] block">12</span>
                  <span className="text-[11px] text-slate-700 font-bold uppercase tracking-wider mt-0.5 block">Dias de Festa</span>
                </div>
                <div className="p-4 bg-white/90 border border-amber-200/90 rounded-2xl text-center shadow-xs">
                  <span className="text-2xl sm:text-3xl font-bold text-[#FF5500] block">40+</span>
                  <span className="text-[11px] text-slate-700 font-bold uppercase tracking-wider mt-0.5 block">Estilos de Chopp</span>
                </div>
                <div className="p-4 bg-white/90 border border-amber-200/90 rounded-2xl text-center shadow-xs">
                  <span className="text-2xl sm:text-3xl font-bold text-slate-900 block">20+</span>
                  <span className="text-[11px] text-slate-700 font-bold uppercase tracking-wider mt-0.5 block">Shows</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/evento/oktoberfest-santa-cruz"
                  className="btn-bavaria px-5 py-3 rounded-xl text-xs font-bold tracking-wide inline-flex items-center gap-1.5 shadow-md"
                >
                  <span>Programação Completa da Festa</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categorias/oktoberfest-tradicao"
                  className="px-4 py-3 rounded-xl bg-white hover:bg-amber-50 text-slate-900 text-xs font-bold border border-amber-200 transition-all shadow-xs"
                >
                  Ver Atrações Culturais
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. YOUTUBE AUDIOVISUAL REELS */}
      <YouTubeReel onPlayVideo={onPlayVideo} />

      {/* 9. GUIA OFICIAL DE ESTABELECIMENTOS & ANUNCIANTES */}
      <section className="py-16 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold text-[#FF5500] uppercase tracking-widest block mb-1">
                Guia Gastronômico &amp; Hospedagem Oficial
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Onde Comer, Beber &amp; <span className="font-sans font-light tracking-wide text-slate-600">Se Hospedar</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal max-w-2xl leading-relaxed">
                Páginas exclusivas para cada anunciante com tour em vídeo, diferenciais gastronômicos, galeria de fotos e reserva direta no WhatsApp.
              </p>
            </div>

            <Link
              to="/estabelecimentos"
              className="btn-flame px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto shadow-xs shrink-0"
            >
              <span>Ver Estabelecimentos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Advertisers Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advertisers.slice(0, 4).map((adv) => {
              const whatsappUrl = `https://api.whatsapp.com/send?phone=${adv.whatsapp}&text=${encodeURIComponent(adv.whatsappMessage)}`;

              return (
                <div
                  key={adv.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-card transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Photo with badge and tour video */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={adv.heroImage}
                        alt={adv.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                        {adv.badge}
                      </span>

                      {/* Video preview trigger */}
                      {adv.internalVideo && (
                        <button
                          onClick={() => onPlayVideo && onPlayVideo(adv.internalVideo.videoId, adv.internalVideo.title)}
                          className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[11px] font-bold flex items-center gap-1 shadow-md hover:bg-white transition-all hover:scale-105"
                          title="Assistir tour em vídeo"
                        >
                          <Play className="w-3 h-3 fill-current text-[#FF5500]" />
                          <span>Vídeo Tour</span>
                        </button>
                      )}
                    </div>

                    {/* Body Content with Overlapping Client Logo */}
                    <div className="p-4 sm:p-5 pt-3 space-y-2 relative">
                      {/* Overlapping Client Logo */}
                      <div className="flex items-end justify-between -mt-10 mb-2">
                        <div className="w-14 h-14 rounded-xl bg-white p-1.5 shadow-md border border-slate-200 flex items-center justify-center shrink-0">
                          {adv.logo ? (
                            <img
                              src={adv.logo}
                              alt={`Logo ${adv.name}`}
                              className="w-full h-full object-contain rounded-lg"
                            />
                          ) : (
                            <div className="w-full h-full bg-slate-950 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                              {adv.name.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          ✓ Verificado Respira
                        </span>
                      </div>

                      <span className="text-[10px] font-bold text-[#FF5500] uppercase tracking-widest block">
                        {adv.segment}
                      </span>

                      <Link to={`/anunciante/${adv.id}`}>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#FF5500] transition-colors leading-snug line-clamp-1">
                          {adv.name}
                        </h3>
                      </Link>

                      <p className="font-sans font-light tracking-wide text-xs text-slate-500 line-clamp-1">
                        “{adv.tagline}”
                      </p>

                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {adv.about}
                      </p>

                      <div className="pt-2 text-xs text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{adv.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Actions: WhatsApp link + Presentation Link */}
                  <div className="p-4 pt-0 border-t border-slate-100 flex items-center gap-2 mt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(adv.id)}
                      className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors flex items-center justify-center shrink-0 shadow-2xs"
                      title={`Falar com ${adv.name} no WhatsApp`}
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-700" />
                    </a>

                    <Link
                      to={`/anunciante/${adv.id}`}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-[#FF5500] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1 shadow-2xs"
                    >
                      <span>Ver Página</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9.5. PODCAST SPOTLIGHT - HISTÓRIAS & BASTIDORES DAS CIDADES */}
      <section className="py-16 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-950 text-white p-7 sm:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden border border-slate-800">
            {/* Left: Podcast Info */}
            <div className="space-y-4 max-w-2xl relative z-10 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-[#FF6D00] text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 shadow-xs">
                  <Mic className="w-3.5 h-3.5 text-white" />
                  Podcast Hoje Eu Vou • Oficial
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700">
                  Bastidores &amp; Acontecimentos
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {siteTexts?.podcastTitle || 'Podcast Hoje Eu Vou: eventos, bastidores e histórias das nossas cidades'}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                {siteTexts?.podcastSubtitle || 'Ouça entrevistas exclusivas com produtores de shows, bastidores da 39ª Oktoberfest, curiosidades sobre o Lago Dourado, o turismo rural de Vera Cruz e a rota das cervejarias artesanais.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => featuredEpisode && playEpisode(featuredEpisode)}
                  className="px-6 py-3.5 rounded-2xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-md transition-all hover:scale-102 cursor-pointer"
                >
                  {isFeaturedPlaying ? (
                    <>
                      <div className="flex items-end gap-0.5 h-3">
                        <span className="w-0.5 bg-white h-3 animate-pulse" />
                        <span className="w-0.5 bg-white h-2 animate-pulse delay-75" />
                        <span className="w-0.5 bg-white h-3.5 animate-pulse delay-150" />
                      </div>
                      <span>Tocando Agora • Ouvir</span>
                    </>
                  ) : (
                    <>
                      <Headphones className="w-4 h-4 text-white" />
                      <span>Ouvir Episódio Agora</span>
                    </>
                  )}
                </button>
                <Link
                  to="/podcast"
                  className="px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold border border-slate-700 transition-colors"
                >
                  Ver Lista de Episódios
                </Link>
              </div>
            </div>

            {/* Right: Featured Episode Card with Official Logo */}
            <div className="w-full lg:w-96 rounded-3xl bg-slate-950/90 backdrop-blur-md border border-slate-800 p-6 space-y-3.5 relative z-10 shadow-2xl text-white">
              <div className="flex items-center justify-between pb-3 border-b border-slate-850">
                <div className="flex items-center gap-2 text-xs text-[#FF6D00] font-extrabold uppercase tracking-wider">
                  <Radio className="w-3.5 h-3.5 animate-pulse text-[#FF6D00]" />
                  <span>Episódio em Destaque</span>
                </div>
                <img
                  src="./hoje-eu-vou-logo-white.png"
                  alt="Hoje Eu Vou"
                  className="h-5 w-auto object-contain opacity-90"
                />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                {featuredEpisode ? `Ep. ${featuredEpisode.number}: ${featuredEpisode.title}` : 'Ep. 05: Bastidores da 39ª Oktoberfest e Shows Nacionais'}
              </h4>
              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                {featuredEpisode?.summary || 'Descubra os detalhes da arena de shows, mais de 40 estilos de chopp artesanal e as soberanas.'}
              </p>
              <div className="pt-3 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800">
                <span className="font-mono">Duração: {featuredEpisode?.duration || '48 min'}</span>
                <button
                  type="button"
                  onClick={() => featuredEpisode && playEpisode(featuredEpisode)}
                  className="px-4 py-2 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white font-bold transition-all flex items-center gap-1.5 shadow-md hover:scale-105 cursor-pointer"
                >
                  <span>{isFeaturedPlaying ? 'Pausar' : 'Dar Play'}</span>
                  {isFeaturedPlaying ? (
                    <span className="w-2.5 h-2.5 bg-white rounded-xs" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. TURISMO & PONTOS TURÍSTICOS */}
      <section className="py-16 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <span className="text-[11px] font-bold text-[#FF6D00] uppercase tracking-widest block mb-1">
                Turismo &amp; Lazer Regional
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Pontos Turísticos: Lago Dourado, Santa Cruz &amp; Vera Cruz
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Explore os principais atrativos: o Lago Dourado, a monumental Catedral, o Parque da Gruta e as cascatas de Vera Cruz.
              </p>
            </div>

            <Link
              to="/pontos-turisticos"
              className="text-xs font-bold text-slate-700 hover:text-[#FF6D00] transition-colors flex items-center gap-1 shrink-0"
            >
              <span>Ver todos os pontos turísticos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOURIST_SPOTS.slice(0, 3).map((spot) => (
              <div
                key={spot.id}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xs hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                    <img
                      src={spot.image}
                      alt={spot.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-800 text-xs font-bold shadow-xs">
                        {spot.admission}
                      </span>
                      {spot.city && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-xs ${
                          spot.city === 'Vera Cruz' ? 'bg-emerald-700' : 'bg-slate-900'
                        }`}>
                          {spot.city}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-bold text-[#1B6355] uppercase tracking-widest block">
                      {spot.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-snug">
                      {spot.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {spot.description}
                    </p>
                    <div className="pt-2 text-xs text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{spot.address}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    to="/pontos-turisticos"
                    className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-[#FF6D00] hover:text-white text-slate-700 text-xs font-semibold border border-slate-200 hover:border-[#FF6D00] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Como Chegar &amp; Detalhes</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0B0F19] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl space-y-3 relative z-10">
            <span className="px-3 py-1 bg-orange-500/20 text-[#FF6D00] border border-orange-500/30 text-xs font-bold uppercase tracking-wider rounded-full inline-block">
              Curadoria Semanal da Agência Respira
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Os melhores rolês de Santa Cruz, Vera Cruz e região no seu e-mail
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Receba nossa seleção semanal do Hoje Eu Vou com shows do fim de semana, roteiro do Lago Dourado, atrações do Rolê Free gratuitas, feiras regionais e cinema.
            </p>

            <form onSubmit={handleNewsletter} className="pt-3 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Digite seu e-mail principal..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#FF6D00] flex-1"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-sm font-semibold tracking-wide transition-all shadow-md inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Send className="w-4 h-4 text-white" />
                <span>Assinar Grátis</span>
              </button>
            </form>

            {newsletterSubscribed && (
              <div className="p-3 bg-emerald-900/80 border border-emerald-500/40 rounded-xl text-emerald-200 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Inscrição confirmada! Você receberá nosso informativo semanalmente.</span>
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
};
