import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventsContext';
import { EVENTS } from '../data/events';
import { EventCard } from '../components/EventCard';
import { VideoConviteSection } from '../components/VideoConviteSection';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Ticket, 
  Share2, 
  Heart, 
  Play, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight,
  ExternalLink,
  Check
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const EventDetailPage = ({ onPlayVideo, forcedId }) => {
  const params = useParams();
  const id = forcedId || params.id || params.slug;
  const navigate = useNavigate();
  const { events } = useEvents();
  const allEvents = events && events.length > 0 ? events : EVENTS;
  const event = allEvents.find(e => e.id === id || e.slug === id) || allEvents[0];

  const directShareUrl = `${window.location.origin}/${event?.slug || event?.id || 'evento'}`;

  const [isSaved, setIsSaved] = useState(() => {
    return localStorage.getItem(`saved_event_${event.id}`) === 'true';
  });
  const [toastMessage, setToastMessage] = useState('');

  const toggleSave = () => {
    const newState = !isSaved;
    setIsSaved(newState);
    localStorage.setItem(`saved_event_${event.id}`, String(newState));
    setToastMessage(newState ? 'Evento salvo nos seus favoritos!' : 'Evento removido dos favoritos.');
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${event.title} - Santa Cruz do Sul`,
        text: `Olha esse evento incrível em Santa Cruz do Sul: *${event.title}* no dia ${event.dateLabel}!`,
        url: directShareUrl,
      }).catch(() => {});
    } else {
      const shareText = `Olha esse evento incrível em Santa Cruz do Sul: *${event.title}* no dia ${event.dateLabel}! Acesse: ${directShareUrl}`;
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
    }
  };

  const handleAddToCalendar = () => {
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${event.isoDate?.replace(/-/g, '') || '20261024'}T120000Z/${event.isoDate?.replace(/-/g, '') || '20261024'}T230000Z&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location + ', ' + event.address)}`;
    window.open(googleCalendarUrl, '_blank');
  };

  const relatedEvents = allEvents.filter(e => e.id !== event.id && (e.category === event.category || e.isFeatured)).slice(0, 3);

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen text-slate-900 pb-16 selection:bg-[#FF6D00] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-stone-900 text-white text-xs font-semibold shadow-xl flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Breadcrumb Bar */}
      <div className="border-b border-[#ECE3D5] py-3 px-4 sm:px-6 lg:px-8 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover:text-[#0C5C32] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para a Agenda</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleSave}
              className={`p-2 rounded-full border transition-all ${
                isSaved ? 'bg-rose-500 border-rose-500 text-white' : 'bg-white border-[#ECE3D5] text-stone-700 hover:bg-stone-50'
              }`}
              title="Salvar evento"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-white border border-[#ECE3D5] text-stone-700 hover:text-emerald-600 hover:bg-stone-50 transition-colors"
              title="Compartilhar no WhatsApp"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Cover Frame */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative w-full aspect-[21/9] sm:aspect-[21/8] bg-stone-900 rounded-3xl overflow-hidden shadow-xl border border-[#ECE3D5]">
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-stone-950/10" />

          {/* Badges on Cover */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {event.sponsored && (
              <span className="px-3 py-1 rounded-full bg-[#FF6D00] text-white text-xs font-black tracking-wide uppercase text-[10px] shadow-sm flex items-center gap-1">
                ★ Evento Pago Oficial
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-stone-900/80 backdrop-blur-md text-white text-xs font-semibold tracking-wide">
              {event.categoryName}
            </span>
            {event.isFree ? (
              <span className="px-3 py-1 rounded-full bg-[#0C5C32] text-white text-xs font-bold tracking-wide uppercase text-[10px]">
                Entrada Franca
              </span>
            ) : null}
          </div>

          {/* Teaser Video button on Cover */}
          {event.videoTeaserId && onPlayVideo && (
            <button
              onClick={() => onPlayVideo(event.videoTeaserId, event.title)}
              className="absolute bottom-4 right-4 px-4 py-2.5 rounded-full bg-white/95 text-stone-900 text-xs font-semibold flex items-center gap-2 hover:bg-stone-50 transition-all shadow-lg"
            >
              <Play className="w-4 h-4 fill-current text-[#0C5C32] ml-0.5" />
              <span>Ver Vídeo do Evento</span>
            </button>
          )}

          {/* Bottom Title on Cover */}
          <div className="absolute bottom-4 left-4 right-4 max-w-4xl text-white">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight drop-shadow-md">
              {event.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Schedule, Description, Lineup, Map */}
          <div className="lg:col-span-8 space-y-6">
            {/* Quick Meta Strip */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase block">
                  Data & Horário
                </span>
                <span className="text-lg font-bold text-slate-900 block mt-0.5">
                  {event.dateLabel}
                </span>
                <span className="text-xs text-slate-500 font-normal">{event.time}</span>
              </div>

              <div>
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase block">
                  Localização
                </span>
                <span className="text-lg font-bold text-slate-900 block mt-0.5 line-clamp-1">
                  {event.location}
                </span>
                <span className="text-xs text-slate-500 line-clamp-1">{event.address}</span>
              </div>

              <div>
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase block">
                  Ingressos
                </span>
                <span className="text-lg font-bold text-emerald-700 block mt-0.5">
                  {event.price.split('(')[0]}
                </span>
                <span className="text-xs text-slate-500">Disponibilidade confirmada</span>
              </div>
            </div>

            {/* Vídeo Convite Oficial do Evento */}
            <VideoConviteSection
              videoUrl={event.videoUrl || event.videoTeaserId}
              videoId={event.videoTeaserId || event.videoId}
              title={event.title}
              subtitle={event.videoConviteNote || `Confira a chamada especial em vídeo convidando o público de Santa Cruz do Sul e região para ${event.title}!`}
              inviterName={event.organizer || event.title}
              eventDate={event.dateLabel}
              eventVenue={event.location}
              shareUrl={directShareUrl}
              onPlayVideo={onPlayVideo}
              theme="light"
            />

            {/* Editorial Overview */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-4">
              <span className="text-xs font-bold tracking-wider text-emerald-700 uppercase block">
                Cobertura Editorial
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Sobre a atração
              </h2>
              <p className="text-base text-slate-600 leading-relaxed whitespace-pre-line font-normal">
                {event.description}
              </p>

              {event.highlights && (
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <h3 className="text-base font-bold text-slate-900">
                    O que você vai encontrar:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {event.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Lineup Hour by Hour */}
            {event.lineup && event.lineup.length > 0 && (
              <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-4">
                <span className="text-xs font-bold tracking-wider text-emerald-700 uppercase block">
                  Programação Oficial
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Cronograma das atrações
                </h2>
                <div className="space-y-2 pt-1">
                  {event.lineup.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center gap-3.5"
                    >
                      <span className="px-2.5 py-1 bg-white text-slate-800 font-mono font-semibold text-xs rounded border border-slate-200">
                        {item.time}
                      </span>
                      <span className="text-sm font-semibold text-slate-800">
                        {item.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Map & Venue Location */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h2 className="text-xl font-bold text-slate-900">
                  Localização & Acesso
                </h2>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(event.location + ', ' + event.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <p className="text-sm text-slate-600">
                <strong>{event.location}</strong> — {event.address}
              </p>

              {event.location.toLowerCase().includes('heilige') && (
                <div className="p-4 bg-amber-50/70 border border-amber-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4">
                  <div className="space-y-0.5">
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">
                      Local Parceiro Master
                    </span>
                    <h4 className="text-base font-bold text-slate-900">
                      Cervejaria Heilige Pocket Pub
                    </h4>
                    <p className="text-xs text-slate-600">
                      Conheça a história, torneiras de chopp artesanal e assista ao vídeo tour do pub.
                    </p>
                  </div>
                  <Link
                    to="/anunciante/heilige-pocket"
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 self-start sm:self-center shadow-xs"
                  >
                    <span>Conhecer o Local</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Action Box (Tickets, Calendar, WhatsApp) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-subtle space-y-4 sticky top-24">
              <div className="border-b border-slate-100 pb-3">
                <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase block">
                  Garanta seu lugar
                </span>
                <span className="text-3xl font-extrabold text-slate-900 block mt-0.5">
                  {event.price}
                </span>
                <span className="text-xs text-slate-500">
                  Organização: {event.organizer}
                </span>
              </div>

              <div className="space-y-2.5">
                <a
                  href={event.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 px-4 rounded-xl text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide transition-all shadow-sm flex items-center justify-center gap-2 ${
                    event.isFree
                      ? 'bg-[#1B6355] hover:bg-[#13493E]'
                      : 'bg-[#FF6D00] hover:bg-[#E65100]'
                  }`}
                >
                  <Ticket className="w-4 h-4" />
                  <span>{event.isFree ? 'Entrada Franca / Mais Detalhes' : 'Comprar Ingressos Oficiais'}</span>
                </a>

                <button
                  onClick={handleAddToCalendar}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-emerald-700" />
                  <span>Adicionar ao Google Agenda</span>
                </button>

                <button
                  onClick={handleShare}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200 transition-colors flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current text-emerald-600" />
                  <span>Convidar amigos no WhatsApp</span>
                </button>
              </div>

              {event.sponsored && (
                <div className="pt-3 border-t border-slate-100 text-center space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Apoio Oficial
                  </span>
                  <p className="text-xs text-slate-700 font-semibold">
                    {event.sponsorName}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Events Carousel */}
        {relatedEvents.length > 0 && (
          <div className="mt-16 pt-10 border-t border-slate-200/80 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Você também pode gostar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedEvents.map((item) => (
                <EventCard key={item.id} event={item} onPlayVideo={onPlayVideo} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
