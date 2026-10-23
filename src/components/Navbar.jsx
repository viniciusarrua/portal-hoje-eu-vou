import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useBranding } from '../context/BrandingContext';
import { BrandLogo } from './BrandLogo';
import { NavbarWeatherPill } from './WeatherWidget';
import { 
  Search, 
  Menu, 
  X, 
  Plus, 
  ChevronDown, 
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
  Presentation,
  Utensils,
  Coffee,
  Ticket,
  MapPin,
  Trees,
  Compass,
  Info,
  Radio,
  Building2,
  Bed,
  Heart
} from 'lucide-react';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const searchInputRef = useRef(null);
  const searchDropdownRef = useRef(null);
  const dropdownTimeoutRef = useRef(null);

  const { activeBrandId } = useBranding();
  const location = useLocation();
  const navigate = useNavigate();

  // MODELO 1: VIBE & INTENÇÃO - Estrutura dos Menus de Experiência
  const vibeNavigation = [
    {
      id: 'celebrar',
      label: 'Celebrar',
      path: '/agenda?cat=show',
      desc: 'Shows, Festivais & Rolê',
      subItems: [
        { name: 'Música & Shows', path: '/agenda?cat=show', icon: Music, desc: 'Apresentações ao vivo e festivais' },
        { name: 'Cervejarias & Taprooms', path: '/gastronomia', icon: Beer, desc: 'Rota cervejeira de Santa Cruz' },
        { name: 'Rolê Free (Gratuitos)', path: '/agenda?cat=gratuitos', icon: Gift, desc: 'Programações 100% abertas ao público' },
        { name: 'Oktoberfest & Tradição', path: '/categorias/oktoberfest-tradicao', icon: Sparkles, desc: 'A maior festa alemã do RS' }
      ]
    },
    {
      id: 'saborear',
      label: 'Saborear',
      path: '/gastronomia',
      desc: 'Gastronomia & Cupons',
      subItems: [
        { name: 'Restaurantes & Almoço', path: '/gastronomia', icon: Utensils, desc: 'Culinária alemã, bistrôs e parrillas' },
        { name: 'Cafés do Túnel Verde', path: '/o-que-fazer', icon: Coffee, desc: 'Passeio gastronômico na Marechal' },
        { name: 'Cupons VIP de Clientes', path: '/estabelecimentos', icon: Ticket, desc: 'Descontos exclusivos em parceiros' }
      ]
    },
    {
      id: 'movimentar',
      label: 'Movimentar',
      path: '/saude',
      desc: 'Saúde, Fitness & Corridas',
      subItems: [
        { name: 'Guia de Saúde & Academias', path: '/saude', icon: Activity, desc: 'Musculação, crossfit e pilates' },
        { name: 'Corridas de Rua & Rústicas', path: '/agenda?cat=esportes', icon: Trophy, desc: 'Meia Maratona e corridas noturnas' },
        { name: 'Circuito Lago Dourado', path: '/pontos-turisticos', icon: Compass, desc: 'Pista de caminhada e ciclismo' }
      ]
    },
    {
      id: 'contemplar',
      label: 'Contemplar',
      path: '/pontos-turisticos',
      desc: 'Teatro, Cultura & Turismo',
      subItems: [
        { name: 'Teatro Mauá & Espetáculos', path: '/teatro', icon: Drama, desc: 'Peças teatrais e comédia' },
        { name: 'Pontos Turísticos', path: '/pontos-turisticos', icon: MapPin, desc: 'Túnel Verde, Catedral e parques' },
        { name: 'Cinema & Filmes em Cartaz', path: '/cinema', icon: Film, desc: 'Programação de cinema da cidade' },
        { name: 'Roteiro de Vera Cruz', path: '/turismo', icon: Trees, desc: 'Atrações da cidade vizinha' }
      ]
    },
    {
      id: 'inspirar',
      label: 'Inspirar',
      path: '/agenda?cat=palestras',
      desc: 'Palestras & Causas Sociais',
      subItems: [
        { name: 'Palestras & Workshops (Lúcia Helena Galvão)', path: '/agenda?cat=palestras', icon: Presentation, desc: 'Case Respira Comunicação no Teatro Mauá' },
        { name: 'Ações Sociais & Solidariedade', path: '/agenda?cat=acoes-sociais', icon: HeartHandshake, desc: 'Doação de sangue, Copame e voluntariado' }
      ]
    }
  ];

  const quickSearchTags = [
    { label: 'Lúcia Helena Galvão', query: 'lucia' },
    { label: 'Shows', query: 'show' },
    { label: 'Academias', query: 'academia' },
    { label: 'Oktoberfest', query: 'oktoberfest' },
    { label: 'Hotéis', query: 'hotel' },
    { label: 'Lago Dourado', query: 'lago' },
    { label: 'Teatro', query: 'teatro' },
    { label: 'Gratuito', query: 'gratuito' }
  ];

  const isActive = (path) => {
    if (path.includes('?')) {
      const [pathname, search] = path.split('?');
      return location.pathname === pathname && location.search.includes(search);
    }
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const handleDropdownEnter = (id) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(id);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  const handleToggleSearch = () => {
    setIsSearchDropdownOpen(!isSearchDropdownOpen);
    if (!isSearchDropdownOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/agenda?q=${encodeURIComponent(searchTerm.trim())}`);
      setIsSearchDropdownOpen(false);
      setMobileMenuOpen(false);
      setSearchTerm('');
    }
  };

  const handleTagClick = (tag) => {
    navigate(`/agenda?q=${encodeURIComponent(tag)}`);
    setIsSearchDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  // Close search popover on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchDropdownRef.current && !searchDropdownRef.current.contains(event.target)) {
        setIsSearchDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsSearchDropdownOpen(false);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className="w-full sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs transition-all">
      
      {/* 1. ANDAR SUPERIOR: BARRA UTILITÁRIA, INSTITUCIONAL & B2B */}
      <div className="bg-[#0B0F19] text-white py-2 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          
          {/* Esquerda: Região & Previsão do Tempo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF6D00] animate-pulse shrink-0" />
              <span className="font-extrabold text-white tracking-wider uppercase text-[11px]">
                Santa Cruz do Sul &amp; Vera Cruz
              </span>
            </div>
            
            <NavbarWeatherPill />
          </div>

          {/* Direita: Links Utilitários + B2B "Meu Negócio / Anuncie" */}
          <div className="flex items-center gap-4 sm:gap-5 shrink-0 text-slate-300 font-medium">
            <Link
              to="/sobre"
              className="hover:text-white transition-colors text-[11.5px] hidden md:inline"
            >
              Sobre o Portal
            </Link>

            <Link
              to="/informacoes-uteis"
              className="hover:text-white transition-colors text-[11.5px] hidden sm:inline"
            >
              Informações Úteis
            </Link>

            <Link
              to="/podcast"
              className="hover:text-white transition-colors text-[11.5px] hidden sm:inline"
            >
              Podcast
            </Link>

            <span className="text-slate-800 hidden sm:inline">|</span>

            {/* B2B Meu Negócio no Portal */}
            <Link
              to="/anuncie"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 hover:bg-orange-500/25 border border-orange-500/35 text-orange-400 hover:text-orange-300 text-[11px] font-bold transition-all shadow-xs"
            >
              <Building2 className="w-3 h-3 text-[#FF6D00]" />
              <span>Anuncie Seu Negócio</span>
            </Link>

            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-[11px] font-semibold"
              title="Acesso Gestão Respira"
            >
              <LayoutDashboard className="w-3 h-3 text-[#FF6D00]" />
              <span className="hidden xs:inline">Painel</span>
            </Link>
          </div>

        </div>
      </div>

      {/* 2. ANDAR PRINCIPAL: MENU DE NAVEGAÇÃO DE EXPERIÊNCIA (MODELO 1) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-4">
          
          {/* Esquerda: Logo Oficial Hoje Eu Vou */}
          <Link to="/" className="shrink-0 flex items-center group py-1" title="Ir para o Início">
            <BrandLogo brandId={activeBrandId} variant="compact" />
          </Link>

          {/* Centro: Navegação por Vibe & Intenção */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            
            {/* 2.1 AGENDA PRINCIPAL (Acesso direto à grade cronológica) */}
            <Link
              to="/agenda"
              className={`px-3 py-2 rounded-xl text-[13.5px] transition-all font-extrabold flex items-center gap-1.5 ${
                location.pathname === '/agenda'
                  ? 'text-white bg-[#FF6D00] shadow-sm'
                  : 'text-slate-800 hover:text-[#FF6D00] hover:bg-orange-50/70'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Agenda</span>
            </Link>

            {/* 2.2 MENUS DE VIBE (Celebrar, Saborear, Movimentar, Contemplar, Inspirar) */}
            {vibeNavigation.map((vibe) => {
              const isOpen = activeDropdown === vibe.id;
              const isCurrentActive = vibe.subItems.some(sub => isActive(sub.path));

              return (
                <div
                  key={vibe.id}
                  className="relative"
                  onMouseEnter={() => handleDropdownEnter(vibe.id)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(isOpen ? null : vibe.id)}
                    className={`px-3 py-2 rounded-xl text-[13.5px] transition-all flex items-center gap-1 font-bold ${
                      isCurrentActive
                        ? 'text-[#FF6D00] bg-orange-50/80 shadow-2xs'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/70'
                    }`}
                  >
                    <span>{vibe.label}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#FF6D00]' : 'text-slate-400'}`} />
                  </button>

                  {/* Dropdown Card */}
                  {isOpen && (
                    <div className="absolute left-0 top-full mt-1.5 w-76 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-50 animate-fadeIn space-y-1">
                      <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100 flex items-center justify-between">
                        <span>{vibe.desc}</span>
                      </div>
                      
                      {vibe.subItems.map((sub) => {
                        const IconComp = sub.icon;
                        const active = isActive(sub.path);
                        return (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            onClick={() => setActiveDropdown(null)}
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
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-xs font-bold block leading-snug group-hover:text-slate-950">
                                {sub.name}
                              </span>
                              <span className="text-[11px] text-slate-400 block truncate">
                                {sub.desc}
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* 2.3 ONDE FICAR (Hospedagem & Hotéis) */}
            <Link
              to="/hospedagens"
              className={`px-3 py-2 rounded-xl text-[13.5px] transition-all font-bold ${
                isActive('/hospedagens') || isActive('/estadia')
                  ? 'text-[#FF6D00] bg-orange-50/80 shadow-2xs'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/70'
              }`}
            >
              Onde Ficar
            </Link>

          </nav>

          {/* Direita: Busca, Loja e Botão Divulgar Evento */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* Popover de Busca Rápida */}
            <div className="relative" ref={searchDropdownRef}>
              <button
                type="button"
                onClick={handleToggleSearch}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border transition-all flex items-center justify-center shadow-2xs ${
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
                      O que você quer fazer hoje?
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
                      placeholder="Buscar shows, palestras, bares, teatros..."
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

            {/* Loja Oficial Hoje Eu Vou */}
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
            </Link>

            {/* Botão de Destaque: Divulgar Evento */}
            <Link
              to="/cadastrar-evento"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF6D00] hover:bg-[#E65100] text-white text-xs font-bold tracking-wide shadow-xs shrink-0 transition-all hover:scale-[1.02]"
              title="Cadastre seu show, evento ou espetáculo no portal"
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

      {/* 3. MENU MOBILE EXPANSÍVEL (RESPONSIVO & COMPLETO) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 p-5 space-y-4 shadow-xl animate-fade-in max-h-[85vh] overflow-y-auto">
          
          {/* Mobile Search Input */}
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar shows, palestras, bares..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#FF6D00]"
            />
          </form>

          {/* Botão Principal Agenda */}
          <Link
            to="/agenda"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#FF6D00] text-white font-extrabold text-sm shadow-sm"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Ver Agenda Completa</span>
            </div>
            <span className="text-xs uppercase font-mono bg-white/20 px-2 py-0.5 rounded">Todos</span>
          </Link>

          {/* Accordions de Vibe Mobile */}
          <div className="space-y-2">
            {vibeNavigation.map((vibe) => {
              const isOpen = openMobileSection === vibe.id;
              return (
                <div key={vibe.id} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenMobileSection(isOpen ? null : vibe.id)}
                    className="w-full flex items-center justify-between p-3 bg-slate-50 text-xs font-bold text-slate-800"
                  >
                    <span>{vibe.label} ({vibe.desc})</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="p-2 bg-white space-y-1 border-t border-slate-100">
                      {vibe.subItems.map((sub) => {
                        const IconComp = sub.icon;
                        return (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2.5 p-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-[#FF6D00] hover:bg-orange-50/60"
                          >
                            <IconComp className="w-4 h-4 text-[#FF6D00] shrink-0" />
                            <span>{sub.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Links Institucionais Mobile */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs font-bold text-slate-700">
            <Link
              to="/hospedagens"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center gap-2"
            >
              <Bed className="w-4 h-4 text-[#FF6D00]" />
              <span>Onde Ficar</span>
            </Link>

            <Link
              to="/sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center gap-2"
            >
              <Info className="w-4 h-4 text-[#FF6D00]" />
              <span>Sobre o Portal</span>
            </Link>

            <Link
              to="/informacoes-uteis"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-[#FF6D00]" />
              <span>Informações Úteis</span>
            </Link>

            <Link
              to="/podcast"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center gap-2"
            >
              <Radio className="w-4 h-4 text-[#FF6D00]" />
              <span>Podcast</span>
            </Link>
          </div>

          {/* CTA Mobile */}
          <div className="pt-2 space-y-2">
            <Link
              to="/cadastrar-evento"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Cadastrar Evento Gratuitamente</span>
            </Link>

            <Link
              to="/anuncie"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-xl bg-orange-50 text-[#FF6D00] border border-orange-200 text-xs font-bold flex items-center justify-center gap-2"
            >
              <Building2 className="w-4 h-4" />
              <span>Anuncie Seu Negócio no Portal</span>
            </Link>
          </div>

        </div>
      )}

    </header>
  );
};
