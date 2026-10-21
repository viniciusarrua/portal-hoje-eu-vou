import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useEvents } from '../context/EventsContext';
import { useBanners } from '../context/BannersContext';
import { EventCard } from '../components/EventCard';
import { SidebarAdBox } from '../components/AdBanner';
import { EVENTS } from '../data/events';
import { CATEGORIES } from '../data/categories';
import { ADVERTISEMENTS } from '../data/advertisements';
import { Calendar as CalendarIcon, Search, PlusCircle, X, ArrowRight, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const AgendaPage = ({ onPlayVideo }) => {
  const { events } = useEvents();
  const { agendaTopBanner } = useBanners();
  const allEvents = events && events.length > 0 ? events : EVENTS;

  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const catParam = searchParams.get('cat') || '';
  const dateParam = searchParams.get('date') || '';
  const cityParam = searchParams.get('cidade') || '';

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [selectedCategory, setSelectedCategory] = useState(catParam || 'todos');
  const [selectedDateFilter, setSelectedDateFilter] = useState(dateParam || 'todos');
  const [selectedCity, setSelectedCity] = useState(cityParam || 'todos');
  const [onlyFree, setOnlyFree] = useState(false);

  useEffect(() => {
    if (queryParam) setSearchQuery(queryParam);
    if (catParam) {
      setSelectedCategory(catParam);
      if (catParam === 'gratuitos') {
        setOnlyFree(true);
      }
    }
    if (dateParam) setSelectedDateFilter(dateParam);
    if (cityParam) setSelectedCity(cityParam);
  }, [queryParam, catParam, dateParam, cityParam]);

  const filteredEvents = allEvents.filter((event) => {
    if (selectedCity !== 'todos') {
      if (selectedCity === 'santa-cruz' && event.city !== 'Santa Cruz do Sul') return false;
      if (selectedCity === 'vera-cruz' && event.city !== 'Vera Cruz') return false;
    }

    if (searchQuery.trim()) {
      const match =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase());
      if (!match) return false;
    }

    if (selectedCategory && selectedCategory !== 'todos') {
      if (selectedCategory === 'gratuitos') {
        if (!event.isFree) return false;
      } else if (selectedCategory === 'cinema') {
        if (event.category !== 'cultura' && event.category !== 'cinema') return false;
      } else if (event.category !== selectedCategory) {
        return false;
      }
    }

    if (onlyFree && !event.isFree) {
      return false;
    }

    if (selectedDateFilter === 'oktoberfest') {
      if (event.category !== 'oktoberfest') return false;
    }

    return true;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('todos');
    setSelectedDateFilter('todos');
    setSelectedCity('todos');
    setOnlyFree(false);
    setSearchParams({});
  };

  const hasActiveFilters = searchQuery || selectedCategory !== 'todos' || selectedDateFilter !== 'todos' || selectedCity !== 'todos' || onlyFree;

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-12 text-slate-900 selection:bg-[#FF6D00] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* BANNER TOPO DA AGENDA - ANUNCIANTE PAGO EM DESTAQUE */}
        {agendaTopBanner && agendaTopBanner.active !== false && (
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-orange-400/40 bg-slate-950 text-white">
            {/* Background image & rich dark gradients */}
            <div className="absolute inset-0 z-0">
              <img
                src={agendaTopBanner.image}
                alt={agendaTopBanner.title}
                className="w-full h-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent" />
              <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#FF6D00]/20 rounded-full blur-3xl pointer-events-none" />
            </div>

            <div className="relative z-10 p-6 sm:p-10 max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#FF6D00] text-white shadow-md flex items-center gap-1.5 animate-pulse">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{agendaTopBanner.badge || 'ANUNCIANTE PAGO • PATROCINADOR MASTER'}</span>
                </span>
                {agendaTopBanner.sponsorTag && (
                  <span className="text-[11px] text-slate-300 font-medium">
                    {agendaTopBanner.sponsorTag}
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  {agendaTopBanner.title}{' '}
                  {agendaTopBanner.titleAccent && (
                    <span className="text-[#FF6D00] font-normal">{agendaTopBanner.titleAccent}</span>
                  )}
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 mt-2 leading-relaxed max-w-2xl font-normal">
                  {agendaTopBanner.subtitle}
                </p>
              </div>

              {/* CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                {agendaTopBanner.ctaUrl && (
                  <Link
                    to={agendaTopBanner.ctaUrl}
                    className="px-6 py-3 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white font-extrabold text-xs sm:text-sm transition-all shadow-lg flex items-center gap-2 group active:scale-95"
                  >
                    <span>{agendaTopBanner.ctaText || 'Ver Página do Anunciante'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}

                {agendaTopBanner.whatsapp && (
                  <a
                    href={`https://api.whatsapp.com/send?phone=${agendaTopBanner.whatsapp}&text=${encodeURIComponent(agendaTopBanner.whatsappMessage || 'Olá! Vi o banner no topo da agenda e gostaria de mais informações.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2 hover:border-emerald-400"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-400" />
                    <span>Falar no WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="border-b border-slate-200 pb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#FF6D00]" />
            <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-widest">
              Hoje Eu Vou • Agenda Cultural &amp; Shows
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
            Programação de Santa Cruz do Sul, Vera Cruz &amp; Região
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-2xl font-normal">
            Filtre por cidade, estilo musical, data ou encontre atrações com entrada franca e roteiros ao ar livre.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Buscar show, banda, local..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#FF6D00]"
              />
            </div>

            {/* City Dropdown */}
            <div>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#FF6D00]"
              >
                <option value="todos">Toda a Região</option>
                <option value="santa-cruz">Santa Cruz do Sul</option>
                <option value="vera-cruz">Vera Cruz</option>
              </select>
            </div>

            {/* Category Dropdown */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#FF6D00]"
              >
                <option value="todos">Todas as Categorias</option>
                {CATEGORIES.filter(c => c.id !== 'todos').map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Date Filter Dropdown */}
            <div>
              <select
                value={selectedDateFilter}
                onChange={(e) => setSelectedDateFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#FF6D00]"
              >
                <option value="todos">Qualquer Período</option>
                <option value="hoje">Hoje</option>
                <option value="fim-de-semana">Este Final de Semana</option>
                <option value="este-mes">Neste Mês</option>
                <option value="oktoberfest">Durante a Oktoberfest</option>
              </select>
            </div>

            {/* Checkbox: Somente Gratuitos */}
            <div className="flex items-center gap-3 px-2">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={onlyFree}
                  onChange={(e) => setOnlyFree(e.target.checked)}
                  className="w-4 h-4 rounded text-[#1B6355] border-slate-300 focus:ring-0"
                />
                <span>Apenas Rolê Free</span>
              </label>

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="ml-auto text-xs text-[#FF6D00] hover:underline font-semibold flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Limpar</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Events Grid */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-200">
              <span>Exibindo <strong>{filteredEvents.length}</strong> eventos cadastrados</span>
              <span>Santa Cruz do Sul</span>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 space-y-3 shadow-subtle">
                <p className="text-xl font-bold text-slate-900">Nenhum evento encontrado.</p>
                <p className="text-xs text-slate-500">Tente ajustar a busca ou clique no botão abaixo para resetar os filtros.</p>
                <button
                  onClick={clearFilters}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold tracking-wide"
                >
                  Resetar Filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} onPlayVideo={onPlayVideo} />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <SidebarAdBox ad={ADVERTISEMENTS.sidebarAd} />

            {/* Organizer Callout */}
            <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-md space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block">
                Produtores Culturais & Casas de Shows
              </span>
              <h3 className="text-xl font-bold text-white leading-tight">
                Divulgue seu evento gratuitamente no portal
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Milhares de pessoas consultam nossa agenda semanalmente procurando o que fazer em Santa Cruz do Sul.
              </p>
              <a
                href="/cadastrar-evento"
                className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold tracking-wide transition-colors shadow-sm"
              >
                Cadastrar Meu Evento Grátis
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
