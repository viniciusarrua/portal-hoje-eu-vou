import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStays } from '../context/StaysContext';
import { 
  Building2, 
  Home, 
  MapPin, 
  Star, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Share2, 
  ArrowLeft, 
  ArrowRight, 
  ExternalLink, 
  Sparkles,
  Phone,
  Calendar,
  Heart
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

export const StayDetailPage = ({ forcedId }) => {
  const params = useParams();
  const id = forcedId || params.id || params.slug;
  const navigate = useNavigate();
  const { stays, getStayById } = useStays();

  const stay = getStayById(id) || stays.find(s => s.id === id || s.slug === id) || stays[0];
  const directShareUrl = `${window.location.origin}/${stay?.slug || stay?.id || 'estadia'}`;

  const [selectedImage, setSelectedImage] = useState(stay.coverImage);
  const [isSaved, setIsSaved] = useState(() => {
    return localStorage.getItem(`saved_stay_${stay.id}`) === 'true';
  });
  const [toastMsg, setToastMsg] = useState('');

  const toggleSave = () => {
    const next = !isSaved;
    setIsSaved(next);
    localStorage.setItem(`saved_stay_${stay.id}`, String(next));
    setToastMsg(next ? 'Hospedagem salva nos favoritos!' : 'Removido dos favoritos.');
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${stay.name} - Hospedagem em Santa Cruz do Sul`,
        text: `Confira essa hospedagem em Santa Cruz do Sul no Portal Hoje Eu Vou: *${stay.name}*`,
        url: directShareUrl,
      }).catch(() => {});
    } else {
      const text = `Confira essa hospedagem em Santa Cruz do Sul no Portal Hoje Eu Vou: *${stay.name}* (${stay.pricePerNight} ${stay.priceNote})! Acesse: ${directShareUrl}`;
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
    }
  };

  const relatedStays = stays.filter(s => s.id !== stay.id && (s.type === stay.type || s.isFeatured)).slice(0, 3);

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen pb-20 text-slate-900 selection:bg-[#FF6D00] selection:text-white">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xl flex items-center gap-2 border border-slate-700 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 1. Breadcrumb Bar */}
      <div className="border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8 bg-white/90 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 font-bold text-slate-700 hover:text-[#FF6D00] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para Guia de Estadias</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleSave}
              className={`p-2 rounded-full border transition-all ${
                isSaved ? 'bg-rose-500 border-rose-500 text-white' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
              title="Salvar hospedagem"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-emerald-600 hover:bg-slate-50 transition-colors"
              title="Compartilhar no WhatsApp"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8">
        
        {/* 2. Top Header & Badges */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {stay.isPaid && (
              <span className="px-3 py-1 rounded-full bg-[#FF6D00] text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{stay.badge}</span>
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold">
              {stay.typeName}
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-600 font-semibold flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#FF6D00]" />
              {stay.neighborhood}, {stay.city}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
                {stay.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-500 mt-1 font-medium">
                {stay.tagline}
              </p>
            </div>

            {/* Rating Box */}
            {stay.rating && (
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-xs shrink-0">
                <div className="flex items-center gap-1 text-amber-500 font-extrabold text-lg">
                  <Star className="w-5 h-5 fill-current" />
                  <span>{stay.rating}</span>
                </div>
                <div className="h-6 w-px bg-slate-200" />
                <span className="text-xs text-slate-500 font-medium">{stay.reviewsCount} avaliações verificadas</span>
              </div>
            )}
          </div>
        </div>

        {/* 3. Photo Gallery Stage */}
        <div className="space-y-3">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-3xl overflow-hidden bg-slate-900 shadow-xl border border-slate-200">
            <img
              src={selectedImage}
              alt={stay.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 text-white bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FF6D00]" />
              <span>{stay.address}</span>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          {stay.gallery && stay.gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
              {stay.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`relative aspect-video w-24 sm:w-32 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === imgUrl ? 'border-[#FF6D00] shadow-md scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 4. Two-Column Layout (Details Left, Sticky Reservation Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (8 cols): Description, Amenities, Location */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Description Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Sobre esta hospedagem</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line font-normal">
                {stay.description}
              </p>

              {stay.distance && (
                <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/60 text-xs sm:text-sm text-orange-950 font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF6D00] shrink-0" />
                  <span><strong>Localização estratégica:</strong> {stay.distance}</span>
                </div>
              )}
            </div>

            {/* Amenities Grid */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
              <h2 className="text-xl font-bold text-slate-900">O que este lugar oferece</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {stay.amenities && stay.amenities.map((amenity, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Check-in & Rules */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Regras &amp; Horários da Hospedagem</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Check-in</span>
                  <p className="font-extrabold text-slate-900 text-base flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#FF6D00]" />
                    A partir das {stay.checkIn || '14:00'}
                  </p>
                  <p className="text-[11px] text-slate-500">Apresentar documento com foto na entrada</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Check-out</span>
                  <p className="font-extrabold text-slate-900 text-base flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-500" />
                    Até às {stay.checkOut || '12:00'}
                  </p>
                  <p className="text-[11px] text-slate-500">Possibilidade de late check-out sob consulta</p>
                </div>
              </div>

              <div className="pt-2 text-xs text-slate-500 space-y-1">
                <p>• Anfitrião / Contato responsável: <strong className="text-slate-800">{stay.hostName}</strong></p>
                <p>• Telefone fixo / recepção: <strong className="text-slate-800">{stay.phone || '(51) 3715-0000'}</strong></p>
              </div>
            </div>

          </div>

          {/* Right Column (4 cols): Sticky Direct Booking Card */}
          <div className="lg:col-span-4 sticky top-20 space-y-4">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 shadow-xl space-y-5">
              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block">Tarifa média</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-3xl sm:text-4xl font-black text-slate-950">{stay.pricePerNight}</span>
                  <span className="text-xs text-slate-500 font-normal">{stay.priceNote}</span>
                </div>
                <p className="text-[11px] text-emerald-700 font-semibold mt-1">
                  ✓ Sem taxas ocultas de intermediação
                </p>
              </div>

              <div className="h-px bg-slate-100" />

              {/* Direct WhatsApp Booking Button */}
              {stay.whatsapp && (
                <div className="space-y-2">
                  <a
                    href={`https://api.whatsapp.com/send?phone=${stay.whatsapp}&text=${encodeURIComponent(stay.whatsappMessage || `Olá! Encontrei o ${stay.name} no Portal Hoje Eu Vou e gostaria de consultar diárias e disponibilidade.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-emerald-500/20 transition-all active:scale-95"
                  >
                    <WhatsAppIcon className="w-5 h-5 fill-current" />
                    <span>Reservar no WhatsApp</span>
                  </a>
                  <p className="text-[11px] text-slate-400 text-center">
                    Fale direto com a gerência / anfitrião
                  </p>
                </div>
              )}

              {/* External Link (Airbnb, Booking ou Site Oficial) */}
              {stay.bookingUrl && (
                <a
                  href={stay.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-slate-200"
                >
                  <span>Acessar Anúncio Oficial ({stay.type === 'airbnb' ? 'Airbnb' : 'Site / Reserva'})</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              )}

              {/* Security Pill */}
              <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Hospedagem verificada e cadastrada pela equipe Hoje Eu Vou.</span>
              </div>
            </div>

            {/* Host Banner */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-5 text-white space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#FF6D00] tracking-wider block">
                Agência Respira Comunicação
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Este é um anúncio comercial verificado. Sua empresa ou imóvel também pode ter uma página exclusiva com botão de reserva direta.
              </p>
              <Link to="/anuncie" className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6D00] hover:underline pt-1">
                <span>Quero anunciar minha hospedagem</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* 5. Related Stays in Santa Cruz */}
        {relatedStays.length > 0 && (
          <div className="pt-8 border-t border-slate-200 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#FF6D00] uppercase tracking-wider block">Mais Opções na Região</span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">Outras hospedagens recomendadas</h3>
              </div>
              <Link to="/estadia" className="text-xs font-bold text-[#FF6D00] hover:underline flex items-center gap-1">
                <span>Ver todas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedStays.map(rel => (
                <div key={rel.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-[#FF6D00]/50 transition-all flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                      <img src={rel.coverImage} alt={rel.name} className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/60 text-white">
                        {rel.typeName}
                      </div>
                    </div>
                    <div className="p-4 space-y-1">
                      <h4 className="font-bold text-slate-900 text-sm">{rel.name}</h4>
                      <p className="text-xs text-slate-500">{rel.neighborhood}, {rel.city}</p>
                      <p className="text-xs font-extrabold text-[#FF6D00] pt-1">{rel.pricePerNight} <span className="text-[10px] text-slate-400 font-normal">{rel.priceNote}</span></p>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <Link to={`/estadia/${rel.id}`} className="block w-full py-2 rounded-xl bg-slate-900 hover:bg-[#FF6D00] text-white text-xs font-bold text-center transition-colors">
                      Ver Hospedagem
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
