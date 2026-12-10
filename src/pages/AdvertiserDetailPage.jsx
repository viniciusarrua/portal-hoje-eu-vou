import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAdvertisers } from '../context/AdvertisersContext';
import { EVENTS } from '../data/events';
import { EventCard } from '../components/EventCard';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Phone, 
  Play, 
  CheckCircle2, 
  ExternalLink, 
  Share2, 
  ShieldCheck, 
  Award, 
  DollarSign,
  Maximize2,
  Sparkles,
  Wifi,
  Car,
  UtensilsCrossed,
  Check,
  Ticket,
  Copy,
  Tag
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const AdvertiserDetailPage = ({ onPlayVideo, forcedId }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { advertisers, trackWhatsAppClick, trackPageView } = useAdvertisers();

  const lookupId = forcedId || id;
  // Find advertiser by id or slug
  const advertiser = advertisers.find(a => a.id === lookupId || a.slug === lookupId) || advertisers[0];

  const directShareUrl = `${window.location.origin}/${advertiser?.slug || advertiser?.id || 'anunciante'}`;

  const [activePhoto, setActivePhoto] = useState(advertiser.heroImage);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  useEffect(() => {
    if (advertiser?.id) {
      trackPageView(advertiser.id);
      setActivePhoto(advertiser.heroImage);
    }
  }, [advertiser?.id]);

  // WhatsApp click url
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${advertiser.whatsapp}&text=${encodeURIComponent(advertiser.whatsappMessage)}`;

  // Related events at this venue or connected
  const relatedEvents = EVENTS.filter(e => 
    e.location.toLowerCase().includes(advertiser.name.toLowerCase().split(' ')[0].toLowerCase()) ||
    e.category === 'gastronomia'
  ).slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${advertiser.name} - Portal Santa Cruz do Sul`,
        text: advertiser.tagline,
        url: directShareUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(directShareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen text-slate-900 pb-24 selection:bg-[#FF6D00] selection:text-white">
      
      {/* 1. Breadcrumb Bar */}
      <div className="border-b border-slate-200 py-3.5 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1 text-slate-700 hover:text-[#FF6D00] transition-colors font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar</span>
            </button>
            <span className="text-slate-300">/</span>
            <Link to="/estabelecimentos" className="hover:text-[#FF6D00]">
              Guia de Estabelecimentos
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 font-semibold truncate max-w-[200px] sm:max-w-none">{advertiser.name}</span>
          </div>

          <button
            onClick={handleShare}
            className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-2xs"
            title="Compartilhar página"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? 'Link copiado!' : 'Compartilhar'}</span>
          </button>
        </div>
      </div>

      {/* 2. Panoramic Venue Cover Photo */}
      <div className="relative w-full h-64 sm:h-80 md:h-96 bg-slate-950 overflow-hidden">
        <img
          src={advertiser.heroImage}
          alt={advertiser.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

        {/* Agency verified tag */}
        <div className="absolute top-4 right-4 sm:right-8 z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Parceiro Oficial • Respira Comunicação</span>
          </div>
        </div>
      </div>

      {/* 3. Floating Branded Identity Card with Dedicated Client Logo */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-16 sm:-mt-20 bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 z-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            {/* Left: Client Logo + Brand Details */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              
              {/* DEDICATED CLIENT LOGO CONTAINER */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white p-2.5 shadow-md border-2 border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
                {advertiser.logo ? (
                  <img
                    src={advertiser.logo}
                    alt={`Logo oficial de ${advertiser.name}`}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-2xl">
                    {advertiser.name.substring(0, 2).toUpperCase()}
                  </div>
                )}
              </div>

              {/* Text Information */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold uppercase tracking-wider">
                    {advertiser.segment}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                    Faixa: {advertiser.priceRange}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
                    {advertiser.badge}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  {advertiser.name}
                </h1>

                <p className="font-sans font-light tracking-wide text-sm sm:text-base text-slate-600">
                  “{advertiser.tagline}”
                </p>
              </div>
            </div>

            {/* Right: High-Conversion WhatsApp CTA Action Box */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 lg:w-72">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(advertiser.id)}
                className="w-full py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs tracking-wide transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current text-white" />
                <span>Reservar no WhatsApp</span>
              </a>

              <a
                href={`tel:${advertiser.phone.replace(/\D/g, '')}`}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs text-center transition-colors flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-slate-500" />
                <span>Ligar: {advertiser.phone}</span>
              </a>
            </div>

          </div>

          {/* Quick Meta Info Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-6 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#0D6838] shrink-0" />
              <span><strong>Endereço:</strong> {advertiser.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600 shrink-0" />
              <span><strong>Horário:</strong> {advertiser.hours}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span><strong>Gestão:</strong> Página Oficial Respira Comunicação</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Main Body: Video Tour, Story, Gallery & Menu */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column (8 cols): Video Tour, Presentation, Specialties, Gallery */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* 4.0 Cupom Promocional Exclusivo do Cliente */}
            {advertiser.coupon && advertiser.coupon.active && (
              <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 via-[#FF6D00] to-[#E65100] p-1 shadow-xl">
                <div className="rounded-[22px] bg-slate-950 p-6 sm:p-8 text-white relative overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#FF6D00]/20 blur-3xl pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#FF6D00] text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-xs">
                          <Ticket className="w-3.5 h-3.5" />
                          Cupom Exclusivo Hoje Eu Vou
                        </span>
                        {advertiser.coupon.expiryText && (
                          <span className="text-[11px] text-amber-300 font-medium">
                            • {advertiser.coupon.expiryText}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        {advertiser.coupon.discount || 'Desconto Especial'}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                        {advertiser.coupon.description || 'Apresente este cupom oficial do portal para garantir sua condição exclusiva.'}
                      </p>

                      {advertiser.coupon.rules && (
                        <p className="text-[11px] text-slate-400 italic pt-1">
                          * Regras: {advertiser.coupon.rules}
                        </p>
                      )}
                    </div>

                    {/* Voucher Action Box */}
                    <div className="w-full md:w-auto shrink-0 bg-slate-900/90 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col items-center gap-3 shadow-lg">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        Código do Cupom
                      </span>
                      
                      <div className="px-4 py-2.5 rounded-xl bg-black/60 border-2 border-dashed border-[#FF6D00] text-center w-full">
                        <span className="font-mono text-lg sm:text-xl font-black tracking-widest text-amber-400 select-all">
                          {advertiser.coupon.code}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 w-full">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(advertiser.coupon.code);
                            setCopiedCoupon(true);
                            setTimeout(() => setCopiedCoupon(false), 3000);
                          }}
                          className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {copiedCoupon ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400 font-bold">Copiado!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copiar Código</span>
                            </>
                          )}
                        </button>

                        <a
                          href={`https://api.whatsapp.com/send?phone=${advertiser.whatsapp}&text=${encodeURIComponent(`Olá! Peguei o cupom exclusivo *${advertiser.coupon.code}* no Portal Hoje Eu Vou (${advertiser.coupon.discount}). Gostaria de aproveitá-lo!`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackWhatsAppClick(advertiser.id)}
                          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 shadow-md hover:scale-105"
                          title="Resgatar cupom diretamente no WhatsApp"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                          <span>Resgatar no WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* 4.1 Internal Video Presentation Tour */}
            {advertiser.internalVideo && (
              <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[11px] font-bold tracking-widest text-[#0D6838] uppercase block">
                      Tour Audiovisual Interno
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      {advertiser.internalVideo.title}
                    </h2>
                  </div>
                  <button
                    onClick={() => onPlayVideo && onPlayVideo(advertiser.internalVideo.videoId, advertiser.internalVideo.title)}
                    className="text-xs font-bold text-[#0D6838] hover:underline flex items-center gap-1 self-start sm:self-auto"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Tela Cheia</span>
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {advertiser.internalVideo.description}
                </p>

                {/* Embedded Video */}
                <div className="relative aspect-video rounded-xl overflow-hidden border border-slate-200 shadow-md bg-slate-950">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${advertiser.internalVideo.videoId}?rel=0&modestbranding=1`}
                    title={advertiser.internalVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </section>
            )}

            {/* 4.2 About & Concept */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
              <span className="text-[11px] font-bold tracking-widest text-[#0D6838] uppercase block">
                História & Conceito
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Sobre o estabelecimento
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line font-normal">
                {advertiser.about}
              </p>

              {/* Highlights List */}
              {advertiser.highlights && (
                <div className="pt-6 border-t border-slate-100 space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    Diferenciais do Espaço:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {advertiser.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start gap-2.5"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#0D6838] mt-1.5 shrink-0" />
                        <span className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* 4.3 Specialties / Cardápio */}
            {advertiser.specialties && advertiser.specialties.length > 0 && (
              <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-[11px] font-bold tracking-widest text-amber-800 uppercase block">
                    Destaques da Casa
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                    Especialidades & Cardápio Recomendado
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {advertiser.specialties.map((spec, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="space-y-0.5">
                        <h4 className="text-sm font-bold text-slate-900">{spec.name}</h4>
                        <p className="text-xs text-slate-500">{spec.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 4.4 Photo Gallery */}
            {advertiser.gallery && advertiser.gallery.length > 0 && (
              <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
                <span className="text-[11px] font-bold tracking-widest text-[#0D6838] uppercase block">
                  Galeria de Fotos
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Conheça o Ambiente
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {advertiser.gallery.map((photo, idx) => (
                    <div
                      key={idx}
                      className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer group"
                      onClick={() => setActivePhoto(photo)}
                    >
                      <img
                        src={photo}
                        alt={`Foto ${idx + 1} de ${advertiser.name}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 4.5 Related Events */}
            {relatedEvents.length > 0 && (
              <section className="space-y-4 pt-4">
                <div className="border-b border-slate-200 pb-2 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900">
                    Eventos & Atrações no Local
                  </h3>
                  <Link to="/agenda" className="text-xs font-semibold text-[#0D6838] hover:underline">
                    Ver agenda completa →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {relatedEvents.map((evt) => (
                    <EventCard key={evt.id} event={evt} onPlayVideo={onPlayVideo} />
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* Right Column (4 cols): Sticky Info Card + Commercial Agency Pitch */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Sticky Contact & Reservation Card */}
            <div className="sticky top-28 space-y-6">
              
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0D6838]">
                    Atendimento Direto
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    Reservas & Contato
                  </h3>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  Fale diretamente com a equipe de {advertiser.name} para reserva de mesas, eventos privados ou cardápio.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(advertiser.id)}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 text-center"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current text-white" />
                  <span>Chamar no WhatsApp</span>
                </a>

                {/* Direct info list */}
                <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Telefone:</span>
                    <a href={`tel:${advertiser.phone.replace(/\D/g, '')}`} className="font-semibold text-slate-900 hover:underline">
                      {advertiser.phone}
                    </a>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Horário:</span>
                    <span className="font-semibold text-slate-900 truncate max-w-[180px]">{advertiser.hours}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Preço:</span>
                    <span className="font-semibold text-slate-900">{advertiser.priceRange}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={advertiser.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#0D6838]" />
                    <span>Abrir no Google Maps</span>
                    <ExternalLink className="w-3 h-3 text-slate-400 ml-1" />
                  </a>
                </div>
              </div>

              {/* COMMERCIAL PITCH BOX FOR OTHER BUSINESSES (Selling Advertiser Pages!) */}
              <div className="bg-slate-950 text-white rounded-2xl p-6 border border-slate-800 space-y-4 shadow-xl">
                <div className="flex items-center gap-2">
                  <img
                    src="./respira-logo.svg"
                    alt="Respira Comunicação"
                    className="h-4 object-contain brightness-200"
                  />
                </div>

                <h4 className="text-base font-extrabold text-white leading-snug">
                  Destaque a sua empresa com uma página oficial no portal
                </h4>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Tenha sua marca com logotipo em destaque, vídeo tour profissional produzido pela <strong>Agência Respira Comunicação</strong> e canal direto para seu WhatsApp de reservas.
                </p>

                <div className="space-y-1.5 text-xs text-slate-400 pt-1">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Sua logo oficial no topo da página</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Vídeo tour do seu espaço</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Botão direto para seu WhatsApp</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/anuncie"
                    className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1"
                  >
                    <span>Quero Anunciar Meu Negócio</span>
                  </Link>
                </div>
              </div>

            </div>

          </aside>

        </div>
      </div>

      {/* Floating Sticky WhatsApp Quick Booking Pill */}
      <div className="fixed bottom-5 right-5 sm:right-8 z-40">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick(advertiser.id)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl hover:shadow-emerald-600/30 border border-white/80 transition-all hover:scale-105 text-xs font-bold"
          title={`Falar com ${advertiser.name} no WhatsApp`}
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
          <WhatsAppIcon className="w-5 h-5 fill-current text-white shrink-0" />
          <span>Reservar Mesa no WhatsApp</span>
        </a>
      </div>

    </div>
  );
};
