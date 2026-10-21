import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Sparkles, ArrowRight, Flame, Ticket, CheckCircle2, Calendar } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';

// Curated events happening TODAY
export const TODAY_EVENTS = [
  {
    id: 'today-lago-sunset',
    title: 'Pôr do Sol & Chimarrão no Lago Dourado',
    timeLabel: 'Hoje a partir das 17:00',
    category: 'Lazer & Natureza',
    period: 'tarde',
    isFree: true,
    location: 'Lago Dourado • Pista de 6km',
    city: 'Santa Cruz do Sul',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    description: 'Encontro para caminhada, pedal e roda de chimarrão com o reflexo do pôr do sol no maior espelho d\'água da região.',
    actionUrl: '/pontos-turisticos',
    actionText: 'Como Chegar',
    badge: 'Rolê Free'
  },
  {
    id: 'today-heilige-live',
    title: 'Happy Hour Cervejeiro & Rock Acústico',
    timeLabel: 'Hoje a partir das 18:30',
    category: 'Gastronomia & Música',
    period: 'noite',
    isFree: false,
    location: 'Heilige Pocket Pub • Rua Marechal Floriano',
    city: 'Santa Cruz do Sul',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop',
    description: '16 torneiras de chopp artesanal fresco direto da câmara fria, petiscos no pão de malte e som ao vivo no centro.',
    actionUrl: '/anunciante/heilige-pocket',
    actionText: 'Reservar Mesa',
    badge: 'Chopp em Dobro até 20h'
  },
  {
    id: 'today-filmes-cartaz',
    timeLabel: 'Hoje sessões às 14h, 17h, 20h30',
    title: 'Sessões de Cinema em Cartaz Hoje',
    category: 'Filmes & Pipoca',
    period: 'todos',
    isFree: false,
    location: 'Salas de Exibição de Santa Cruz',
    city: 'Santa Cruz do Sul',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop',
    description: 'Grandes lançamentos em cartaz hoje com som imersivo e bomboniere completa.',
    actionUrl: '/cinema',
    actionText: 'Ver Filmes de Hoje',
    badge: 'Filmes em Cartaz'
  },
  {
    id: 'today-teatro-standup',
    title: 'Noite de Comédia Stand-Up no Teatro Mauá',
    timeLabel: 'Hoje às 20:30 (Abertura 19h30)',
    category: 'Teatro & Humor',
    period: 'noite',
    isFree: false,
    location: 'Teatro Mauá • Centro',
    city: 'Santa Cruz do Sul',
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=800&auto=format&fit=crop',
    description: 'Apresentação de comédia com elenco regional. Ingressos antecipados ou na bilheteria do teatro.',
    actionUrl: '/teatro',
    actionText: 'Garantir Ingressos',
    badge: 'Últimos Ingressos'
  },
  {
    id: 'today-tunel-verde',
    title: 'Passeio Noturno sob as Luzes do Túnel Verde',
    timeLabel: 'Hoje das 18h às 23h',
    category: 'Passeio Urbano',
    period: 'noite',
    isFree: true,
    location: 'Rua Marechal Floriano (Túnel Verde)',
    city: 'Santa Cruz do Sul',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=800&auto=format&fit=crop',
    description: 'Cafés ao ar livre, bistrôs iluminados e caminhada sob a copa centenária das tipuanas no coração da cidade.',
    actionUrl: '/o-que-fazer',
    actionText: 'Roteiro Noturno',
    badge: 'Gratuito'
  },
  {
    id: 'today-vera-cruz',
    title: 'Feira Gastronômica & Colonial de Vera Cruz',
    timeLabel: 'Hoje das 16h às 21h',
    category: 'Feira & Gastronomia',
    period: 'tarde',
    isFree: true,
    location: 'Praça Central de Vera Cruz',
    city: 'Vera Cruz',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop',
    description: 'Cucas coloniais saídas da hora, queijos artesanais, chopp local e música ambiente na cidade vizinha.',
    actionUrl: '/agenda?cat=gastronomia',
    actionText: 'Ver Detalhes',
    badge: 'Regional'
  }
];

export const TodayEventsSection = ({ title, subtitle }) => {
  const [activeFilter, setActiveFilter] = useState('todos');

  const filteredEvents = activeFilter === 'todos'
    ? TODAY_EVENTS
    : activeFilter === 'gratis'
    ? TODAY_EVENTS.filter((e) => e.isFree)
    : TODAY_EVENTS.filter((e) => e.period === activeFilter);

  // Get current formatted day
  const todayDateString = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  }).format(new Date());

  const capitalizedDate = todayDateString.charAt(0).toUpperCase() + todayDateString.slice(1);

  return (
    <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
        
        {/* Header: Title "É Hoje que Eu Vou" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-slate-100 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#FF6D00] text-white text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                Acontecendo Hoje
              </span>
              <span className="text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                {capitalizedDate}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight flex items-center gap-2">
              <span>{title || 'É Hoje que Eu Vou'}</span>
              <Flame className="w-7 h-7 text-[#FF6D00] fill-current" />
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl font-normal leading-relaxed">
              {subtitle || 'Programação confirmada para o dia de hoje em Santa Cruz do Sul, Vera Cruz e região para você não perder nenhum rolê!'}
            </p>
          </div>

          {/* Quick Time Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setActiveFilter('todos')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeFilter === 'todos'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              Todos de Hoje ({TODAY_EVENTS.length})
            </button>
            <button
              onClick={() => setActiveFilter('tarde')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeFilter === 'tarde'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              Tarde &amp; Pôr do Sol
            </button>
            <button
              onClick={() => setActiveFilter('noite')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeFilter === 'noite'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              Noite
            </button>
            <button
              onClick={() => setActiveFilter('gratis')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeFilter === 'gratis'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              Rolê Free
            </button>
          </div>
        </div>

        {/* Events Grid of Today */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 relative z-10">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xs hover:shadow-card hover:border-slate-300 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                {/* Photo & Badges */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                      {event.category}
                    </span>
                    {event.badge && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                        event.isFree ? 'bg-emerald-500 text-white' : 'bg-[#FF6D00] text-white'
                      }`}>
                        {event.badge}
                      </span>
                    )}
                  </div>

                  {/* Time Pill Overlay */}
                  <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-black/85 backdrop-blur-md text-amber-300 font-bold text-xs flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{event.timeLabel}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#FF6D00] transition-colors leading-snug line-clamp-1">
                    {event.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {event.description}
                  </p>

                  <div className="pt-2 text-xs text-slate-500 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6D00] shrink-0" />
                    <span className="truncate">{event.location}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <Link
                  to={event.actionUrl}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-2xs group-hover:shadow"
                >
                  <span>{event.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
