import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { EVENTS } from '../data/events';
import { EventCard } from '../components/EventCard';
import { SidebarAdBox } from '../components/AdBanner';
import { ADVERTISEMENTS } from '../data/advertisements';
import { useBanners } from '../context/BannersContext';
import { WhatsAppIcon } from '../components/SocialIcons';
import { ArrowLeft, ArrowRight, Sparkles, Play, Calendar as CalendarIcon, MapPin } from 'lucide-react';

export const CategoryPage = ({ onPlayVideo }) => {
  const { slug } = useParams();
  const currentCategory = CATEGORIES.find(c => c.slug === slug) || CATEGORIES[1];
  const { palestrasTopBanner } = useBanners();

  const categoryEvents = EVENTS.filter(e => {
    if (currentCategory.id === 'todos') return true;
    if (currentCategory.id === 'gratuitos') return e.isFree === true || e.category === 'gratuitos';
    if (currentCategory.id === 'cinema') return e.category === 'cultura' || e.category === 'cinema';
    return e.category === currentCategory.id;
  });

  return (
    <div className="w-full bg-[#FAF7F2] min-h-screen py-10 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/agenda"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#0C5C32] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para todas as categorias</span>
        </Link>

        {/* Category Header */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#ECE3D5] shadow-sm space-y-3">
          <span className="px-3 py-1 rounded-full bg-[#0C5C32]/10 text-[#0C5C32] text-xs font-bold uppercase tracking-wider inline-block">
            Categoria em Destaque
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-950 tracking-tight leading-tight">
            {currentCategory.name}
          </h1>
          <p className="text-sm sm:text-base text-stone-600 max-w-2xl leading-relaxed font-normal">
            {currentCategory.description}
          </p>
        </div>

                {currentCategory.id === 'palestras' && palestrasTopBanner && palestrasTopBanner.active !== false && (
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-orange-500/70 bg-slate-950 text-white ring-4 ring-orange-500/10">
            <div className="absolute inset-0 z-0">
              <img
                src={palestrasTopBanner.image || './palestras/lucia-helena-galvao.jpg'}
                alt={palestrasTopBanner.title}
                className="w-full h-full object-cover opacity-35 object-top sm:object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent" />
              <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
            </div>

            <div className="relative z-10 p-6 sm:p-10 max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md flex items-center gap-1.5 animate-pulse">
                  <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                  <span>{palestrasTopBanner.badge || 'CASE OFICIAL RESPIRA COMUNICAÇÃO • PALESTRA MAGNA'}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-amber-300 text-[10px] font-bold border border-amber-500/30">
                  {palestrasTopBanner.venue || 'Teatro Mauá'} • {palestrasTopBanner.dateLabel || '26 de Novembro'}
                </span>
              </div>

              <div>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400 block">
                  Filosofia Prática para a Vida &amp; os Negócios
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mt-1 drop-shadow-md">
                  {palestrasTopBanner.title}{' '}
                  {palestrasTopBanner.titleAccent && (
                    <span className="text-amber-400 font-normal block sm:inline text-xl sm:text-3xl lg:text-4xl">
                      — {palestrasTopBanner.titleAccent}
                    </span>
                  )}
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 mt-2 leading-relaxed max-w-2xl font-normal">
                  {palestrasTopBanner.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 pt-1">
                <span className="flex items-center gap-1.5 font-semibold text-white bg-white/10 px-3 py-1 rounded-lg border border-white/10">
                  <CalendarIcon className="w-3.5 h-3.5 text-[#FF6D00]" />
                  {palestrasTopBanner.dateLabel || '26 de Novembro de 2026 às 19h30'}
                </span>
                <span className="flex items-center gap-1.5 font-semibold text-white bg-white/10 px-3 py-1 rounded-lg border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6D00]" />
                  {palestrasTopBanner.venue || 'Teatro Mauá, Santa Cruz do Sul'}
                </span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {onPlayVideo && palestrasTopBanner.videoId && (
                  <button
                    type="button"
                    onClick={() => onPlayVideo(palestrasTopBanner.videoId, `Vídeo Convite Oficial: ${palestrasTopBanner.title}`)}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-black text-xs sm:text-sm transition-all shadow-lg flex items-center gap-2 group active:scale-95 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
                    <span>Assistir Vídeo Convite</span>
                  </button>
                )}

                <Link
                  to={palestrasTopBanner.ctaUrl || '/lucia-helena-galvao-palestra'}
                  className="px-5 py-3 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white font-extrabold text-xs sm:text-sm transition-all shadow-lg flex items-center gap-2 group active:scale-95"
                >
                  <span>{palestrasTopBanner.ctaText || 'Garantir Ingresso / Ver Página'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                {palestrasTopBanner.whatsapp && (
                  <a
                    href={`https://api.whatsapp.com/send?phone=${palestrasTopBanner.whatsapp}&text=${encodeURIComponent(palestrasTopBanner.whatsappMessage || 'Olá! Gostaria de informações sobre a palestra de Lúcia Helena Galvão.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2 hover:border-emerald-400"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-400" />
                    <span>Contratação &amp; Info</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {currentCategory.id === 'cinema' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#102217] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-amber-400/30 shadow-xl">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                Cine Max Shopping • Cine Santa Cruz
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Ver Programação Completa de Cinema & Filmes de Hoje
              </h3>
              <p className="text-xs text-emerald-100/70">
                Acesse horários de todas as salas, salas VIP, trailers oficiais e compra de ingressos.
              </p>
            </div>
            <Link
              to="/cinema"
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-semibold shrink-0 transition-all shadow-md"
            >
              Abrir Salas de Cinema
            </Link>
          </div>
        )}

        {/* Content & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-100">
              <span className="font-semibold text-slate-700">{categoryEvents.length} eventos nesta categoria</span>
              <span>Santa Cruz do Sul - RS</span>
            </div>

            {categoryEvents.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-[#FBFBFA] border border-slate-200 space-y-3">
                <p className="text-lg font-bold text-slate-800">Nenhum evento cadastrado no momento.</p>
                <Link
                  to="/agenda"
                  className="px-5 py-2.5 rounded-xl bg-[#0D6838] text-white text-xs font-bold inline-block"
                >
                  Ver outras categorias
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categoryEvents.map(event => (
                  <EventCard key={event.id} event={event} onPlayVideo={onPlayVideo} />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <SidebarAdBox ad={ADVERTISEMENTS.sidebarAd} />

            <div className="p-6 bg-[#FBFBFA] border border-slate-200/80 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200/70 pb-2">
                Outras Categorias
              </h3>
              <div className="space-y-1">
                {CATEGORIES.filter(c => c.id !== 'todos').map(cat => (
                  <Link
                    key={cat.id}
                    to={`/categorias/${cat.slug}`}
                    className={`block px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      cat.slug === slug
                        ? 'bg-[#0D6838] text-white font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
