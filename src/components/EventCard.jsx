import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Heart, Share2, Play, ArrowRight, Check, Calendar } from 'lucide-react';

export const EventCard = ({ event, onPlayVideo }) => {
  const [isSaved, setIsSaved] = useState(() => {
    return localStorage.getItem(`saved_event_${event.id}`) === 'true';
  });
  const [copiedToast, setCopiedToast] = useState(false);
  const [heartAnimated, setHeartAnimated] = useState(false);

  const toggleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = !isSaved;
    setIsSaved(newState);
    setHeartAnimated(true);
    setTimeout(() => setHeartAnimated(false), 400);
    localStorage.setItem(`saved_event_${event.id}`, String(newState));
  };

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const shareText = `Confira esse evento em Santa Cruz do Sul: *${event.title}* no dia ${event.dateLabel}! Acesse: ${window.location.origin}/evento/${event.id}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2000);
  };

  const handleAddToCalendar = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const title = encodeURIComponent(event.title);
    const details = encodeURIComponent(`${event.subtitle || event.description}\n\nMais detalhes: ${window.location.origin}/evento/${event.id}`);
    const location = encodeURIComponent(`${event.location}, Santa Cruz do Sul - RS`);
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
    window.open(gCalUrl, '_blank');
  };

  // Extract date pieces
  const dateParts = (event.dateLabel || '').split(' ');
  const dayNumber = event.date ? event.date.split('-')[2] : (dateParts[0] || '12');
  const monthName = event.date ? ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'][parseInt(event.date.split('-')[1], 10) - 1] : 'OUT';

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-card hover:border-slate-300 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
      {/* Top Media Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={event.coverImage}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Contrast Gradient for Text on top */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none" />

        {/* Vibrant Date Stamp (Ticket360 Style) */}
        <div className="absolute top-3 left-3 flex flex-col items-center justify-center w-11 h-13 rounded-xl bg-white shadow-md border border-slate-100 overflow-hidden z-10">
          <span className={`w-full text-white text-[9px] font-bold uppercase text-center py-0.5 tracking-wider ${event.isFree ? 'bg-emerald-800' : 'bg-[#FF5500]'}`}>
            {monthName}
          </span>
          <span className="text-base font-bold leading-none mt-1 text-slate-950">
            {dayNumber}
          </span>
          <span className="text-[8px] font-semibold text-slate-400 uppercase mt-0.5">
            2026
          </span>
        </div>

        {/* Badges alongside date */}
        <div className="absolute top-3 left-16 flex flex-wrap gap-1 items-center z-10">
          <span className="px-2 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider uppercase">
            {event.categoryName}
          </span>
          {event.isFree ? (
            <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold tracking-wider uppercase shadow-xs">
              Rolê Free
            </span>
          ) : event.badge ? (
            <span className="px-2 py-0.5 rounded-full bg-[#FF5500] text-white text-[10px] font-bold tracking-wider uppercase shadow-xs">
              {event.badge.replace(/[★🌿👑🏁]/g, '').trim()}
            </span>
          ) : null}
        </div>

        {/* Action icons (Top Right: Calendar, Favorite, Share) */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          <button
            onClick={handleAddToCalendar}
            title="Salvar no Google Agenda"
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-[#FF5500] backdrop-blur-md flex items-center justify-center transition-all shadow-xs"
          >
            <Calendar className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={toggleSave}
            title={isSaved ? 'Remover dos favoritos' : 'Salvar evento'}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all backdrop-blur-md shadow-xs ${
              heartAnimated ? 'animate-spring' : ''
            } ${
              isSaved
                ? 'bg-rose-500 text-white'
                : 'bg-white/90 hover:bg-white text-slate-700 hover:text-rose-600'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={handleShare}
            title="Compartilhar via WhatsApp"
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-md text-slate-700 hover:text-emerald-700 flex items-center justify-center transition-all shadow-xs"
          >
            {copiedToast ? <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" /> : <Share2 className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Play teaser trigger if video exists */}
        {event.videoTeaserId && onPlayVideo && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onPlayVideo(event.videoTeaserId, event.title);
            }}
            className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/95 hover:bg-white text-slate-900 text-[11px] font-bold flex items-center gap-1 shadow-md backdrop-blur-md transition-all hover:scale-105 z-10"
          >
            <div className="w-3.5 h-3.5 rounded-full bg-[#FF5500] text-white flex items-center justify-center">
              <Play className="w-2 h-2 fill-current ml-0.5" />
            </div>
            <span>Vídeo</span>
          </button>
        )}

        {/* Date Tag label (Bottom Left) */}
        <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white text-[11px] font-medium z-10 flex items-center gap-1">
          <Calendar className="w-3 h-3 text-amber-400" />
          <span>{event.dateLabel.split('(')[0]}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between bg-white space-y-3">
        <div className="space-y-1.5">
          {/* Location & Venue */}
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>

            {event.city && (
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                event.city === 'Vera Cruz'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-slate-100 text-slate-600'
              }`}>
                {event.city === 'Vera Cruz' ? 'Vera Cruz' : 'Santa Cruz'}
              </span>
            )}

            {event.location.toLowerCase().includes('heilige') && (
              <Link
                to="/anunciante/heilige-pocket"
                className="px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 text-[10px] font-bold hover:bg-orange-100 transition-colors shrink-0"
              >
                Ver Pub
              </Link>
            )}
            {event.location.toLowerCase().includes('hunsrück') && (
              <Link
                to="/anunciante/hunsruck-taproom"
                className="px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 text-[10px] font-bold hover:bg-orange-100 transition-colors shrink-0"
              >
                Ver Taproom
              </Link>
            )}
            {event.location.toLowerCase().includes('centenário') && (
              <Link
                to="/anunciante/restaurante-centenario"
                className="px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 text-[10px] font-bold hover:bg-orange-100 transition-colors shrink-0"
              >
                Ver Local
              </Link>
            )}
          </div>

          {/* Title */}
          <Link to={`/evento/${event.id}`} className="block">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#FF5500] transition-colors leading-snug line-clamp-2">
              {event.title}
            </h3>
          </Link>

          {/* Subtitle / Description */}
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {event.subtitle || event.description}
          </p>
        </div>

        {/* Bottom Bar: Price & Clean, Non-Overflowing Button */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block tracking-wider leading-none mb-1">Entrada</span>
            <span className={`text-sm font-bold truncate block ${event.isFree ? 'text-emerald-700' : 'text-slate-900'}`}>
              {event.price.split('(')[0]}
            </span>
          </div>

          <Link
            to={`/evento/${event.id}`}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1 shrink-0 shadow-xs ${
              event.isFree
                ? 'bg-[#082F24] hover:bg-[#0D3B2E] text-[#00E599]'
                : 'btn-flame'
            }`}
          >
            <span>{event.isFree ? 'Ver Grátis' : 'Ingressos'}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
};
