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
import { useEvents } from '../context/EventsContext';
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
  const { events } = useEvents();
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
  const freeEvents = (events || []).filter((e) => e.isFree);

  // Categorized & Filtered events
  const filteredEvents = (events || []).filter((event) => {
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

      {/* 3. AGENDA & SHOWS */}
      <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Section Header with Live Search & Calendar Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-wide block mb-1">
              Agenda Oficial • Santa Cruz, Vera Cruz e Região
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {siteTexts?.agendaTitle || 'Shows, Eventos & Roteiros'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-xl font-normal">
              {siteTexts?.agendaSubtitle || 'Shows, feiras gastronômicas, passeios no Lago Dourado e atrações culturais com informações oficiais.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
            {/* Quick Search Bar */}
            <div className="relative w-full sm:w-68">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Buscar show, banda, local..."
                value={homeSearchQuery}
                onChange={(e) => setHomeSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-white border border-slate-300 text-xs font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#FF6D00]"
              />
              {homeSearchQuery && (
                <button
                  onClick={() => setHomeSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            <Link
              to="/agenda"
              className="px-4 py-2.5 rounded-lg bg-[#002B49] hover:bg-[#FF6D00] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shrink-0"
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
          <div className="p-10 text-center bg-white rounded-lg border border-slate-200 space-y-3">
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
      <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold tracking-wide text-[#FF6D00] uppercase block mb-1">
              Roteiros e Experiências
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              O melhor para viver em Santa Cruz
            </h2>
          </div>
          <Link
            to="/pontos-turisticos"
            className="text-xs font-bold text-slate-700 hover:text-[#FF6D00] transition-colors flex items-center gap-1"
          >
            <span>Ver todos os pontos turísticos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Lead Feature (7 cols) */}
          <article className="lg:col-span-7 group bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between">
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1200&auto=format&fit=crop"
                alt="Túnel Verde de Santa Cruz do Sul"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
              />
            </div>

            <div className="p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                <span className="font-bold text-[#002B49] uppercase tracking-wide">Patrimônio &amp; Vida Urbana</span>
                <span>•</span>
                <span>Rua Marechal Floriano, Centro</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-tight">
                Sob a copa centenária do Túnel Verde: cafés, bistrôs e passeios no coração de Santa Cruz
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Com mais de 300 tipuanas centenárias formando um teto verde natural, a Marechal Floriano é o cartão-postal da cidade. Descubra paradas estratégicas para um café da tarde, compras e caminhadas ao ar livre.
              </p>

              <div className="pt-1">
                <Link
                  to="/o-que-fazer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6D00] hover:text-[#E65100] transition-colors"
                >
                  <span>Ler guia completo do Túnel Verde</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Secondary Features (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            {/* Story 2: Rota Cervejeira */}
            <article className="group bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors p-4 flex flex-col sm:flex-row gap-4 items-center">
              <div className="w-full sm:w-36 aspect-[4/3] rounded-md overflow-hidden shrink-0 bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop"
                  alt="Cervejarias Artesanais de Santa Cruz"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-[#FF6D00] uppercase tracking-wide block">
                  Polo Cervejeiro
                </span>
                <Link to="/anunciante/heilige-pocket">
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-snug">
                    Rota cervejeira: onde provar o chopp artesanal premiado
                  </h4>
                </Link>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  Santa Cruz é berço de cervejas reconhecidas mundialmente. Saiba onde provar chopes frescos direto da torneira.
                </p>
                <Link
                  to="/anunciante/heilige-pocket"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6D00] hover:text-[#E65100] pt-0.5"
                >
                  <span>Conhecer Pocket Pub</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>

            {/* Story 3: Café Colonial Centenário */}
            <article className="group bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors p-4 flex flex-col sm:flex-row gap-4 items-center">
              <div className="w-full sm:w-36 aspect-[4/3] rounded-md overflow-hidden shrink-0 bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
                  alt="Café Colonial Centenário em Linha Santa Cruz"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-[#1B6355] uppercase tracking-wide block">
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
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1B6355] hover:text-[#13493E] pt-0.5"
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
      <section className="py-10 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-[#FF6D00] block mb-1">
                Espaço Publicitário
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Marcas, Serviços e Parceiros em Destaque
              </h3>
            </div>

            <Link
              to="/anuncie"
              className="px-4 py-2 rounded-lg bg-[#002B49] hover:bg-[#FF6D00] text-white text-xs font-bold transition-colors flex items-center gap-1.5 self-start sm:self-auto shrink-0"
            >
              <span>Mídia Kit e Anuncie</span>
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

      {/* 6. ROLÊ FREE: SEÇÃO DE EVENTOS GRATUITOS */}
      <section className="py-10 sm:py-12 border-t border-slate-200 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 pb-4 border-b border-slate-300/70">
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-emerald-800 block mb-1">
                Rolê Free • Entrada Franca
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Cultura e lazer gratuito pela cidade
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 font-normal max-w-2xl leading-relaxed">
                Apresentações musicais na praça, Túnel Verde aberto para pedestres, festivais e feiras com entrada gratuita.
              </p>
            </div>

            <Link
              to="/agenda?cat=gratuitos"
              className="px-4 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto transition-colors shrink-0"
            >
              <span>Ver Todos do Rolê Free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Grid of Free Events */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {freeEvents.slice(0, 4).map((event) => (
              <article
                key={event.id}
                className="group bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={event.coverImage}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                    />
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                      <span className="text-emerald-800 uppercase tracking-wide truncate">
                        {event.categoryName}
                      </span>
                      <span className="text-slate-500 shrink-0">
                        {event.dateLabel.split('(')[0]}
                      </span>
                    </div>

                    <Link to={`/evento/${event.id}`}>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-snug line-clamp-2">
                        {event.title}
                      </h3>
                    </Link>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {event.subtitle || event.description}
                    </p>

                    <div className="pt-1 text-xs text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <Link
                    to={`/evento/${event.id}`}
                    className="w-full py-2 px-3 rounded-lg bg-slate-50 hover:bg-emerald-800 hover:text-white text-slate-800 border border-slate-200 hover:border-emerald-800 text-xs font-bold flex items-center justify-center gap-1 transition-colors"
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

      {/* 7. 39ª OKTOBERFEST DE SANTA CRUZ */}
      <section className="py-10 sm:py-12 border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left image poster */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-lg overflow-hidden bg-slate-900 relative group aspect-[4/3] border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000&auto=format&fit=crop"
                  alt="Oktoberfest Santa Cruz do Sul"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                
                <button
                  onClick={() => onPlayVideo && onPlayVideo('fJ9rUzIMcZQ', '39ª Oktoberfest de Santa Cruz do Sul')}
                  className="absolute bottom-4 left-4 px-3.5 py-2 rounded-lg bg-white text-slate-900 text-xs font-bold flex items-center gap-2 shadow-md hover:bg-slate-50 transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-[#FF6D00]" />
                  <span>Assistir Teaser Oficial</span>
                </button>
              </div>
            </div>

            {/* Right text info */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-wide block">
                08 a 19 de Outubro • Parque da Oktoberfest
              </span>
              
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                39ª Oktoberfest de Santa Cruz do Sul
              </h2>
              
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Durante 12 dias, Santa Cruz do Sul recebe mais de 400 mil visitantes no Parque da Oktoberfest com pavilhões gastronômicos típicos, bandinhas alemãs, cervejarias artesanais e shows nacionais na arena principal.
              </p>

              {/* Editorial Summary Line */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3 border-y border-slate-200 text-sm text-slate-700">
                <span><strong className="text-slate-950">12 dias</strong> de programação</span>
                <span><strong className="text-slate-950">40+ estilos</strong> de chopp</span>
                <span><strong className="text-slate-950">20+ shows</strong> nacionais e locais</span>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to="/evento/oktoberfest-santa-cruz"
                  className="px-5 py-2.5 rounded-lg bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Programação Completa da Festa</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categorias/oktoberfest-tradicao"
                  className="px-4 py-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200 transition-colors"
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
      <section className="py-10 sm:py-12 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 pb-4 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-wide block mb-1">
                Guia Gastronômico e Hospedagem
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Onde Comer, Beber e Se Hospedar
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-normal max-w-2xl leading-relaxed">
                Páginas exclusivas para cada anunciante com tour em vídeo, diferenciais gastronômicos, galeria e contato direto no WhatsApp.
              </p>
            </div>

            <Link
              to="/estabelecimentos"
              className="px-4 py-2.5 rounded-lg bg-[#002B49] hover:bg-[#FF6D00] text-white text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto transition-colors shrink-0"
            >
              <span>Ver Estabelecimentos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Advertisers Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {advertisers.slice(0, 4).map((adv) => {
              const whatsappUrl = `https://api.whatsapp.com/send?phone=${adv.whatsapp}&text=${encodeURIComponent(adv.whatsappMessage)}`;

              return (
                <div
                  key={adv.id}
                  className="group bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between"
                >
                  <div>
                    {/* Photo */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={adv.heroImage}
                        alt={adv.name}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                      />

                      {/* Video preview trigger */}
                      {adv.internalVideo && (
                        <button
                          onClick={() => onPlayVideo && onPlayVideo(adv.internalVideo.videoId, adv.internalVideo.title)}
                          className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-white text-slate-900 text-[11px] font-bold flex items-center gap-1 shadow-sm hover:bg-slate-50 transition-colors"
                          title="Assistir tour em vídeo"
                        >
                          <Play className="w-3 h-3 fill-current text-[#FF6D00]" />
                          <span>Vídeo Tour</span>
                        </button>
                      )}
                    </div>

                    {/* Body Content */}
                    <div className="p-4 pt-3 space-y-2 relative">
                      <div className="flex items-end justify-between -mt-8 mb-2">
                        <div className="w-12 h-12 rounded-lg bg-white p-1.5 shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
                          {adv.logo ? (
                            <img
                              src={adv.logo}
                              alt={`Logo ${adv.name}`}
                              className="w-full h-full object-contain rounded"
                            />
                          ) : (
                            <div className="w-full h-full bg-[#002B49] rounded flex items-center justify-center text-white text-xs font-bold">
                              {adv.name.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <span className="text-[11px] font-semibold text-slate-500 truncate max-w-[140px]">
                          {adv.badge}
                        </span>
                      </div>

                      <span className="text-[11px] font-bold text-[#FF6D00] uppercase tracking-wide block">
                        {adv.segment}
                      </span>

                      <Link to={`/anunciante/${adv.id}`}>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-snug line-clamp-1">
                          {adv.name}
                        </h3>
                      </Link>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {adv.about}
                      </p>

                      <div className="pt-1 text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{adv.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Actions: WhatsApp link + Presentation Link */}
                  <div className="p-4 pt-3 border-t border-slate-100 flex items-center gap-2 mt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(adv.id)}
                      className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors flex items-center justify-center shrink-0"
                      title={`Falar com ${adv.name} no WhatsApp`}
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-700" />
                    </a>

                    <Link
                      to={`/anunciante/${adv.id}`}
                      className="flex-1 py-2 px-3 rounded-lg bg-[#002B49] hover:bg-[#FF6D00] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1"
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

      {/* 9.5. PODCAST SPOTLIGHT */}
      <section className="py-10 sm:py-12 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-[#002B49] text-white p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#05385C]">
            {/* Left: Podcast Info */}
            <div className="space-y-3.5 max-w-2xl text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="text-xs font-bold uppercase tracking-wide text-[#FF6D00] flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5" />
                  Podcast Hoje Eu Vou • Bastidores e Acontecimentos
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {siteTexts?.podcastTitle || 'Podcast Hoje Eu Vou: eventos, bastidores e histórias das nossas cidades'}
              </h2>

              <p className="text-sm text-slate-200 leading-relaxed font-normal">
                {siteTexts?.podcastSubtitle || 'Entrevistas com produtores de shows, bastidores da Oktoberfest, roteiros do Lago Dourado, turismo rural de Vera Cruz e rota das cervejarias artesanais.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => featuredEpisode && playEpisode(featuredEpisode)}
                  className="px-5 py-2.5 rounded-lg bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Headphones className="w-4 h-4 text-white" />
                  <span>{isFeaturedPlaying ? 'Tocando Agora' : 'Ouvir Episódio Agora'}</span>
                </button>
                <Link
                  to="/podcast"
                  className="px-4 py-2.5 rounded-lg bg-[#001F35] hover:bg-[#05385C] text-white text-xs sm:text-sm font-bold border border-white/15 transition-colors"
                >
                  Ver Lista de Episódios
                </Link>
              </div>
            </div>

            {/* Right: Featured Episode Card */}
            <div className="w-full lg:w-96 rounded-lg bg-[#001F35] border border-white/15 p-5 space-y-3 text-white">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                <div className="flex items-center gap-1.5 text-xs text-[#FF6D00] font-bold uppercase tracking-wide">
                  <Radio className="w-3.5 h-3.5 text-[#FF6D00]" />
                  <span>Episódio em Destaque</span>
                </div>
                <img
                  src="./hoje-eu-vou-logo-white.png"
                  alt="Hoje Eu Vou"
                  className="h-4 w-auto object-contain opacity-90"
                />
              </div>
              <h4 className="text-base font-bold text-white leading-snug">
                {featuredEpisode ? `Ep. ${featuredEpisode.number}: ${featuredEpisode.title}` : 'Ep. 05: Bastidores da 39ª Oktoberfest e Shows Nacionais'}
              </h4>
              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                {featuredEpisode?.summary || 'Detalhes da arena de shows, estilos de chopp artesanal e programação da festa.'}
              </p>
              <div className="pt-2.5 flex items-center justify-between text-xs text-slate-300 border-t border-white/10">
                <span className="font-mono">Duração: {featuredEpisode?.duration || '48 min'}</span>
                <button
                  type="button"
                  onClick={() => featuredEpisode && playEpisode(featuredEpisode)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#FF6D00] hover:bg-[#E65100] text-white font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{isFeaturedPlaying ? 'Pausar' : 'Dar Play'}</span>
                  {isFeaturedPlaying ? (
                    <span className="w-2.5 h-2.5 bg-white rounded-xs" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. TURISMO & PONTOS TURÍSTICOS */}
      <section className="py-10 sm:py-12 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 pb-4 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-wide block mb-1">
                Turismo e Lazer Regional
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Pontos Turísticos: Lago Dourado, Santa Cruz e Vera Cruz
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Explore os principais atrativos: Lago Dourado, Catedral São João Batista, Parque da Gruta e as cascatas de Vera Cruz.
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TOURIST_SPOTS.slice(0, 3).map((spot) => (
              <div
                key={spot.id}
                className="group bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={spot.image}
                      alt={spot.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                    />
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                      <span className="text-[#1B6355] uppercase tracking-wide truncate">
                        {spot.category}
                      </span>
                      <span className="text-slate-500 shrink-0">
                        {spot.city ? `${spot.city} • ` : ''}{spot.admission}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-snug">
                      {spot.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {spot.description}
                    </p>
                    <div className="pt-1 text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{spot.address}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <Link
                    to="/pontos-turisticos"
                    className="w-full py-2 rounded-lg bg-slate-50 hover:bg-[#FF6D00] hover:text-white text-slate-700 text-xs font-bold border border-slate-200 hover:border-[#FF6D00] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Como Chegar e Detalhes</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER */}
      <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-[#002B49] text-white p-6 sm:p-10 border border-[#05385C]">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-wide block">
              Informativo Semanal • Agência Respira
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              A programação de Santa Cruz, Vera Cruz e região no seu e-mail
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed font-normal">
              Receba nossa seleção semanal com shows do fim de semana, atrações gratuitas, feiras regionais e estreias no cinema.
            </p>

            <form onSubmit={handleNewsletter} className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                required
                placeholder="Digite seu e-mail principal..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="px-4 py-2.5 rounded-lg bg-[#001F35] border border-white/20 text-white text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#FF6D00] flex-1"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#FF6D00] hover:bg-[#E65100] text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Send className="w-4 h-4 text-white" />
                <span>Assinar Grátis</span>
              </button>
            </form>

            {newsletterSubscribed && (
              <div className="p-3 bg-emerald-900/80 border border-emerald-500/40 rounded-lg text-emerald-200 text-xs font-medium flex items-center gap-2">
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
