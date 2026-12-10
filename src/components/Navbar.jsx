import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useBranding } from '../context/BrandingContext';
import { BrandLogo } from './BrandLogo';
import { NavbarWeatherPill } from './WeatherWidget';
import { InstagramIcon, YoutubeIcon, FacebookIcon } from './SocialIcons';
import { 
  Search, 
  Menu, 
  X, 
  Plus, 
  ChevronDown, 
  ChevronRight, 
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
  Music,
  Film,
  Drama,
  Beer,
  Gift,
  Trophy,
  Activity,
  HeartHandshake,
  Presentation
} from 'lucide-react';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAgendaOpen, setMobileAgendaOpen] = useState(true);
  const [isAgendaDropdownOpen, setIsAgendaDropdownOpen] = useState(false);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const searchInputRef = useRef(null);
  const searchDropdownRef = useRef(null);
  const agendaDropdownRef = useRef(null);
  const agendaTimeoutRef = useRef(null);

  const { activeBrandId } = useBranding();
  const location = useLocation();
  const navigate = useNavigate();

  // Dropdown items for "Agenda"
  const agendaSubItems = [
    { name: 'Todos os Eventos', path: '/agenda', icon: Sparkles, desc: 'Programação completa da região' },
    { name: 'Música & Shows', path: '/agenda?cat=show', icon: Music, desc: 'Apresentações e bandas ao vivo' },
    { name: 'Esportes & Corridas', path: '/agenda?cat=esportes', icon: Trophy, desc: 'Corridas de rua, rústicas e maratonas' },
    { name: 'Palestras & Workshops', path: '/agenda?cat=palestras', icon: Presentation, desc: 'Negócios e desenvolvimento pessoal' },
    { name: 'Ações Sociais & Doações', path: '/agenda?cat=acoes-sociais', icon: HeartHandshake, desc: 'Doação de sangue e causas solidárias' },
    { name: 'Cinema & Filmes em Cartaz', path: '/cinema', icon: Film, desc: 'Lançamentos e salas de cinema' },
    { name: 'Teatro & Stand Up', path: '/teatro', icon: Drama, desc: 'Peças, comédia e palcos' },
    { name: 'Oktoberfest & Tradição', path: '/categorias/oktoberfest-tradicao', icon: Beer, desc: 'A maior festa alemã do RS' },
    { name: 'Rolê Free (Gratuitos)', path: '/agenda?cat=gratuitos', icon: Gift, desc: 'Eventos 100% gratuitos' },
  ];

  // Main navigation items
  const mainNavItems = [
    { name: 'Pontos Turísticos', path: '/pontos-turisticos' },
    { name: 'Gastronomia', path: '/gastronomia' },
    { name: 'Saúde', path: '/saude' },
    { name: 'Estadia', path: '/estadia' },
    { name: 'Podcast', path: '/podcast' },
    { name: 'Blog', path: '/blog' },
    { name: 'Anuncie Aqui', path: '/anuncie' },
  ];

  const quickSearchTags = [
    { label: 'Shows', query: 'show' },
    { label: 'Oktoberfest', query: 'oktoberfest' },
    { label: 'Hotéis & Airbnb', query: 'hotel' },
    { label: 'Stand Up', query: 'comedia' },
    { label: 'Lago Dourado', query: 'lago' },
    { label: 'Cinema', query: 'cinema' },
    { label: 'Gratuito', query: 'gratuito' }
  ];

  const isActive = (path) => {
    if (path.includes('?')) {
      const [pathname, search] = path.split('?');
      return location.pathname === pathname && location.search.includes(search);
    }
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const isAgendaActive = () => {
    return (
      location.pathname === '/agenda' ||
      location.pathname === '/cinema' ||
      location.pathname === '/teatro' ||
      location.pathname.startsWith('/categorias/oktoberfest') ||
      location.pathname.startsWith('/evento/')
    );
  };

  // Agenda Dropdown hover helpers
  const handleAgendaMouseEnter = () => {
    if (agendaTimeoutRef.current) clearTimeout(agendaTimeoutRef.current);
    setIsAgendaDropdownOpen(true);
  };

  const handleAgendaMouseLeave = () => {
    agendaTimeoutRef.current = setTimeout(() => {
      setIsAgendaDropdownOpen(false);
    }, 150);
  };

  // Search submit
  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/agenda?q=${encodeURIComponent(searchTerm.trim())}`);
      setIsSearchDropdownOpen(false);
      setSearchTerm('');
    }
  };

  const handleTagClick = (tagQuery) => {
    navigate(`/agenda?q=${encodeURIComponent(tagQuery)}`);
    setIsSearchDropdownOpen(false);
    setSearchTerm('');
  };

  // Toggle search dropdown
  const handleToggleSearch = () => {
    setIsSearchDropdownOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => {
          if (searchInputRef.current) searchInputRef.current.focus();
        }, 50);
      }
      return next;
    });
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchDropdownRef.current && !searchDropdownRef.current.contains(event.target)) {
        setIsSearchDropdownOpen(false);
      }
      if (agendaDropdownRef.current && !agendaDropdownRef.current.contains(event.target)) {
        setIsAgendaDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close on route change
  useEffect(() => {
    setIsSearchDropdownOpen(false);
    setIsAgendaDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className="w-full sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs transition-all">
      
      {/* 1. Top Ribbon: City Badge, Live Weather & Agência Respira Branding */}
      <div className="bg-[#0B0F19] text-white py-2 sm:py-2.5 px-3 sm:px-6 lg:px-8 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Left: City Badge & Live Weather Pill */}
          <div className="flex items-center gap-2 sm:gap-3 text-xs shrink-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FF6D00] animate-pulse shrink-0" />
              <span className="font-extrabold text-white tracking-wider uppercase text-[10px] sm:text-xs">
                <span className="hidden sm:inline">SANTA CRUZ DO SUL, VERA CRUZ &amp; REGIÃO</span>
                <span className="sm:hidden">SANTA CRUZ DO SUL</span>
              </span>
            </div>
            
            <NavbarWeatherPill />
          </div>

          {/* Right: Social Media, Utility Links, Agency Signature & Admin Link */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Redes Sociais Oficiais */}
            <div className="flex items-center gap-1.5 sm:border-r sm:border-slate-800 sm:pr-3">
              <a
                href="https://instagram.com/respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/10 hover:bg-[#FF6D00] text-slate-300 hover:text-white flex items-center justify-center transition-all hover:scale-110"
                title="Siga no Instagram"
              >
                <InstagramIcon className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
              </a>
              <a
                href="https://facebook.com/Respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/10 hover:bg-[#FF6D00] text-slate-300 hover:text-white flex items-center justify-center transition-all hover:scale-110"
                title="Siga no Facebook"
              >
                <FacebookIcon className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
              </a>
              <a
                href="https://youtube.com/@respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/10 hover:bg-[#FF6D00] text-slate-300 hover:text-white flex items-center justify-center transition-all hover:scale-110"
                title="Inscreva-se no YouTube"
              >
                <YoutubeIcon className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
              </a>
            </div>

            <Link
              to="/sobre"
              className="text-slate-300 hover:text-white transition-colors text-[11px] font-medium hidden md:inline"
            >
              Sobre o Portal
            </Link>

            <Link
              to="/informacoes-uteis"
              className="text-slate-300 hover:text-white transition-colors text-[11px] font-medium hidden sm:inline"
            >
              Informações Úteis
            </Link>

            <span className="text-slate-800 hidden sm:inline">|</span>

            {/* Criação e Gestão (Oculto no mobile para eliminar poluição visual) */}
            <div className="hidden sm:flex items-center gap-2 sm:gap-2.5">
              <span className="text-slate-300 text-[11px] sm:text-xs font-medium tracking-wide">
                Criação e Gestão:
              </span>
              <a
                href="https://respiracomunicacao.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center hover:opacity-85 transition-opacity"
                title="Respira Comunicação - Criação e Gestão Oficial"
              >
                <img
                  src="./respira-logo.svg"
                  alt="Respira Comunicação"
                  className="h-6 sm:h-7 w-auto object-contain hover:scale-105 transition-transform"
                />
              </a>
            </div>

            <span className="text-slate-800 hidden sm:inline">|</span>

            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-xs font-semibold"
              title="Acesso Gestão Respira"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#FF6D00]" />
              <span>Painel</span>
            </Link>
          </div>

        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Left: Brand Logo */}
          <Link to="/" className="shrink-0 flex items-center group py-1" title="Ir para o Início">
            <BrandLogo brandId={activeBrandId} variant="compact" />
          </Link>

          {/* Center: Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* 2.1 Agenda with Dropdown Menu */}
            <div 
              className="relative"
              ref={agendaDropdownRef}
              onMouseEnter={handleAgendaMouseEnter}
              onMouseLeave={handleAgendaMouseLeave}
            >
              <button
                type="button"
                onClick={() => setIsAgendaDropdownOpen(!isAgendaDropdownOpen)}
                className={`px-3 py-2 rounded-xl text-[13.5px] transition-all flex items-center gap-1 font-semibold ${
                  isAgendaActive()
                    ? 'text-[#FF6D00] font-bold bg-orange-50/80 shadow-2xs'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/70'
                }`}
              >
                <span>Agenda</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isAgendaDropdownOpen ? 'rotate-180 text-[#FF6D00]' : 'text-slate-400'}`} />
              </button>

              {/* Agenda Floating Dropdown Card */}
              {isAgendaDropdownOpen && (
                <div className="absolute left-0 top-full mt-1.5 w-72 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-50 animate-fadeIn space-y-1">
                  <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    Categorias da Agenda
                  </div>
                  {agendaSubItems.map((item) => {
                    const active = isActive(item.path);
                    const IconComponent = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setIsAgendaDropdownOpen(false)}
                        className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors group ${
                          active 
                            ? 'bg-orange-50/80 text-[#FF6D00]' 
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className={`p-2 rounded-lg shrink-0 transition-colors ${
                          active 
                            ? 'bg-[#FF6D00] text-white' 
                            : 'bg-slate-100 group-hover:bg-orange-100/80 text-slate-700 group-hover:text-[#FF6D00]'
                        }`}>
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs font-bold block leading-snug group-hover:text-slate-950">
                            {item.name}
                          </span>
                          <span className="text-[11px] text-slate-400 block truncate">
                            {item.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2.2 Other Main Nav Items */}
            {mainNavItems.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-xl text-[13.5px] transition-all relative whitespace-nowrap ${
                    active
                      ? 'text-[#FF6D00] font-bold bg-orange-50/80 shadow-2xs'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/70 font-semibold'
                  }`}
                >
                  <span>{link.name}</span>
                  {active && (
                    <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-[#FF6D00] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons: Search Dropdown, Store Icon, Divulgar Evento CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* Search Dropdown Trigger & Popover */}
            <div className="relative" ref={searchDropdownRef}>
              <button
                type="button"
                onClick={handleToggleSearch}
                className={`w-10 h-10 rounded-full border transition-all flex items-center justify-center shadow-2xs ${
                  isSearchDropdownOpen
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-[#FF6D00] border-slate-200 hover:border-orange-200'
                }`}
                title="Buscar no portal"
                aria-label="Abrir busca"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Floating Search Dropdown */}
              {isSearchDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 sm:w-88 bg-white border border-slate-200 rounded-2xl shadow-xl p-4 z-50 animate-fadeIn space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      O que você procura hoje?
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsSearchDropdownOpen(false)}
                      className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                      title="Fechar busca"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Buscar shows, filmes, bares, locais..."
                      className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF6D00] focus:bg-white shadow-inner transition-all"
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setIsSearchDropdownOpen(false);
                      }}
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        onClick={() => setSearchTerm('')}
                        className="absolute right-3 text-slate-400 hover:text-slate-700 p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </form>

                  {/* Quick Filter Tags */}
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 block mb-2 uppercase tracking-wider">
                      Buscas Populares:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {quickSearchTags.map((tag) => (
                        <button
                          key={tag.label}
                          type="button"
                          onClick={() => handleTagClick(tag.query)}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-orange-50 hover:text-[#FF6D00] text-slate-700 text-[11px] font-semibold transition-colors"
                        >
                          #{tag.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Official Store Link / Icon */}
            <Link
              to="/loja"
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-full border transition-all shadow-2xs ${
                location.pathname === '/loja' || location.pathname === '/produtos'
                  ? 'bg-[#FF6D00] text-white border-[#FF6D00]'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-800 hover:text-[#FF6D00] border-slate-200 hover:border-orange-200'
              }`}
              title="Loja Oficial de Produtos da Marca Hoje Eu Vou"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="text-xs font-bold hidden sm:inline">Loja</span>
              <span className="w-2 h-2 rounded-full bg-[#FF6D00] sm:hidden" />
            </Link>

            {/* CTA Button: Divulgar Evento */}
            <Link
              to="/cadastrar-evento"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl btn-flame text-xs font-bold tracking-wide shadow-xs shrink-0"
              title="Cadastre seu show ou programação gratuitamente"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Divulgar Evento</span>
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </div>

      {/* 3. Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 p-5 space-y-4 shadow-xl animate-fade-in max-h-[85vh] overflow-y-auto">
          
          {/* Mobile Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar shows, filmes, locais..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#FF6D00]"
            />
          </form>

          {/* Agenda Accordion */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileAgendaOpen(!mobileAgendaOpen)}
              className="w-full flex items-center justify-between p-3.5 bg-slate-50 font-bold text-sm text-slate-900"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF6D00]" />
                <span>Agenda de Eventos</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileAgendaOpen ? 'rotate-180' : ''}`} />
            </button>

            {mobileAgendaOpen && (
              <div className="p-2 space-y-1 bg-white border-t border-slate-100">
                {agendaSubItems.map((sub) => (
                  <Link
                    key={sub.name}
                    to={sub.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      isActive(sub.path)
                        ? 'text-[#FF6D00] bg-orange-50 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{sub.name}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Direct Nav links */}
          <div className="space-y-1">
            {mainNavItems.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors ${
                  isActive(link.path)
                    ? 'text-[#FF6D00] bg-orange-50 font-bold'
                    : 'text-slate-800 hover:bg-slate-50 font-semibold'
                }`}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}

            {/* Sobre e Informações Úteis no Mobile */}
            <Link
              to="/sobre"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors ${
                location.pathname === '/sobre'
                  ? 'text-[#FF6D00] bg-orange-50 font-bold'
                  : 'text-slate-800 hover:bg-slate-50 font-semibold'
              }`}
            >
              <span>Sobre o Portal</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>

            <Link
              to="/informacoes-uteis"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors ${
                location.pathname === '/informacoes-uteis'
                  ? 'text-[#FF6D00] bg-orange-50 font-bold'
                  : 'text-slate-800 hover:bg-slate-50 font-semibold'
              }`}
            >
              <span>Informações Úteis</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>

            {/* Official Store in Mobile */}
            <Link
              to="/loja"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors ${
                location.pathname === '/loja'
                  ? 'text-[#FF6D00] bg-orange-50 font-bold'
                  : 'text-slate-800 hover:bg-slate-50 font-semibold'
              }`}
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#FF6D00]" />
                <span>Loja Oficial da Marca</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-white uppercase">
                Produtos
              </span>
            </Link>
          </div>

          {/* Social Icons no Mobile */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Redes Sociais</span>
            <div className="flex items-center gap-2">
              <a
                href="https://instagram.com/respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white shadow-xs border border-slate-200 text-slate-700 hover:text-[#FF6D00] flex items-center justify-center transition-colors"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/Respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white shadow-xs border border-slate-200 text-slate-700 hover:text-[#FF6D00] flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com/@respiracomunicacao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white shadow-xs border border-slate-200 text-slate-700 hover:text-[#FF6D00] flex items-center justify-center transition-colors"
                title="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Action CTAs in Mobile */}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to="/cadastrar-evento"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-center text-xs font-bold uppercase tracking-wider shadow-sm transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Divulgar Meu Evento Grátis</span>
            </Link>
            <Link
              to="/anuncie"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-center text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Anuncie Aqui • Mídia Kit
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};