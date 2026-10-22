import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTheater } from '../context/TheaterContext';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  Ticket, 
  Award, 
  Sparkles, 
  Share2, 
  CheckCircle2, 
  ExternalLink, 
  ShieldCheck, 
  User, 
  Users, 
  Building2,
  ChevronRight,
  Copy,
  Check
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const TheaterDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theaterShows, getShowById } = useTheater();

  const show = getShowById(id) || theaterShows.find(s => s.id === id) || theaterShows[0];

  const [copiedLink, setCopiedLink] = useState(false);
  const [activePhoto, setActivePhoto] = useState(show?.poster);

  if (!show) {
    return (
      <div className="w-full min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">Espetáculo não encontrado</h2>
        <p className="text-slate-400 mb-6 text-sm">O espetáculo que você procura não está mais em cartaz ou foi alterado.</p>
        <Link to="/teatro" className="px-5 py-2.5 rounded-xl bg-[#FF6D00] text-white font-bold text-sm">
          Ver Programação de Teatro
        </Link>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${show.title} - Teatro em Santa Cruz do Sul`,
        text: show.synopsis,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const whatsappProducerUrl = `https://api.whatsapp.com/send?phone=${show.whatsappSponsor}&text=${encodeURIComponent(show.whatsappSponsorMessage || `Olá! Gostaria de informações sobre o espetáculo ${show.title} no ${show.theater}.`)}`;

  const otherShows = theaterShows.filter(s => s.id !== show.id).slice(0, 3);

  return (
    <div className="w-full bg-[#0B0F19] text-white min-h-screen selection:bg-[#FF6D00] selection:text-white pb-24">
      
      {/* 1. Breadcrumb Bar */}
      <div className="border-b border-slate-800/80 py-3.5 px-4 sm:px-6 lg:px-8 bg-slate-950/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-400 font-medium">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-[#FF6D00] transition-colors font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar</span>
            </button>
            <span className="text-slate-600">/</span>
            <Link to="/teatro" className="hover:text-[#FF6D00] transition-colors">
              Teatro &amp; Espetáculos
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-300 truncate max-w-[200px] sm:max-w-xs">{show.shortTitle || show.title}</span>
          </div>

          <button
            onClick={handleShare}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors flex items-center gap-1.5 font-bold cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copiado!' : 'Compartilhar'}</span>
          </button>
        </div>
      </div>

      {/* 2. Hero Header with Poster & Essential Details */}
      <div className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-900 to-[#0B0F19] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Poster Aspect 2:3 */}
            <div className="lg:col-span-4 max-w-sm mx-auto lg:max-w-none w-full">
              <div className="relative aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-750 bg-slate-950 group">
                <img
                  src={activePhoto || show.poster}
                  alt={show.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=800&auto=format&fit=crop';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
                  <span className="px-3 py-1 rounded-full bg-[#FF6D00] text-white text-xs font-black uppercase tracking-wider shadow-md">
                    {show.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-950/85 backdrop-blur-md text-amber-300 text-[10px] font-bold border border-amber-400/30">
                    {show.rating}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Show Headings, Date, Venue, Tickets */}
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
              
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-slate-400">
                  <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-200 font-bold uppercase tracking-wider">
                    {show.genre}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[#FF6D00] font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    {show.duration}
                  </span>
                  <span>•</span>
                  <span>{show.city}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
                  {show.title}
                </h1>
              </div>

              {/* Date & Location Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3.5 text-left">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-[#FF6D00] shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Data &amp; Horário</span>
                    <span className="text-sm sm:text-base font-bold text-white block leading-tight">{show.date}</span>
                    <span className="text-xs text-amber-400 font-semibold">Início às {show.time}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3.5 text-left">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Local do Espetáculo</span>
                    <span className="text-sm sm:text-base font-bold text-white block leading-tight">{show.theater}</span>
                    <span className="text-xs text-slate-400 truncate block max-w-[200px]">{show.address}</span>
                  </div>
                </div>
              </div>

              {/* Action: Ticket Pricing & Buying */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-750 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                    Valores de Ingressos
                  </span>
                  <span className="text-lg sm:text-xl font-black text-amber-400 block">
                    {show.ticketPrice}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Ingressos antecipados sujeitos à virada de lote.
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  {show.ticketUrl ? (
                    <a
                      href={show.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF5500] to-[#FF6D00] hover:from-[#E65100] hover:to-[#FF5500] text-white text-xs sm:text-sm font-black shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <Ticket className="w-4 h-4" />
                      <span>Comprar Ingressos Online</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <a
                      href={whatsappProducerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current" />
                      <span>Reservar Ingressos via WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* 3. Main Content: Commercial Sponsor Slot, Synopsis, Cast, Producer & Venue */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column (8 cols): Sponsor Box, Synopsis, Cast, Rehearsal Gallery */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 3.1 Commercial Sponsor Banner Slot (Espaço Vendável para Empresas) */}
            {show.sponsor && (
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/10 border border-amber-400/40 p-6 sm:p-7 shadow-xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                        {show.sponsorTag || 'Cota Comercial Vendida'}
                      </span>
                      <span className="text-xs text-amber-300 font-semibold">Parceiro Oficial da Cultura</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-white">
                      {show.sponsor}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
                      Iniciativa que incentiva a realização de grandes espetáculos, atores e produções artísticas em Santa Cruz do Sul e região.
                    </p>
                  </div>

                  <a
                    href={whatsappProducerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
                  >
                    <span>Quero Patrocinar Espetáculos</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* 3.2 Sinopse Oficial */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                Sobre a Obra
              </span>
              <h2 className="text-2xl font-black text-white">
                Sinopse do Espetáculo
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal whitespace-pre-line">
                {show.synopsis}
              </p>
            </div>

            {/* 3.3 Ficha Artística & Elenco */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-5 shadow-xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                Equipe Artística
              </span>
              <h3 className="text-2xl font-black text-white">
                Ficha Técnica &amp; Elenco
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                    <User className="w-3.5 h-3.5" />
                    <span>Direção / Concepção</span>
                  </div>
                  <span className="text-sm font-bold text-white block">{show.director || 'Direção Teatral Profissional'}</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF6D00]">
                    <Users className="w-3.5 h-3.5" />
                    <span>Elenco Principal</span>
                  </div>
                  <span className="text-sm font-bold text-white block">{show.cast}</span>
                </div>
              </div>
            </div>

            {/* 3.4 Galeria de Fotos do Espetáculo */}
            {Array.isArray(show.gallery) && show.gallery.length > 0 && (
              <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                  Galeria de Fotos
                </span>
                <h3 className="text-2xl font-black text-white">
                  Cenas &amp; Bastidores
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {show.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePhoto(img)}
                      className={`relative aspect-video sm:aspect-square rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                        activePhoto === img ? 'border-[#FF6D00] ring-2 ring-orange-500/30' : 'border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Foto ${idx + 1}`}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=800&auto=format&fit=crop';
                        }}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column (4 cols): Producer Commercial Card, Venue Card, Other Shows */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Producer Commercial Card (Vendável para Produtores) */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 space-y-5 shadow-xl">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                  Produção Cultural Oficial
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-bold text-white">{show.producerName || 'Produção Cultural Regional'}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Realização profissional do espetáculo em Santa Cruz do Sul.
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Espetáculo com Alvará &amp; Direitos Concedidos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Descontos especiais para grupos e empresas</span>
                </div>
              </div>

              <a
                href={whatsappProducerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg hover:scale-102"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>Falar com a Produção no WhatsApp</span>
              </a>
            </div>

            {/* Venue Location Card */}
            <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                Local de Exibição
              </span>
              <h4 className="text-base font-bold text-white">{show.theater}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{show.address}</p>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(show.theater + ' ' + show.address + ' ' + show.city)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-750 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF6D00]" />
                <span>Como Chegar no Google Maps</span>
              </a>
            </div>

            {/* Other Shows in Cartaz */}
            {otherShows.length > 0 && (
              <div className="bg-[#111827] rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF6D00] block">
                  Também na Temporada
                </span>
                
                <div className="space-y-3">
                  {otherShows.map((other) => (
                    <Link
                      key={other.id}
                      to={`/teatro/${other.id}`}
                      className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 transition-all flex items-center gap-3 group"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-950 shrink-0">
                        <img
                          src={other.poster}
                          alt={other.title}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=800&auto=format&fit=crop';
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold text-[#FF6D00] uppercase block truncate">{other.category}</span>
                        <h5 className="text-xs font-bold text-white truncate group-hover:text-amber-400 transition-colors">{other.title}</h5>
                        <span className="text-[10px] text-slate-400 block">{other.date}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

    </div>
  );
};
